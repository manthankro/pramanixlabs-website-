import net from 'node:net';

export const SCAN_DOMAIN_PATTERN =
  /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/;

const BLOCKED_SUFFIXES = [
  '.localhost',
  '.local',
  '.internal',
  '.arpa',
  '.home.arpa',
  '.test',
  '.invalid',
  '.example',
];

export function normalizeScanDomain(raw: unknown): {
  valid: boolean;
  domain: string;
  error?: string;
} {
  if (typeof raw !== 'string') {
    return { valid: false, domain: '', error: 'Please provide a domain name string.' };
  }

  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) {
    return { valid: false, domain: '', error: 'Enter a root domain such as cloudflare.com.' };
  }

  const stripped = trimmed
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
    .split('?')[0]
    .split('#')[0]
    .split(':')[0];

  if (net.isIP(stripped) !== 0) {
    return {
      valid: false,
      domain: stripped,
      error: 'IP addresses are not permitted. Enter a public domain name.',
    };
  }

  if (
    stripped === 'localhost' ||
    BLOCKED_SUFFIXES.some((suffix) => stripped.endsWith(suffix))
  ) {
    return {
      valid: false,
      domain: stripped,
      error: 'Internal or reserved domains cannot be checked.',
    };
  }

  if (
    stripped.length < 4 ||
    stripped.length > 253 ||
    !SCAN_DOMAIN_PATTERN.test(stripped)
  ) {
    return {
      valid: false,
      domain: stripped,
      error: 'Enter a valid public domain name (for example, github.com).',
    };
  }

  return { valid: true, domain: stripped };
}

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split('.');
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const n = Number(part);
    if (n < 0 || n > 255) return null;
    value = ((value << 8) | n) >>> 0;
  }
  return value >>> 0;
}

function inCidrV4(ipInt: number, baseIp: string, prefixLen: number): boolean {
  const baseInt = ipv4ToInt(baseIp);
  if (baseInt === null) return false;
  const mask = prefixLen === 0 ? 0 : ((~0 << (32 - prefixLen)) >>> 0);
  return (ipInt & mask) === (baseInt & mask);
}

export function isPublicIpAddress(rawIp: string): boolean {
  const ip = rawIp.trim().toLowerCase();
  const family = net.isIP(ip);
  if (family === 4) {
    const ipInt = ipv4ToInt(ip);
    if (ipInt === null) return false;
    const blockedRanges: Array<[string, number]> = [
      ['0.0.0.0', 8],
      ['10.0.0.0', 8],
      ['100.64.0.0', 10],
      ['127.0.0.0', 8],
      ['169.254.0.0', 16],
      ['172.16.0.0', 12],
      ['192.0.0.0', 24],
      ['192.0.2.0', 24],
      ['192.168.0.0', 16],
      ['198.18.0.0', 15],
      ['198.51.100.0', 24],
      ['203.0.113.0', 24],
      ['224.0.0.0', 4],
      ['240.0.0.0', 4],
    ];
    return !blockedRanges.some(([base, prefix]) => inCidrV4(ipInt, base, prefix));
  }

  if (family === 6) {
    if (ip === '::' || ip === '::1') return false;
    if (ip.startsWith('fc') || ip.startsWith('fd')) return false;
    if (
      ip.startsWith('fe8') ||
      ip.startsWith('fe9') ||
      ip.startsWith('fea') ||
      ip.startsWith('feb')
    ) {
      return false;
    }
    if (ip.startsWith('ff')) return false;
    if (ip.startsWith('2001:db8:')) return false;
    if (ip.startsWith('::ffff:')) {
      const mapped = ip.slice('::ffff:'.length);
      return isPublicIpAddress(mapped);
    }
    return true;
  }

  return false;
}

export interface HeaderCheckResult {
  name: string;
  key: string;
  status: 'pass' | 'missing' | 'warning';
  value: string | null;
  note: string;
  weight: number;
}

export function evaluateSecurityHeaders(
  rawHeaders: Record<string, string | string[] | undefined>
): { checks: HeaderCheckResult[]; missingCount: number; warningCount: number } {
  const getHeader = (name: string): string | null => {
    const val = rawHeaders[name.toLowerCase()];
    if (Array.isArray(val)) return val.join(', ').slice(0, 180) || null;
    if (typeof val === 'string' && val.trim()) return val.trim().slice(0, 180);
    return null;
  };

  const hsts = getHeader('strict-transport-security');
  const csp = getHeader('content-security-policy');
  const xcto = getHeader('x-content-type-options');
  const xfo = getHeader('x-frame-options');
  const referrer = getHeader('referrer-policy');
  const permissions = getHeader('permissions-policy');
  const serverBanner = getHeader('server');
  const poweredBy = getHeader('x-powered-by');

  const checks: HeaderCheckResult[] = [
    {
      name: 'Strict-Transport-Security',
      key: 'strict-transport-security',
      status: hsts ? 'pass' : 'missing',
      value: hsts,
      note: hsts
        ? 'Browsers are instructed to enforce HTTPS connections.'
        : 'Add HSTS (max-age=31536000; includeSubDomains) to prevent downgrade attacks.',
      weight: 18,
    },
    {
      name: 'Content-Security-Policy',
      key: 'content-security-policy',
      status: csp ? 'pass' : 'missing',
      value: csp,
      note: csp
        ? 'CSP header restricts script, style, and frame sources.'
        : 'Define a Content-Security-Policy to reduce cross-site injection impact.',
      weight: 18,
    },
    {
      name: 'X-Content-Type-Options',
      key: 'x-content-type-options',
      status: xcto?.toLowerCase().includes('nosniff') ? 'pass' : 'missing',
      value: xcto,
      note: xcto?.toLowerCase().includes('nosniff')
        ? 'MIME-type sniffing protection is enabled.'
        : 'Set X-Content-Type-Options: nosniff on responses.',
      weight: 10,
    },
    {
      name: 'X-Frame-Options',
      key: 'x-frame-options',
      status:
        xfo || csp?.toLowerCase().includes('frame-ancestors') ? 'pass' : 'missing',
      value: xfo ?? (csp?.toLowerCase().includes('frame-ancestors') ? 'via CSP frame-ancestors' : null),
      note:
        xfo || csp?.toLowerCase().includes('frame-ancestors')
          ? 'Clickjacking frame embedding restrictions are active.'
          : 'Set X-Frame-Options: DENY or CSP frame-ancestors to block clickjacking.',
      weight: 10,
    },
    {
      name: 'Referrer-Policy',
      key: 'referrer-policy',
      status: referrer ? 'pass' : 'missing',
      value: referrer,
      note: referrer
        ? 'Outbound referrer leakage is controlled.'
        : 'Set Referrer-Policy: strict-origin-when-cross-origin.',
      weight: 8,
    },
    {
      name: 'Permissions-Policy',
      key: 'permissions-policy',
      status: permissions ? 'pass' : 'missing',
      value: permissions,
      note: permissions
        ? 'Browser feature permissions are explicitly scoped.'
        : 'Add Permissions-Policy to disable unused camera, mic, or geolocation APIs.',
      weight: 8,
    },
    {
      name: 'Server Banner Disclosure',
      key: 'server-disclosure',
      status: poweredBy ? 'warning' : serverBanner && /\d+\.\d+/.test(serverBanner) ? 'warning' : 'pass',
      value: poweredBy ? `X-Powered-By: ${poweredBy}` : serverBanner,
      note: poweredBy
        ? 'Remove X-Powered-By header to avoid advertising framework stack details.'
        : serverBanner && /\d+\.\d+/.test(serverBanner)
          ? 'Version numbers appear in the Server header; consider trimming them.'
          : 'No verbose framework version header exposed.',
      weight: 6,
    },
  ];

  return {
    checks,
    missingCount: checks.filter((c) => c.status === 'missing').length,
    warningCount: checks.filter((c) => c.status === 'warning').length,
  };
}

export function computePostureScore(input: {
  httpsReachable: boolean;
  tlsValid: boolean;
  hasSpf: boolean;
  hasDmarc: boolean;
  headers: HeaderCheckResult[];
}): number {
  let score = 0;
  if (input.httpsReachable && input.tlsValid) score += 12;
  if (input.hasSpf) score += 5;
  if (input.hasDmarc) score += 5;
  for (const h of input.headers) {
    if (h.status === 'pass') score += h.weight;
    else if (h.status === 'warning') score += Math.round(h.weight * 0.5);
  }
  return Math.max(0, Math.min(100, score));
}
