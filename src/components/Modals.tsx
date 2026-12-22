import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Check, Loader2, Search, X } from 'lucide-react';
import { LEGAL_DOCS, type CaseStudy, type ProductCardItem } from '../data/content';
import { saveBookingRequest, saveExposureCheckLog } from '../lib/firebase';
import {
  buildExposurePreview,
  createReferenceId,
  normalizeAndValidateDomain,
  validateBookingForm,
  type ExposurePreviewReport,
} from '../utils/logic';

const CORE_CODE_TABS = [
  {
    id: 'ai',
    file: 'pramanix_core.py',
    label: '01. AI Core',
    code: `class PramanixAICore:
    """Unified orchestration layer across all 6 products."""

    def dispatch(self, event: EcosystemEvent) -> ActionPlan:
        context = self.knowledge_graph.correlate(event)
        return self.guardrails.approve(
            plan=self.agent.synthesize(context),
            audit=True,
        )`,
  },
  {
    id: 'kavach',
    file: 'kavachscan.py',
    label: '02. KavachScan',
    code: `def validate_surface(domain: str) -> list[VerifiedFinding]:
    """Non-destructive autonomous exploit validation."""

    assets = kavach.discover_subdomains_and_apis(domain)
    with SandboxGuard(rate_limit=12):
        return [
            f for f in kavach.test_chains(assets)
            if f.has_reproducible_proof()
        ]`,
  },
  {
    id: 'relic',
    file: 'relic_vault.py',
    label: '03. RELIC Proof',
    code: `def seal_provenance(passport: SecondLifeID, event: dict) -> Proof:
    """Cryptographically timestamp product & audit records."""

    digest = merkle.hash_canonical(passport.id, event)
    return relic.anchor(digest, visibility="verifiable")`,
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
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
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
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`relative max-h-[90vh] w-full overflow-y-auto rounded-xl border border-obsidian-border bg-obsidian-card p-6 text-white sm:p-8 ${maxWidth}`}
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
              <option value="Pramanix AI Suite">Pramanix AI Suite</option>
              <option value="KavachScan">KavachScan</option>
              <option value="Restovra">Restovra</option>
              <option value="SECOND-LIFE-ID">SECOND-LIFE-ID</option>
              <option value="Pramanix Shelf">Pramanix Shelf</option>
              <option value="RELIC">RELIC</option>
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
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [report, setReport] = useState<ExposurePreviewReport | null>(null);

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
    setSaving(true);
    const nextReport = buildExposurePreview(check.normalizedDomain);
    setReport(nextReport);
    try {
      await saveExposureCheckLog(nextReport);
      setSavedNotice(true);
    } catch {
      setSavedNotice(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalFrame
      open={open}
      onClose={onClose}
      title="KavachScan Passive Preview"
      maxWidth="max-w-2xl"
    >
      <p className="mb-5 text-sm leading-relaxed text-slate-400">
        Explore an illustrative passive reconnaissance preview for any root domain. No active scan
        traffic is generated.
      </p>

      <form onSubmit={handleRun} noValidate className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="exposure-domain" className="sr-only">
          Root domain
        </label>
        <input
          id="exposure-domain"
          type="text"
          value={domainInput}
          onChange={(e) => setDomainInput(e.target.value)}
          placeholder="example.com"
          className="flex-1 rounded-full border border-obsidian-border bg-obsidian px-5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-glow focus:outline-none"
        />
        <button
          type="submit"
          disabled={saving}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-cyan-glow px-6 py-2.5 text-sm font-semibold text-obsidian transition-colors hover:bg-cyan-ice disabled:opacity-65"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Search className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{saving ? 'Logging…' : 'Run Preview'}</span>
        </button>
      </form>
      {error && <p className="mt-2 pl-3 text-xs text-coral-reticle">{error}</p>}

      {report && (
        <div className="mt-6 space-y-5 border-t border-obsidian-border pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-sm font-medium text-cyan-glow">{report.domain}</p>
              <p className="text-xs text-slate-400">
                Modeled surface preview · {report.checkedAt}
                {savedNotice ? ' · Request logged' : ''}
              </p>
            </div>
            <div className="flex gap-6 text-right">
              <div>
                <div className="font-pixel text-lg font-bold text-white">
                  {report.subdomainsDiscovered}
                </div>
                <div className="text-[11px] text-slate-400">Subdomains</div>
              </div>
              <div>
                <div className="font-pixel text-lg font-bold text-cyan-glow">
                  {report.exposedServices}
                </div>
                <div className="text-[11px] text-slate-400">Exposed</div>
              </div>
              <div>
                <div className="font-pixel text-lg font-bold text-white">
                  {report.potentialCves}
                </div>
                <div className="text-[11px] text-slate-400">CVEs</div>
              </div>
            </div>
          </div>

          <div className="divide-y divide-obsidian-border/70 rounded-lg border border-obsidian-border bg-obsidian">
            {report.findings.map((finding) => (
              <div key={finding.service} className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-white">
                    {finding.service}:{finding.port}
                  </span>
                  <span className="text-slate-400">
                    {finding.exposure} · Risk: {finding.risk}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{finding.note}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-obsidian-border pt-4">
            <span className="text-xs text-slate-400">
              Stack: {report.technologies.join(' · ')}
            </span>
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
  return (
    <ModalFrame
      open={Boolean(product)}
      onClose={onClose}
      title={product ? `${product.index}. ${product.name}` : ''}
    >
      {product && (
        <div className="space-y-6">
          <p className="text-xs font-medium text-cyan-glow">
            {product.category} · {product.cadence}
          </p>
          <p className="text-sm leading-relaxed text-slate-200">{product.overview}</p>

          <div>
            <h3 className="mb-3 text-xs font-semibold text-indigo-shader">Core capabilities</h3>
            <ul className="space-y-2.5 text-sm text-white">
              {product.capabilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-glow" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="border-t border-obsidian-border pt-4 text-xs text-slate-400">
            Architecture: {product.stack.join(' · ')}
          </p>

          <button
            type="button"
            onClick={() => {
              const name = product.name;
              onClose();
              onRequestDemo(name);
            }}
            className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-cyan-glow px-5 py-2.5 text-sm font-semibold text-obsidian hover:bg-cyan-ice"
          >
            Request {product.name} Access
          </button>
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

          <button
            type="button"
            onClick={() => {
              const name = study.company;
              onClose();
              onStartTrial(name);
            }}
            className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-cyan-glow px-5 py-2.5 text-sm font-semibold text-obsidian hover:bg-cyan-ice"
          >
            Start Similar Pilot
          </button>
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
      title="Pramanix AI Core Walkthrough"
      maxWidth="max-w-2xl"
    >
      <p className="mb-5 text-sm text-slate-400">
        Inspect how Pramanix AI Core coordinates KavachScan validation and RELIC cryptographic proofs.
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
