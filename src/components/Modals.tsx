import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  Globe,
  Loader2,
  Lock,
  Search,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { LEGAL_DOCS, type CaseStudy, type ProductCardItem } from '../data/content';
import { saveBookingRequest, saveExposureCheckLog } from '../lib/firebase';
import {
  createReferenceId,
  normalizeAndValidateDomain,
  validateBookingForm,
} from '../utils/logic';

interface LiveScanHeaderCheck {
  key: string;
  name: string;
  status: 'pass' | 'warning' | 'missing';
  value: string | null;
  note: string;
  weight?: number;
}

interface LiveDomainScanResponse {
  domain: string;
  checkedAt: string;
  score: number;
  dns: {
    aCount: number;
    aaaaCount: number;
    ipsSample: string[];
    mxRecords: string[];
    nsRecords: string[];
    cnameRecords: string[];
    hasSpf: boolean;
    spfSummary: string | null;
    hasDmarc: boolean;
    dmarcSummary: string | null;
  };
  http: {
    reachable: boolean;
    finalUrl: string | null;
    statusCode: number | null;
    tls: {
      valid: boolean;
      protocol: string | null;
      issuer: string | null;
      validTo: string | null;
      daysRemaining: number | null;
    };
    note: string | null;
  };
  headers: LiveScanHeaderCheck[];
  summary: {
    dnsRecordCount: number;
    missingHeaders: number;
    warningHeaders: number;
  };
  priorityFixes: string[];
}

const CORE_CODE_TABS = [
  {
    id: 'kavach',
    file: 'kavach_scan.py',
    label: '01. Kavach Scan',
    code: `# First planned public release · Controlled MVP evaluation
# Passive, consent-first checks across public web signals:
checks = [
    "http_security_headers",
    "tls_configuration_and_expiry",
    "dns_hygiene",
    "email_auth_spf_dmarc",
]
# Produces prioritized remediation guidance — not pentest certification.`,
  },
  {
    id: 'sentinel',
    file: 'sentinel_policy.py',
    label: '02. Sentinel',
    code: `# Upcoming · Runtime policy & audit layer for AI agents
def evaluate_action(identity, task_context, proposed_action, policy):
    decision = policy.assess(identity, task_context, proposed_action)
    # Possible outcomes: allow | deny | constrain | escalate
    audit.record(identity, proposed_action, decision)
    return decision`,
  },
  {
    id: 'restovra',
    file: 'restovra_check.py',
    label: '03. Restovra',
    code: `# In development · Self-hosted backup restore assurance workbench
# Verifies authorized database backups within a defined scope:
steps = [
    "select_authorized_backup",
    "restore_into_defined_scope",
    "run_validation_checks",
    "record_recovery_evidence",
]
# Does not claim automatic production recovery or malware detection.`,
  },
];

function ModalFrame({
  open,
  onClose,
  title,
  children,
  maxWidth = 'max-w-xl',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  maxWidth?: string;
}) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`relative max-h-[90vh] w-full overflow-y-auto rounded-xl border border-obsidian-border bg-obsidian-card p-6 text-white outline-none sm:p-8 ${maxWidth}`}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-obsidian-border pb-4">
          <h2 className="font-display text-2xl font-medium tracking-tight text-white">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-obsidian-border text-slate-400 transition-colors hover:border-cyan-glow hover:text-cyan-glow"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function BookingModal({
  open,
  mode,
  presetPlan,
  onClose,
}: {
  open: boolean;
  mode: 'trial' | 'demo';
  presetPlan?: string;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [scope, setScope] = useState(presetPlan ?? 'Pramanix AI Suite');
  const [errors, setErrors] = useState<{ name?: string; email?: string; company?: string; submit?: string }>({});
  const [saving, setSaving] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setScope(presetPlan ?? 'Pramanix AI Suite');
      setErrors({});
      setSaving(false);
      setSubmittedRef(null);
    }
  }, [open, presetPlan]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm({ name, email, company });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSaving(true);
    const refId = createReferenceId(`${email.trim().toLowerCase()}-${scope}-${Date.now()}`);
    try {
      await saveBookingRequest({
        name,
        email,
        company,
        scope,
        mode,
        referenceId: refId,
      });
      setSubmittedRef(refId);
    } catch {
      setErrors({ submit: 'Could not save your request right now. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      title={mode === 'trial' ? 'Start Your PramanixLabs Pilot' : 'Connect With PramanixLabs'}
    >
      {submittedRef ? (
        <div className="space-y-5 py-4">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cyan-glow text-obsidian">
            <Check className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="font-display text-2xl font-medium text-white">Request saved</h3>
          <p className="text-sm leading-relaxed text-slate-300">
            Thank you, <strong className="text-white">{name}</strong>. Our engineering team saved
            your <strong className="text-white">{scope}</strong> request for{' '}
            <strong className="text-white">{company}</strong> and will reply to{' '}
            <span className="text-cyan-glow">{email}</span> within one business day.
          </p>
          <p className="font-mono text-xs text-slate-400">
            Reference ID: <span className="text-cyan-glow">{submittedRef}</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center rounded-full bg-cyan-glow px-6 py-2.5 text-sm font-semibold text-obsidian hover:bg-cyan-ice"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <p className="text-sm text-slate-400">
            Tell us what you are building or securing and we will prepare a scoped walkthrough.
          </p>

          <div>
            <label htmlFor="booking-name" className="mb-1.5 block text-xs font-medium text-slate-200">
              Full name
            </label>
            <input
              id="booking-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Avinash Lonkar"
              className="w-full rounded-lg border border-obsidian-border bg-obsidian px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-glow focus:outline-none"
            />
            {errors.name && <p className="mt-1.5 text-xs text-coral-reticle">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="booking-email" className="mb-1.5 block text-xs font-medium text-slate-200">
              Work email
            </label>
            <input
              id="booking-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-lg border border-obsidian-border bg-obsidian px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-glow focus:outline-none"
            />
            {errors.email && <p className="mt-1.5 text-xs text-coral-reticle">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="booking-company" className="mb-1.5 block text-xs font-medium text-slate-200">
              Organization
            </label>
            <input
              id="booking-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="PramanixLabs"
              className="w-full rounded-lg border border-obsidian-border bg-obsidian px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-glow focus:outline-none"
            />
            {errors.company && <p className="mt-1.5 text-xs text-coral-reticle">{errors.company}</p>}
          </div>

          <div>
            <label htmlFor="booking-scope" className="mb-1.5 block text-xs font-medium text-slate-200">
              Product interest
            </label>
            <select
              id="booking-scope"
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="w-full rounded-lg border border-obsidian-border bg-obsidian px-3.5 py-2.5 text-sm text-white focus:border-cyan-glow focus:outline-none"
            >
              <option value="Kavach Scan">Kavach Scan (Live Soon)</option>
              <option value="Second Life ID">Second Life ID (In Development)</option>
              <option value="Relic">Relic (In Development)</option>
              <option value="Restovra">Restovra (In Development)</option>
              <option value="Sentinel">Sentinel (Upcoming)</option>
              <option value="Trace">Trace (Upcoming)</option>
              <option value="Blackbox">Blackbox (Upcoming)</option>
              <option value="Pramanix AI">Pramanix AI (Public Repository)</option>
              <option value="Pramanix AI Suite">General Portfolio Inquiry</option>
              <option value="Starter Plan">Starter Plan</option>
              <option value="Growth Plan">Growth Plan</option>
              <option value="Enterprise Plan">Enterprise Plan</option>
              <option value="Pramanix Support">Pramanix Support</option>
            </select>
          </div>

          {errors.submit && (
            <p className="rounded-lg border border-coral-reticle/40 bg-coral-reticle/10 px-3.5 py-2.5 text-xs text-coral-reticle">
              {errors.submit}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-cyan-glow px-5 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan-ice disabled:cursor-not-allowed disabled:opacity-65"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            <span>
              {saving
                ? 'Saving request…'
                : mode === 'trial'
                  ? 'Request Pilot Access'
                  : 'Confirm Request'}
            </span>
          </button>
        </form>
      )}
    </ModalFrame>
  );
}

export function ExposureCheckModal({
  open,
  onClose,
  onStartTrial,
}: {
  open: boolean;
  onClose: () => void;
  onStartTrial: () => void;
}) {
  const [domainInput, setDomainInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [report, setReport] = useState<LiveDomainScanResponse | null>(null);

  useEffect(() => {
    if (open) {
      setError(null);
      setSavedNotice(false);
    }
  }, [open]);

  const handleRun = async (e: FormEvent) => {
    e.preventDefault();
    const check = normalizeAndValidateDomain(domainInput);
    if (!check.valid) {
      setError(check.error ?? 'Invalid domain.');
      setReport(null);
      setSavedNotice(false);
      return;
    }

    setError(null);
    setScanning(true);
    setSavedNotice(false);

    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: check.normalizedDomain }),
      });

      const payload = (await response.json().catch(() => ({}))) as Partial<LiveDomainScanResponse> & {
        error?: string;
      };

      if (!response.ok) {
        setReport(null);
        setError(payload.error ?? 'Unable to complete the live domain check right now.');
        return;
      }

      const liveReport = payload as LiveDomainScanResponse;
      setReport(liveReport);

      try {
        await saveExposureCheckLog({
          domain: liveReport.domain,
          subdomainsDiscovered: liveReport.summary.dnsRecordCount,
          exposedServices: liveReport.summary.missingHeaders,
          potentialCves: liveReport.summary.warningHeaders,
          checkedAt: liveReport.checkedAt,
          findings: [],
          technologies: [],
          priorityFix:
            liveReport.priorityFixes[0] ??
            'Baseline DNS mail policies and HTTP security headers passed.',
        });
        setSavedNotice(true);
      } catch {
        setSavedNotice(false);
      }
    } catch {
      setReport(null);
      setError('Network error reaching the KavachScan check API. Please try again.');
    } finally {
      setScanning(false);
    }
  };

  const handleDownloadJson = () => {
    if (!report) return;
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kavachscan-${report.domain.replace(/[^a-z0-9.-]/gi, '_')}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const scoreTone = !report
    ? 'text-cyan-glow border-cyan-glow/30'
    : report.score >= 80
      ? 'text-emerald-pillar border-emerald-pillar/40'
      : report.score >= 55
        ? 'text-amber-reticle border-amber-reticle/40'
        : 'text-coral-reticle border-coral-reticle/40';

  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      title="KavachScan Live Domain Check"
      maxWidth="max-w-3xl"
    >
      <p className="mb-5 text-sm leading-relaxed text-slate-400">
        Run a live passive inspection of public DNS records (A, AAAA, MX, NS, SPF, DMARC), TLS
        certificate health, and HTTP security headers for any public domain. No intrusive payloads
        are sent.
      </p>

      <form onSubmit={handleRun} noValidate className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="exposure-domain" className="sr-only">
          Public root domain
        </label>
        <input
          id="exposure-domain"
          type="text"
          value={domainInput}
          onChange={(e) => setDomainInput(e.target.value)}
          placeholder="cloudflare.com"
          className="flex-1 rounded-full border border-obsidian-border bg-obsidian px-5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-glow focus:outline-none"
        />
        <button
          type="submit"
          disabled={scanning}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-cyan-glow px-6 py-2.5 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan-ice disabled:opacity-65"
        >
          {scanning ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Search className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{scanning ? 'Inspecting…' : 'Check Domain'}</span>
        </button>
      </form>

      {scanning && (
        <p className="mt-3 pl-3 font-mono text-xs text-cyan-ice">
          Resolving DNS records &amp; inspecting HTTPS headers…
        </p>
      )}
      {error && (
        <p role="alert" className="mt-2.5 pl-3 text-xs text-coral-reticle">
          {error}
        </p>
      )}

      {report && !scanning && (
        <div className="mt-6 space-y-5 border-t border-obsidian-border pt-6">
          {/* Header summary & posture score */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-sm font-medium text-cyan-glow">{report.domain}</p>
              <p className="mt-0.5 text-xs text-slate-400">
                Live passive DNS &amp; TLS snapshot ·{' '}
                {new Date(report.checkedAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
                {savedNotice ? ' · Summary logged' : ''}
              </p>
              {report.http.finalUrl && (
                <p className="mt-1 truncate font-mono text-[11px] text-slate-500">
                  {report.http.finalUrl} · HTTP {report.http.statusCode ?? '—'}
                </p>
              )}
            </div>

            <div className={`rounded-xl border bg-obsidian px-5 py-3 text-right ${scoreTone}`}>
              <div className="font-pixel text-3xl font-bold leading-none tabular-nums">
                {report.score}
                <span className="ml-1 text-sm text-slate-400">/100</span>
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Posture score
              </div>
            </div>
          </div>

          {/* TLS + DNS summary cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-obsidian-border bg-obsidian p-4">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-white">
                <Lock className="h-3.5 w-3.5 text-cyan-glow" aria-hidden="true" />
                <span>TLS &amp; Transport</span>
              </div>
              {report.http.reachable ? (
                <div className="space-y-1.5 text-xs text-slate-300">
                  <p>
                    Certificate:{' '}
                    <span
                      className={
                        report.http.tls.valid ? 'font-medium text-emerald-pillar' : 'text-coral-reticle'
                      }
                    >
                      {report.http.tls.valid ? 'Valid & trusted' : 'Unverified'}
                    </span>
                  </p>
                  <p>
                    Protocol:{' '}
                    <span className="font-mono text-white">
                      {report.http.tls.protocol ?? 'Unknown'}
                    </span>
                  </p>
                  <p className="truncate">
                    Issuer:{' '}
                    <span className="text-white">{report.http.tls.issuer ?? 'Not reported'}</span>
                  </p>
                  <p>
                    Expiry:{' '}
                    <span className="font-mono text-white">
                      {report.http.tls.daysRemaining !== null
                        ? `${report.http.tls.daysRemaining} days left`
                        : '—'}
                    </span>
                  </p>
                </div>
              ) : (
                <p className="text-xs leading-relaxed text-amber-reticle">
                  {report.http.note ?? 'HTTPS endpoint did not respond within timeout.'}
                </p>
              )}
            </div>

            <div className="rounded-lg border border-obsidian-border bg-obsidian p-4">
              <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-white">
                <Globe className="h-3.5 w-3.5 text-cyan-glow" aria-hidden="true" />
                <span>DNS &amp; Mail Posture</span>
              </div>
              <div className="space-y-1.5 text-xs text-slate-300">
                <p>
                  Addresses:{' '}
                  <span className="font-mono text-white">
                    {report.dns.aCount} A · {report.dns.aaaaCount} AAAA
                  </span>
                </p>
                {report.dns.ipsSample.length > 0 && (
                  <p className="truncate font-mono text-[11px] text-slate-400">
                    {report.dns.ipsSample.join(', ')}
                  </p>
                )}
                <p>
                  Records:{' '}
                  <span className="font-mono text-white">
                    {report.dns.mxRecords.length} MX · {report.dns.nsRecords.length} NS
                  </span>
                </p>
                <div className="flex flex-wrap gap-3 pt-1 font-mono text-[11px]">
                  <span
                    className={
                      report.dns.hasSpf ? 'text-emerald-pillar' : 'text-amber-reticle'
                    }
                  >
                    SPF: {report.dns.hasSpf ? 'Pass' : 'Missing'}
                  </span>
                  <span
                    className={
                      report.dns.hasDmarc ? 'text-emerald-pillar' : 'text-amber-reticle'
                    }
                  >
                    DMARC: {report.dns.hasDmarc ? 'Pass' : 'Missing'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* HTTP Security Header Checklist */}
          <div>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-white">HTTP Security Headers</h3>
              <span className="font-mono text-[11px] text-slate-400">
                {report.summary.missingHeaders} missing · {report.summary.warningHeaders} warning
              </span>
            </div>
            <div className="divide-y divide-obsidian-border/70 rounded-lg border border-obsidian-border bg-obsidian">
              {report.headers.map((check) => {
                const Icon =
                  check.status === 'pass'
                    ? ShieldCheck
                    : check.status === 'warning'
                      ? AlertTriangle
                      : ShieldAlert;
                const tone =
                  check.status === 'pass'
                    ? 'text-emerald-pillar'
                    : check.status === 'warning'
                      ? 'text-amber-reticle'
                      : 'text-coral-reticle';
                const statusLabel =
                  check.status === 'pass'
                    ? 'Pass'
                    : check.status === 'warning'
                      ? 'Warning'
                      : 'Missing';

                return (
                  <div key={check.key} className="p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="flex items-center gap-2 font-medium text-white">
                        <Icon className={`h-3.5 w-3.5 shrink-0 ${tone}`} aria-hidden="true" />
                        <span>{check.name}</span>
                      </span>
                      <span className={`font-mono text-[11px] font-medium ${tone}`}>
                        {statusLabel}
                      </span>
                    </div>
                    {check.value && (
                      <p className="mt-1 truncate font-mono text-[11px] text-slate-400">
                        {check.value}
                      </p>
                    )}
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{check.note}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Priority fixes */}
          {report.priorityFixes.length > 0 && (
            <div className="rounded-lg border border-amber-reticle/30 bg-amber-reticle/5 p-4">
              <h3 className="mb-2 text-xs font-semibold text-amber-reticle">
                Priority Recommendations
              </h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-slate-200">
                {report.priorityFixes.map((fix) => (
                  <li key={fix} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-amber-reticle">
                      •
                    </span>
                    <span>{fix}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Footer actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-obsidian-border pt-4">
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-obsidian-border px-4 py-2 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-cyan-glow hover:text-cyan-glow"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download JSON Report</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onStartTrial();
              }}
              className="inline-flex min-h-[40px] cursor-pointer items-center rounded-full bg-cyan-glow px-5 py-2 text-xs font-semibold text-obsidian hover:bg-cyan-ice"
            >
              Start Full KavachScan
            </button>
          </div>
        </div>
      )}
    </ModalFrame>
  );
}

export function ProductModal({
  product,
  onClose,
  onRequestDemo,
}: {
  product: ProductCardItem | null;
  onClose: () => void;
  onRequestDemo: (preset: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<'overview' | 'scope'>('overview');

  useEffect(() => {
    if (product) {
      setActiveTab('overview');
    }
  }, [product]);

  const statusTone =
    product?.status === 'LIVE SOON'
      ? 'border-cyan-glow/50 bg-cyan-glow/12 text-cyan-glow'
      : product?.status === 'PUBLIC REPOSITORY'
        ? 'border-emerald-pillar/40 bg-emerald-pillar/10 text-cyan-ice'
        : product?.status === 'IN DEVELOPMENT'
          ? 'border-slate-600/80 bg-obsidian text-slate-200'
          : 'border-obsidian-border bg-obsidian/70 text-slate-400';

  const ctaLabel = !product
    ? ''
    : product.status === 'LIVE SOON'
      ? `Register ${product.name} MVP Interest`
      : product.status === 'PUBLIC REPOSITORY'
        ? `Ask About ${product.name}`
        : product.status === 'UPCOMING'
          ? `Discuss ${product.name} Roadmap`
          : `Inquire About ${product.name}`;

  return (
    <ModalFrame
      open={Boolean(product)}
      onClose={onClose}
      title={product ? `${product.index}. ${product.name}` : ''}
      maxWidth="max-w-2xl"
    >
      {product && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] whitespace-nowrap ${statusTone}`}
              >
                {product.status === 'LIVE SOON' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow" aria-hidden="true" />
                )}
                <span>{product.status}</span>
              </span>
              <p className="text-xs font-medium text-cyan-ice">{product.category}</p>
            </div>
            <div
              role="tablist"
              aria-label="Project details tabs"
              className="flex flex-nowrap gap-1 overflow-x-auto rounded-full border border-obsidian-border bg-obsidian p-1"
            >
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'scope', label: 'Scope & Status' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id as 'overview' | 'scope')}
                  className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                    activeTab === tab.id
                      ? 'bg-cyan-glow text-obsidian'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-5">
              <p className="font-display text-lg leading-snug text-white">
                {product.shortDescription}
              </p>
              <p className="text-sm leading-relaxed text-slate-200">{product.overview}</p>
              <div>
                <h3 className="mb-3 text-xs font-semibold text-indigo-shader">Key focus areas</h3>
                <ul className="space-y-2.5 text-sm text-white">
                  {product.capabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-glow" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-1.5 border-t border-obsidian-border pt-4">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-obsidian-border bg-obsidian px-2.5 py-1 font-mono text-[10.5px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'scope' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {product.stack.map((layer, idx) => (
                  <div
                    key={layer}
                    className="rounded-lg border border-obsidian-border bg-obsidian p-4"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Area 0{idx + 1}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">{layer}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-obsidian-border bg-obsidian p-4 text-xs leading-relaxed text-slate-300">
                <p>
                  <strong className="text-white">Current stage:</strong> {product.status} ·{' '}
                  {product.cadence}
                </p>
                <p className="mt-2">
                  <strong className="text-white">Scope &amp; boundaries:</strong>{' '}
                  {product.scopeNote}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            {product.repoUrl && (
              <a
                href={product.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-obsidian-border px-5 py-2.5 font-mono text-xs font-medium text-cyan-ice transition-colors hover:border-cyan-glow hover:text-cyan-glow"
              >
                View Public Repository
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                const name = product.name;
                onClose();
                onRequestDemo(name);
              }}
              className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center rounded-full bg-cyan-glow px-5 py-2.5 text-sm font-semibold text-obsidian hover:bg-cyan-ice"
            >
              {ctaLabel}
            </button>
          </div>
        </div>
      )}
    </ModalFrame>
  );
}

export function CaseStudyModal({
  study,
  onClose,
  onStartTrial,
}: {
  study: CaseStudy | null;
  onClose: () => void;
  onStartTrial: (preset: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [study]);

  const handleCopySummary = async () => {
    if (!study) return;
    const summary = `${study.company} (${study.sector} · ${study.duration})\n${study.headline}\n${study.metrics
      .map((m) => `- ${m.value}: ${m.label}`)
      .join('\n')}\nOutcome: ${study.outcome}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ModalFrame
      open={Boolean(study)}
      onClose={onClose}
      title={study ? `${study.company} — Deployment Notes` : ''}
      maxWidth="max-w-2xl"
    >
      {study && (
        <div className="space-y-6">
          <p className="text-xs text-cyan-glow">
            {study.sector} · {study.duration}
          </p>
          <p className="font-display text-xl leading-snug text-white">{study.headline}</p>

          <div className="grid grid-cols-1 gap-4 border-y border-obsidian-border py-5 sm:grid-cols-2">
            {study.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-pixel text-3xl font-bold text-cyan-glow">{m.value}</div>
                <p className="mt-1 text-xs text-slate-400">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-slate-200">
            <div>
              <h3 className="mb-1 text-xs font-semibold text-indigo-shader">Challenge</h3>
              <p>{study.challenge}</p>
            </div>
            <div>
              <h3 className="mb-1 text-xs font-semibold text-indigo-shader">Implementation</h3>
              <p>{study.solution}</p>
            </div>
            <div>
              <h3 className="mb-1 text-xs font-semibold text-indigo-shader">Outcome</h3>
              <p>{study.outcome}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-obsidian-border px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-glow hover:text-cyan-glow sm:w-auto"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-pillar" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied ? 'Summary Copied' : 'Copy Summary'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const name = study.company;
                onClose();
                onStartTrial(name);
              }}
              className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center rounded-full bg-cyan-glow px-5 py-2.5 text-sm font-semibold text-obsidian hover:bg-cyan-ice"
            >
              Start Similar Pilot
            </button>
          </div>
        </div>
      )}
    </ModalFrame>
  );
}

export function EngineDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState(CORE_CODE_TABS[0].id);
  const current = CORE_CODE_TABS.find((t) => t.id === activeTab) ?? CORE_CODE_TABS[0];

  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      title="Pramanix Labs Scope Walkthrough"
      maxWidth="max-w-2xl"
    >
      <p className="mb-5 text-sm text-slate-400">
        Inspect high-level scope summaries for Kavach Scan, Sentinel, and Restovra alongside their
        explicit project boundaries.
      </p>

      <div
        role="tablist"
        aria-label="Core architecture stages"
        className="mb-4 flex flex-wrap gap-1 rounded-full border border-obsidian-border bg-obsidian p-1"
      >
        {CORE_CODE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === tab.id
                ? 'bg-cyan-glow text-obsidian'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-lg border border-obsidian-border bg-obsidian">
        <div className="border-b border-obsidian-border px-4 py-2 font-mono text-xs text-slate-400">
          {current.file}
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-cyan-ice">
          <code>{current.code}</code>
        </pre>
      </div>
    </ModalFrame>
  );
}

export function LegalModal({
  doc,
  onClose,
}: {
  doc: 'terms' | 'privacy' | 'security' | null;
  onClose: () => void;
}) {
  const active = doc ? LEGAL_DOCS[doc] : null;

  return (
    <ModalFrame open={Boolean(active)} onClose={onClose} title={active?.title ?? ''}>
      {active && (
        <div className="space-y-4 text-sm leading-relaxed text-slate-200">
          <p className="text-xs text-slate-400">{active.updated}</p>
          {active.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      )}
    </ModalFrame>
  );
}
