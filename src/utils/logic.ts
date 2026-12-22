export interface BookingValidationResult {
  valid: boolean;
  errors: {
    name?: string;
    email?: string;
    company?: string;
  };
}

export interface ExposureCheckValidation {
  valid: boolean;
  normalizedDomain: string;
  error?: string;
}

export interface ExposureServiceFinding {
  port: string;
  service: string;
  exposure: 'Public' | 'Restricted' | 'Misconfigured';
  risk: 'High' | 'Medium' | 'Low';
  note: string;
}

export interface ExposurePreviewReport {
  domain: string;
  checkedAt: string;
  subdomainsDiscovered: number;
  exposedServices: number;
  potentialCves: number;
  priorityFix: string;
  technologies: string[];
  findings: ExposureServiceFinding[];
}

export type BillingCycle = 'annual' | 'monthly';

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const DOMAIN_PATTERN =
  /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/;
export const BOOKING_REF_PATTERN = /^PMX-[0-9]{6}$/;

export const BOOKING_SCOPES = [
  'Kavach Scan',
  'Sentinel',
  'Trace',
  'Blackbox',
  'Second Life ID',
  'Relic',
  'Restovra',
  'Pramanix AI',
  'Pramanix AI Suite',
  'KavachScan',
  'Starter Plan',
  'Growth Plan',
  'Enterprise Plan',
  'Pramanix Support',
] as const;

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length >= 5 && trimmed.length <= 160 && EMAIL_PATTERN.test(trimmed);
}

export function validateNewsletterEmail(email: string): {
  valid: boolean;
  error?: string;
} {
  if (!email.trim()) {
    return { valid: false, error: 'Enter your email address to subscribe.' };
  }
  if (!validateEmail(email)) {
    return { valid: false, error: 'Enter a valid email address.' };
  }
  return { valid: true };
}

export function stepCarouselIndex(current: number, total: number, delta: number): number {
  if (total <= 0) return 0;
  return (current + delta + total) % total;
}

export function formatSlideCounter(index: number, total: number): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(index + 1)} / ${pad(total)}`;
}

export function validateBookingForm(input: {
  name: string;
  email: string;
  company: string;
}): BookingValidationResult {
  const errors: BookingValidationResult['errors'] = {};
  const trimmedName = input.name.trim();
  const trimmedCompany = input.company.trim();

  if (trimmedName.length < 2 || trimmedName.length > 100) {
    errors.name = 'Please enter your full name (2–100 characters).';
  }
  if (!validateEmail(input.email)) {
    errors.email = 'Please enter a valid work email address.';
  }
  if (trimmedCompany.length < 2 || trimmedCompany.length > 120) {
    errors.company = 'Please enter your organization name (2–120 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function normalizeAndValidateDomain(raw: string): ExposureCheckValidation {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]
    .split('?')[0]
    .split(':')[0];

  if (!cleaned) {
    return {
      valid: false,
      normalizedDomain: '',
      error: 'Enter a domain such as acme.com to run a passive check.',
    };
  }

  if (!DOMAIN_PATTERN.test(cleaned) || cleaned.length < 4 || cleaned.length > 253) {
    return {
      valid: false,
      normalizedDomain: cleaned,
      error: 'Enter a valid root domain without spaces or special characters.',
    };
  }

  return {
    valid: true,
    normalizedDomain: cleaned,
  };
}

function hashDomain(domain: string): number {
  let hash = 2166136261;
  for (let i = 0; i < domain.length; i++) {
    hash ^= domain.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

export function buildExposurePreview(
  domain: string,
  timestamp = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
): ExposurePreviewReport {
  const seed = hashDomain(domain);
  const subdomainsDiscovered = 14 + (seed % 42);
  const exposedServices = 3 + (seed % 5);
  const potentialCves = 2 + (seed % 6);

  const techPool = [
    ['Nginx', 'Node.js', 'PostgreSQL', 'Cloudflare', 'GraphQL'],
    ['Envoy', 'Kubernetes', 'AWS S3', 'OpenID Connect', 'Redis'],
    ['Apache', 'Python', 'FastAPI', 'Terraform', 'Stripe API'],
  ];
  const technologies = techPool[seed % techPool.length];

  const findings: ExposureServiceFinding[] = [
    {
      port: '443',
      service: `api.${domain}`,
      exposure: 'Public',
      risk: 'Medium',
      note: 'TLS 1.3 enabled; GraphQL introspection endpoint responds publicly.',
    },
    {
      port: '8443',
      service: `staging.${domain}`,
      exposure: 'Misconfigured',
      risk: 'High',
      note: 'Pre-production portal reachable without VPN allowlist enforcement.',
    },
    {
      port: '22',
      service: `bastion.${domain}`,
      exposure: 'Restricted',
      risk: 'Low',
      note: 'SSH banner exposed on perimeter edge; key-only auth recommended.',
    },
  ];

  const priorityFix =
    seed % 2 === 0
      ? `Restrict staging.${domain} behind identity-aware proxy and disable public GraphQL schema introspection.`
      : `Rotate exposed session cookies on api.${domain} and enforce strict CORS origin rules across edge routes.`;

  return {
    domain,
    checkedAt: timestamp,
    subdomainsDiscovered,
    exposedServices,
    potentialCves,
    priorityFix,
    technologies,
    findings,
  };
}

export function computePlanPrice(monthlyBaseUsd: number, cycle: BillingCycle): {
  displayPrice: number;
  suffix: string;
  savingsPercent: number;
} {
  if (cycle === 'annual') {
    const annualDiscounted = Math.round(monthlyBaseUsd * 0.8);
    return {
      displayPrice: annualDiscounted,
      suffix: '/ mo billed annually',
      savingsPercent: 20,
    };
  }
  return {
    displayPrice: monthlyBaseUsd,
    suffix: '/ mo billed monthly',
    savingsPercent: 0,
  };
}

export function formatCurrencyUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export function createReferenceId(seedText: string): string {
  const num = (hashDomain(seedText) % 900000) + 100000;
  return `PMX-${num}`;
}

export type SurfaceTheme = 'dark' | 'light';

export function resolveNavbarTheme(surface: string | null | undefined): SurfaceTheme {
  return surface === 'light' ? 'light' : 'dark';
}

export function shouldSkipPreloader(search: string, prefersReducedMotion: boolean): boolean {
  if (prefersReducedMotion) return true;
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

export function stepOdometerIndex(current: number, length: number, delta = 1): number {
  if (length <= 0) return 0;
  return (current + delta + length) % length;
}

export interface FilterableDashboardRow {
  target: string;
  state: string;
  metric: string;
  severity: string;
  evidence: string;
}

export function filterDashboardRows<T extends FilterableDashboardRow>(
  rows: readonly T[],
  filter: string,
  searchQuery: string
): T[] {
  const normalizedFilter = filter.trim().toLowerCase();
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return rows.filter((row) => {
    const matchesFilter =
      !normalizedFilter ||
      normalizedFilter === 'all' ||
      row.severity.toLowerCase() === normalizedFilter ||
      row.state.toLowerCase().includes(normalizedFilter);

    const matchesQuery =
      !normalizedQuery ||
      row.target.toLowerCase().includes(normalizedQuery) ||
      row.state.toLowerCase().includes(normalizedQuery) ||
      row.metric.toLowerCase().includes(normalizedQuery) ||
      row.evidence.toLowerCase().includes(normalizedQuery);

    return matchesFilter && matchesQuery;
  });
}

