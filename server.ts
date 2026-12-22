import dns from 'node:dns/promises';
import http from 'node:http';
import https from 'node:https';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { TLSSocket } from 'node:tls';
import express, { type Request, type Response } from 'express';
import {
  computePostureScore,
  evaluateSecurityHeaders,
  isPublicIpAddress,
  normalizeScanDomain,
} from './src/utils/networkGuard.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

// Simple sliding-window per-IP rate limiter for /api/scan
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQ = 12;
const requestLog = new Map<string, number[]>();

function isRateLimited(ipKey: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(ipKey) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQ) {
    requestLog.set(ipKey, recent);
    return true;
  }
  recent.push(now);
  requestLog.set(ipKey, recent);
  if (requestLog.size > 500) {
    for (const [key, timestamps] of requestLog.entries()) {
      if (timestamps.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        requestLog.delete(key);
      }
    }
  }
  return false;
}

interface TlsSummary {
  valid: boolean;
  protocol: string | null;
  issuer: string | null;
  validTo: string | null;
  daysRemaining: number | null;
}

interface HttpProbeResult {
  reachable: boolean;
  finalUrl: string | null;
  statusCode: number | null;
  headers: Record<string, string | string[] | undefined>;
  tls: TlsSummary;
  note?: string;
}

async function resolvePublicTarget(domain: string): Promise<{
  addresses: string[];
  ipv4: string[];
  ipv6: string[];
  blockedReason?: string;
}> {
  const [v4Res, v6Res] = await Promise.allSettled([
    dns.resolve4(domain),
    dns.resolve6(domain),
  ]);

  const ipv4 = v4Res.status === 'fulfilled' ? v4Res.value : [];
  const ipv6 = v6Res.status === 'fulfilled' ? v6Res.value : [];
  const addresses = [...ipv4, ...ipv6];

  if (addresses.length === 0) {
    return { addresses: [], ipv4: [], ipv6: [] };
  }

  for (const addr of addresses) {
    if (!isPublicIpAddress(addr)) {
      return {
        addresses: [],
        ipv4: [],
        ipv6: [],
        blockedReason: 'Domain resolves to a non-public IP address and cannot be probed.',
      };
    }
  }

  return { addresses, ipv4, ipv6 };
}

function probeSingleUrl(params: {
  hostname: string;
  ip: string;
  pathname: string;
  protocol: 'https:' | 'http:';
  timeoutMs: number;
}): Promise<{
  statusCode: number;
  headers: Record<string, string | string[] | undefined>;
  tls: TlsSummary;
}> {
  const isHttps = params.protocol === 'https:';
  const transport = isHttps ? https : http;
  const isV6 = params.ip.includes(':');
  const family = isV6 ? 6 : 4;

  return new Promise((resolve, reject) => {
    const req = transport.request(
      {
        hostname: params.ip,
        port: isHttps ? 443 : 80,
        path: params.pathname || '/',
        method: 'GET',
        family,
        timeout: params.timeoutMs,
        headers: {
          Host: params.hostname,
          'User-Agent': 'PramanixLabs-KavachScan-Passive/1.0',
          Accept: 'text/html,application/xhtml+xml,*/*;q=0.5',
          Connection: 'close',
        },
        ...(isHttps
          ? {
              servername: params.hostname,
              rejectUnauthorized: true,
            }
          : {}),
      },
      (res) => {
        let tls: TlsSummary = {
          valid: isHttps,
          protocol: null,
          issuer: null,
          validTo: null,
          daysRemaining: null,
        };

        if (isHttps && 'getPeerCertificate' in res.socket) {
          const tlsSocket = res.socket as TLSSocket;
          const cert = tlsSocket.getPeerCertificate();
          const proto = tlsSocket.getProtocol();
          const validToStr = cert?.valid_to ?? null;
          let daysRemaining: number | null = null;
          if (validToStr) {
            const expiryMs = Date.parse(validToStr);
            if (!Number.isNaN(expiryMs)) {
              daysRemaining = Math.round((expiryMs - Date.now()) / (1000 * 60 * 60 * 24));
            }
          }
          const issuerOrg =
            typeof cert?.issuer?.O === 'string'
              ? cert.issuer.O
              : typeof cert?.issuer?.CN === 'string'
                ? cert.issuer.CN
                : null;
          tls = {
            valid: tlsSocket.authorized,
            protocol: proto ?? null,
            issuer: issuerOrg,
            validTo: validToStr,
            daysRemaining,
          };
        }

        const headers = res.headers as Record<string, string | string[] | undefined>;
        const statusCode = res.statusCode ?? 0;
        // Destroy immediately after inspecting headers so response bodies are never buffered
        res.destroy();
        resolve({ statusCode, headers, tls });
      }
    );

    req.on('timeout', () => {
      req.destroy(new Error('Request timed out'));
    });

    req.on('error', (err) => {
      reject(err);
    });

    req.end();
  });
}

async function runSafeHttpsProbe(domain: string): Promise<HttpProbeResult> {
  let currentHost = domain;
  let currentPath = '/';
  let currentProtocol: 'https:' | 'http:' = 'https:';

  for (let hop = 0; hop < 3; hop++) {
    const resolved = await resolvePublicTarget(currentHost);
    if (resolved.blockedReason) {
      return {
        reachable: false,
        finalUrl: null,
        statusCode: null,
        headers: {},
        tls: { valid: false, protocol: null, issuer: null, validTo: null, daysRemaining: null },
        note: resolved.blockedReason,
      };
    }

    const targetIp = resolved.ipv4[0] ?? resolved.ipv6[0];
    if (!targetIp) {
      return {
        reachable: false,
        finalUrl: null,
        statusCode: null,
        headers: {},
        tls: { valid: false, protocol: null, issuer: null, validTo: null, daysRemaining: null },
        note: 'No public A/AAAA records responded for HTTPS inspection.',
      };
    }

    const res = await probeSingleUrl({
      hostname: currentHost,
      ip: targetIp,
      pathname: currentPath,
      protocol: currentProtocol,
      timeoutMs: 4500,
    });

    const locationHeader = res.headers.location;
    const rawLocation = Array.isArray(locationHeader) ? locationHeader[0] : locationHeader;
    const isRedirect = res.statusCode >= 300 && res.statusCode < 400 && Boolean(rawLocation);

    if (isRedirect && hop < 2 && rawLocation) {
      try {
        const nextUrl = new URL(rawLocation, `${currentProtocol}//${currentHost}${currentPath}`);
        if (nextUrl.protocol !== 'https:' && nextUrl.protocol !== 'http:') {
          break;
        }
        const nextDomainCheck = normalizeScanDomain(nextUrl.hostname);
        if (!nextDomainCheck.valid) {
          return {
            reachable: true,
            finalUrl: `${currentProtocol}//${currentHost}${currentPath}`,
            statusCode: res.statusCode,
            headers: res.headers,
            tls: res.tls,
            note: 'Redirect target was skipped for safety.',
          };
        }
        currentProtocol = nextUrl.protocol as 'https:' | 'http:';
        currentHost = nextUrl.hostname.toLowerCase();
        currentPath = `${nextUrl.pathname}${nextUrl.search}`;
        continue;
      } catch {
        break;
      }
    }

    return {
      reachable: true,
      finalUrl: `${currentProtocol}//${currentHost}${currentPath}`,
      statusCode: res.statusCode,
      headers: res.headers,
      tls: res.tls,
    };
  }

  return {
    reachable: false,
    finalUrl: null,
    statusCode: null,
    headers: {},
    tls: { valid: false, protocol: null, issuer: null, validTo: null, daysRemaining: null },
    note: 'Too many redirects encountered during header inspection.',
  };
}

async function handleDomainScan(req: Request, res: Response): Promise<void> {
  const clientIp =
    (typeof req.headers['x-forwarded-for'] === 'string'
      ? req.headers['x-forwarded-for'].split(',')[0].trim()
      : '') ||
    req.socket.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    res.status(429).json({
      error: 'Rate limit reached. Please wait a minute before running another domain check.',
    });
    return;
  }

  const normalized = normalizeScanDomain(req.body?.domain);
  if (!normalized.valid) {
    res.status(400).json({ error: normalized.error ?? 'Invalid domain name.' });
    return;
  }

  const domain = normalized.domain;

  const dnsCheck = await resolvePublicTarget(domain);
  if (dnsCheck.blockedReason) {
    res.status(400).json({ error: dnsCheck.blockedReason });
    return;
  }

  const [mxRes, nsRes, txtRes, dmarcRes, cnameRes] = await Promise.allSettled([
    dns.resolveMx(domain),
    dns.resolveNs(domain),
    dns.resolveTxt(domain),
    dns.resolveTxt(`_dmarc.${domain}`),
    dns.resolveCname(domain),
  ]);

  const mxRecords =
    mxRes.status === 'fulfilled'
      ? mxRes.value.map((r) => r.exchange).slice(0, 6)
      : [];
  const nsRecords = nsRes.status === 'fulfilled' ? nsRes.value.slice(0, 6) : [];
  const txtFlat =
    txtRes.status === 'fulfilled'
      ? txtRes.value.map((chunks) => chunks.join(''))
      : [];
  const dmarcFlat =
    dmarcRes.status === 'fulfilled'
      ? dmarcRes.value.map((chunks) => chunks.join(''))
      : [];
  const cnameRecords = cnameRes.status === 'fulfilled' ? cnameRes.value.slice(0, 4) : [];

  const spfRecord = txtFlat.find((t) => t.toLowerCase().startsWith('v=spf1')) ?? null;
  const dmarcRecord = dmarcFlat.find((t) => t.toLowerCase().startsWith('v=dmarc1')) ?? null;

  let probe: HttpProbeResult = {
    reachable: false,
    finalUrl: null,
    statusCode: null,
    headers: {},
    tls: { valid: false, protocol: null, issuer: null, validTo: null, daysRemaining: null },
  };

  if (dnsCheck.addresses.length > 0) {
    try {
      probe = await runSafeHttpsProbe(domain);
    } catch {
      probe = {
        reachable: false,
        finalUrl: null,
        statusCode: null,
        headers: {},
        tls: { valid: false, protocol: null, issuer: null, validTo: null, daysRemaining: null },
        note: 'HTTPS handshake did not succeed within timeout or certificate validation failed.',
      };
    }
  }

  const { checks: headerChecks, missingCount, warningCount } = evaluateSecurityHeaders(
    probe.headers
  );

  const score = computePostureScore({
    httpsReachable: probe.reachable,
    tlsValid: probe.tls.valid,
    hasSpf: Boolean(spfRecord),
    hasDmarc: Boolean(dmarcRecord),
    headers: headerChecks,
  });

  const priorityFixes: string[] = [];
  if (!probe.reachable) {
    priorityFixes.push('Verify HTTPS (port 443) reachability and TLS certificate chain.');
  }
  for (const hc of headerChecks) {
    if (hc.status === 'missing' && priorityFixes.length < 3) {
      priorityFixes.push(hc.note);
    }
  }
  if (!dmarcRecord && priorityFixes.length < 3) {
    priorityFixes.push(`Publish a DMARC TXT record at _dmarc.${domain} to curb domain spoofing.`);
  }
  if (!spfRecord && priorityFixes.length < 3) {
    priorityFixes.push(`Add an SPF TXT policy on ${domain} to authorize outbound mail senders.`);
  }

  res.setHeader('Cache-Control', 'no-store');
  res.json({
    domain,
    checkedAt: new Date().toISOString(),
    score,
    dns: {
      aCount: dnsCheck.ipv4.length,
      aaaaCount: dnsCheck.ipv6.length,
      ipsSample: dnsCheck.addresses.slice(0, 4),
      mxRecords,
      nsRecords,
      cnameRecords,
      hasSpf: Boolean(spfRecord),
      spfSummary: spfRecord ? spfRecord.slice(0, 140) : null,
      hasDmarc: Boolean(dmarcRecord),
      dmarcSummary: dmarcRecord ? dmarcRecord.slice(0, 140) : null,
    },
    http: {
      reachable: probe.reachable,
      finalUrl: probe.finalUrl,
      statusCode: probe.statusCode,
      tls: probe.tls,
      note: probe.note ?? null,
    },
    headers: headerChecks,
    summary: {
      dnsRecordCount:
        dnsCheck.ipv4.length +
        dnsCheck.ipv6.length +
        mxRecords.length +
        nsRecords.length +
        cnameRecords.length,
      missingHeaders: missingCount,
      warningHeaders: warningCount,
    },
    priorityFixes,
  });
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/scan', (req, res) => {
    void handleDomainScan(req, res).catch(() => {
      if (!res.headersSent) {
        res.status(500).json({
          error: 'Passive domain check encountered an unexpected error. Please try again.',
        });
      }
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get(/^(?!\/api\/).*/, (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PramanixLabs server listening on http://localhost:${PORT}`);
  });
}

void startServer();
