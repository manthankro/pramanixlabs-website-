export const MEDIA_ASSETS = {
  heroCity: '/assets/aistudio/hero_pramanix_city_1797868358482_874f17f5.jpg',
  engineMonolith: '/assets/aistudio/engine_prama_abstract_1797868361060_3f0fde8b.jpg',
  bentoFins: '/assets/aistudio/bento_speed_visual_1797868361072_9ec2c857.jpg',
  platformMap: '/assets/aistudio/platform_network_map_1797868359366_d30d632c.jpg',
  caseStudyStudio: '/assets/aistudio/case_study_datacenter_1797868362479_2eb4315c.jpg',
} as const;

export const CLIENT_NAMES = [
  'Pramanix AI',
  'KavachScan',
  'Restovra',
  'SECOND-LIFE-ID',
  'Pramanix Shelf',
  'RELIC',
  'Meridian Bank',
  'Helios Energy',
  'Apex Health',
  'Nordic Cloud',
];

export interface CarouselSlide {
  id: string;
  word: string;
  hollowText: string;
  subtitle: string;
  description: string;
  reticleColor: string;
  glowColor: string;
  tag: string;
}

export const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'build',
    word: 'BUILD',
    hollowText: 'SYSTEMS',
    subtitle: 'Autonomous product architecture engineered for speed and longevity.',
    description:
      'From AI-native workflows to distributed identity registries, PramanixLabs designs resilient products built to operate under real-world load from day one.',
    reticleColor: '#5B8DEF',
    glowColor: 'rgba(91, 141, 239, 0.22)',
    tag: 'Pramanix AI Core',
  },
  {
    id: 'secure',
    word: 'SECURE',
    hollowText: 'EVERYTHING',
    subtitle: 'Continuous offensive validation backed by reproducible exploit proof.',
    description:
      'KavachScan maps your evolving attack surface, chains multi-step vulnerabilities, and removes false-positive noise so teams ship with verified confidence.',
    reticleColor: '#E09F5A',
    glowColor: 'rgba(224, 159, 90, 0.20)',
    tag: 'KavachScan Engine',
  },
  {
    id: 'ship',
    word: 'SHIP',
    hollowText: 'FASTER',
    subtitle: 'Event-driven releases without waiting weeks for manual sign-off.',
    description:
      'Embed continuous checks directly into CI/CD pipelines across Restovra, Pramanix Shelf, and enterprise APIs with automated regression verification.',
    reticleColor: '#22B8A6',
    glowColor: 'rgba(34, 184, 166, 0.20)',
    tag: 'Zero-Friction Pipelines',
  },
  {
    id: 'scale',
    word: 'SCALE',
    hollowText: 'GLOBALLY',
    subtitle: 'Cryptographic trust and verifiable records across borders.',
    description:
      'SECOND-LIFE-ID and RELIC deliver tamper-evident product lifecycles, verifiable digital provenance, and automated compliance reporting worldwide.',
    reticleColor: '#9B87F5',
    glowColor: 'rgba(155, 135, 245, 0.22)',
    tag: 'Global Infrastructure',
  },
];

export interface StickyPillar {
  id: 'build' | 'secure' | 'ship';
  tabLabel: string;
  title: string;
  headline: string;
  glowClass: string;
  accentHex: string;
  cardBorder: string;
  features: Array<{
    title: string;
    detail: string;
  }>;
  highlights: string[];
  deepNote: string;
}

export const STICKY_PILLARS: StickyPillar[] = [
  {
    id: 'build',
    tabLabel: '+ BUILD',
    title: 'BUILD',
    headline:
      'Engineering modular AI and digital infrastructure built for clarity, resilience, and rapid iteration.',
    glowClass: 'bg-cyan-glow/22',
    accentHex: '#5B8DEF',
    cardBorder: 'border-cyan-glow/30',
    features: [
      {
        title: 'AI-Native Core',
        detail: 'Pramanix AI unifies reasoning pipelines, automation agents, and telemetry APIs.',
      },
      {
        title: 'Vertical Products',
        detail: 'Focused suites for hospitality (Restovra), inventory (Shelf), and identity (SECOND-LIFE-ID).',
      },
      {
        title: 'Clean Architecture',
        detail: 'Composable TypeScript and Python services ready for single-tenant or cloud deployment.',
      },
    ],
    highlights: ['Pramanix AI Core', 'REST & GraphQL APIs', 'Composable Microservices'],
    deepNote:
      'Every product inside the PramanixLabs ecosystem shares a unified identity layer, strict audit logging, and real-time event streaming.',
  },
  {
    id: 'secure',
    tabLabel: '+ SECURE',
    title: 'SECURE',
    headline:
      'KavachScan does not wait for an annual pentest. It continuously discovers, tests, and proves real exploitability.',
    glowClass: 'bg-violet-shader/22',
    accentHex: '#9B87F5',
    cardBorder: 'border-violet-shader/35',
    features: [
      {
        title: 'Continuous Discovery',
        detail: 'Inventories subdomains, cloud buckets, shadow APIs, and third-party dependencies hourly.',
      },
      {
        title: 'Proof-of-Exploit',
        detail: 'Delivers sanitized reproducible traces so engineers fix reachable risk instead of noise.',
      },
      {
        title: 'Safe Guardrails',
        detail: 'Runs inside isolated ephemeral sandboxes with strict throttling and non-destructive scopes.',
      },
    ],
    highlights: ['KavachScan Engine', 'Zero-Day Checks', 'Shadow IT Discovery'],
    deepNote:
      'Automated offensive runs trigger immediately on pull requests, cloud drift events, and newly disclosed CVE advisories.',
  },
  {
    id: 'ship',
    tabLabel: '+ SHIP',
    title: 'SHIP',
    headline:
      'Turn verified provenance, security sign-off, and automated compliance into a continuous release velocity advantage.',
    glowClass: 'bg-emerald-pillar/22',
    accentHex: '#22B8A6',
    cardBorder: 'border-emerald-pillar/35',
    features: [
      {
        title: 'Automated Retesting',
        detail: 'Replays verified exploit proofs automatically the moment a remediation PR merges.',
      },
      {
        title: 'Audit-Ready Evidence',
        detail: 'Live exports mapped cleanly to SOC 2 Type II, ISO 27001, DORA, and NIS2 controls.',
      },
      {
        title: 'Verifiable Provenance',
        detail: 'SECOND-LIFE-ID and RELIC stamp every lifecycle event with cryptographic integrity.',
      },
    ],
    highlights: ['CI/CD Integration', 'Live Compliance Packs', 'Digital Passports'],
    deepNote:
      'Engineering and compliance teams share one real-time record—replacing static quarterly spreadsheets with continuous proof.',
  },
];

export interface ProductCardItem {
  id: string;
  index: string;
  name: string;
  category: string;
  shortDescription: string;
  overview: string;
  cadence: string;
  capabilities: string[];
  stack: string[];
  icon: 'ai' | 'kavach' | 'restovra' | 'id' | 'shelf' | 'relic';
}

export const PRAMANIX_PRODUCTS: ProductCardItem[] = [
  {
    id: 'pramanix-ai',
    index: '01',
    name: 'Pramanix AI',
    category: 'Autonomous Core',
    shortDescription:
      'Agentic AI orchestration powering continuous reasoning, workflow automation, and decision synthesis across the suite.',
    overview:
      'Pramanix AI is the central intelligence plane connecting security telemetry, operational workflows, and structured knowledge into fast, auditable actions.',
    cadence: 'Real-time orchestration',
    capabilities: [
      'Multi-agent task planning with deterministic guardrails',
      'Context-aware code, log, and risk synthesis',
      'Direct API hooks for enterprise Slack, Jira, and GitHub',
    ],
    stack: ['Python', 'TypeScript', 'Vector Graph'],
    icon: 'ai',
  },
  {
    id: 'kavachscan',
    index: '02',
    name: 'KavachScan',
    category: 'Offensive Security',
    shortDescription:
      'Continuous autonomous penetration testing and attack surface validation with reproducible proof-of-exploit.',
    overview:
      'Built to replace noisy static scanners, KavachScan discovers live exposure across web, API, and cloud infrastructure and verifies real exploit chains safely.',
    cadence: 'Continuous CI/CD & hourly',
    capabilities: [
      'External & shadow asset discovery across DNS and cloud',
      'Multi-step exploit validation with zero guesswork',
      'Automated re-testing and compliance evidence packs',
    ],
    stack: ['Kavach Engine', 'Ephemeral Sandboxes', 'OpenAPI'],
    icon: 'kavach',
  },
  {
    id: 'restovra',
    index: '03',
    name: 'Restovra',
    category: 'Hospitality OS',
    shortDescription:
      'Smart restaurant operations, live kitchen coordination, digital menus, and demand forecasting built for speed.',
    overview:
      'Restovra unifies table service, QR ordering, live KDS routing, and automated inventory depletion for modern hospitality brands.',
    cadence: 'Sub-second kitchen sync',
    capabilities: [
      'Real-time order routing across bar and kitchen stations',
      'Zero-friction guest ordering and split billing flows',
      'AI-assisted prep forecasting to cut food waste',
    ],
    stack: ['React', 'Realtime Edge', 'POS Bridge'],
    icon: 'restovra',
  },
  {
    id: 'second-life-id',
    index: '04',
    name: 'SECOND-LIFE-ID',
    category: 'Digital Identity',
    shortDescription:
      'Verifiable digital product passports enabling circular resale, warranty history, and anti-counterfeit checks.',
    overview:
      'SECOND-LIFE-ID assigns tamper-evident cryptographic identities to physical goods, allowing owners and buyers to verify authenticity and repair history instantly.',
    cadence: 'Immutable ledger proof',
    capabilities: [
      'QR / NFC passport minting for manufactured goods',
      'Transferable ownership and authorized repair logs',
      'EU Digital Product Passport compliance readiness',
    ],
    stack: ['Signed Attestations', 'NFC / QR', 'API SDK'],
    icon: 'id',
  },
  {
    id: 'pramanix-shelf',
    index: '05',
    name: 'Pramanix Shelf',
    category: 'Smart Inventory',
    shortDescription:
      'Real-time catalog tracking, automated restock alerts, and cross-location visibility for fast-moving goods.',
    overview:
      'Pramanix Shelf eliminates blind spots across retail stores and warehouses with live SKU velocity tracking, batch expiry alerts, and one-click vendor POs.',
    cadence: 'Live multi-branch sync',
    capabilities: [
      'Batch expiry and shrink anomaly notifications',
      'Automated reorder thresholds based on velocity',
      'Unified barcode and mobile scan workflows',
    ],
    stack: ['Cloud Sync', 'Barcode Vision', 'Webhooks'],
    icon: 'shelf',
  },
  {
    id: 'relic',
    index: '06',
    name: 'RELIC',
    category: 'Provenance Vault',
    shortDescription:
      'Cryptographic archival vault protecting high-value digital records, certificates, and historical asset provenance.',
    overview:
      'RELIC preserves mission-critical documents, ownership deeds, and compliance artifacts with timestamped cryptographic integrity and verifiable public proofs.',
    cadence: 'Permanent encrypted vault',
    capabilities: [
      'Timestamped hash anchoring for sensitive records',
      'Fine-grained role-based viewing and share links',
      'Independent zero-knowledge verification endpoints',
    ],
    stack: ['AES-256-GCM', 'Merkle Proofs', 'Audit API'],
    icon: 'relic',
  },
];

export interface CaseStudy {
  id: string;
  company: string;
  sector: string;
  headline: string;
  metrics: Array<{
    value: string;
    label: string;
  }>;
  quote: string;
  author: string;
  role: string;
  challenge: string;
  solution: string;
  outcome: string;
  duration: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kavach-case',
    company: 'KavachScan Enterprise',
    sector: 'Continuous Offensive Security',
    headline:
      'Achieved 650% ROI and validated 5,200+ exposed assets with continuous KavachScan sweeps.',
    metrics: [
      { value: '650%', label: 'ROI in prevented annual loss exposure' },
      { value: '>65%', label: 'Faster remediation on verified critical paths' },
    ],
    quote:
      'Replacing quarterly scanner PDFs with verified proof-of-exploit cut triage meetings in half and delivered live audit evidence.',
    author: 'Rohan Deshmukh',
    role: 'Chief Information Security Officer',
    challenge:
      'Rapid microservice releases outpaced annual third-party audits, leaving shadow APIs and authentication flows untested for months.',
    solution:
      'Connected KavachScan to staging and production DNS ranges, triggering continuous validation on every major release across 18 engineering squads.',
    outcome:
      'Validated 14 high-impact authorization gaps in the first 30 days with zero downtime and full DORA compliance readiness.',
    duration: '12-month deployment',
  },
  {
    id: 'restovra-case',
    company: 'Restovra Hospitality',
    sector: 'Operations & Kitchen Tech',
    headline:
      'Cut peak-hour ticket turnaround by 41% and reduced weekly prep waste across 18 locations.',
    metrics: [
      { value: '41%', label: 'Faster peak-hour kitchen ticket turnaround' },
      { value: '99.8%', label: 'Order sync reliability across live stations' },
    ],
    quote:
      'Restovra paired instant guest ordering with Pramanix Shelf tracking so kitchen teams stopped running out of key items mid-service.',
    author: 'Meera Kulkarni',
    role: 'Director of Operations',
    challenge:
      'Disconnected POS tablets, paper tickets, and manual end-of-night inventory counts created bottlenecks during weekend rushes.',
    solution:
      'Rolled out Restovra digital routing alongside automated Pramanix Shelf stock alerts synced directly to supplier replenishment lists.',
    outcome:
      'Saved 14 staff hours per venue weekly while increasing average table turn speed during Friday and Saturday dinner service.',
    duration: '9-month rollout',
  },
  {
    id: 'second-life-case',
    company: 'SECOND-LIFE-ID',
    sector: 'Circular Identity & Provenance',
    headline:
      'Issued 120K+ verifiable digital product passports anchored with RELIC cryptographic proofs.',
    metrics: [
      { value: '120K+', label: 'Passports issued and cryptographically verified' },
      { value: '10×', label: 'Faster resale & warranty authenticity checks' },
    ],
    quote:
      'Customers scan a single tag to confirm authenticity, warranty history, and prior servicing—removing friction from circular resale.',
    author: 'Elena Lindqvist',
    role: 'VP of Trust & Provenance',
    challenge:
      'Counterfeit secondary-market listings and lost paper receipts eroded buyer confidence and delayed warranty claims by weeks.',
    solution:
      'Embedded SECOND-LIFE-ID tags at manufacturing paired with RELIC timestamped repair and ownership transfer vaults.',
    outcome:
      'Reduced counterfeit dispute volume by 89% while unlocking instant QR verification across global retail partners.',
    duration: '14-month program',
  },
];

export const DASHBOARD_TABS = {
  ai: {
    id: 'ai',
    label: 'Pramanix AI',
    endpoint: 'core.pramanixlabs.com/agents',
    kpiLabel: 'Active pipelines',
    kpiValue: '48',
    secondaryLabel: 'Mean latency',
    secondaryValue: '184ms',
    rows: [
      { target: 'prama-triage-agent', state: 'Verified', metric: '1,420 runs', color: 'text-cyan-glow' },
      { target: 'restovra-forecast-v2', state: 'Active', metric: '99.2% acc', color: 'text-emerald-pillar' },
      { target: 'shelf-reorder-sync', state: 'Active', metric: '18 stores', color: 'text-cyan-glow' },
      { target: 'relic-hash-anchor', state: 'Sealed', metric: '120K proofs', color: 'text-indigo-shader' },
    ],
  },
  kavach: {
    id: 'kavach',
    label: 'KavachScan',
    endpoint: 'kavach.pramanixlabs.com/live',
    kpiLabel: 'Assets mapped',
    kpiValue: '5,240',
    secondaryLabel: 'Verified accuracy',
    secondaryValue: '99.4%',
    rows: [
      { target: 'api-v2.client.io', state: 'Proof attached', metric: 'Critical', color: 'text-coral-reticle' },
      { target: 'staging-admin.client.io', state: 'Fixed · Retested', metric: 'Resolved', color: 'text-emerald-pillar' },
      { target: 'auth.client.io', state: 'Proof attached', metric: 'High', color: 'text-amber-reticle' },
      { target: 'edge-cdn.client.io', state: 'Hardened', metric: 'Clean', color: 'text-cyan-glow' },
    ],
  },
} as const;

export const FOOTER_CODE_BLOCKS = {
  left: `class PramanixLabs:
    def hello(self):
        return "Build. Secure."

    def discover(self):
        return self.map_stack()

    def validate(self, target):
        return kavach.prove(target)

    def ship(self, record):
        return relic.seal(record)`,
  right: `while system.is_online():
    pramanix.ai.orchestrate()
    kavach.validate_surface()
    restovra.sync_orders()
    second_life.verify_id()
    shelf.track_velocity()
    relic.seal_proofs()
    log.ok("Cycle complete")`,
};

export const LEGAL_DOCS: Record<'terms' | 'privacy' | 'security', { title: string; updated: string; paragraphs: string[] }> = {
  terms: {
    title: 'Terms of Service',
    updated: 'Effective December 2026',
    paragraphs: [
      'Authorized Testing Only: Customers must verify ownership or explicit written authorization for every domain, IP range, API endpoint, and cloud account submitted to KavachScan.',
      'Safe Execution Scope: Autonomous validation runs operate within non-destructive rate limits agreed during onboarding. Denial-of-service stress testing is strictly prohibited.',
      'Confidentiality: All vulnerability findings, product records, and cryptographic proofs stored in RELIC belong exclusively to the customer.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective December 2026',
    paragraphs: [
      'Data Minimization: PramanixLabs processes only the technical metadata and contact information needed to operate Pramanix AI, KavachScan, Restovra, SECOND-LIFE-ID, Pramanix Shelf, and RELIC.',
      'Zero Data Resale: Customer scan telemetry, inventory records, and executive contact details are never sold, licensed, or shared with third-party advertisers.',
      'Regional Hosting: Enterprise workspaces support EU, US, and India regional data residency with strict deletion guarantees upon contract termination.',
    ],
  },
  security: {
    title: 'Security Policy & Responsible Disclosure',
    updated: 'Effective December 2026',
    paragraphs: [
      'Independent Assurance: PramanixLabs maintains ISO 27001 certification and SOC 2 Type II controls, audited annually by independent assessors.',
      'Tenant Isolation: KavachScan workers execute inside ephemeral, single-tenant sandboxed containers destroyed immediately after each validation run.',
      'Responsible Disclosure: If you identify a security concern affecting PramanixLabs infrastructure, email security@pramanixlabs.com for priority triage within 24 hours.',
    ],
  },
};

export interface PricingPlan {
  id: 'starter' | 'growth' | 'enterprise';
  name: string;
  presetValue: string;
  tagline: string;
  monthlyBaseUsd: number;
  customLabel?: string;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    presetValue: 'Starter Plan',
    tagline: 'Focused autonomous validation for early-stage product and security teams.',
    monthlyBaseUsd: 1200,
    ctaLabel: 'Start Starter',
    features: [
      'Up to 150 monitored domains, APIs & endpoints',
      'Weekly KavachScan proof-of-exploit sweeps',
      'Pramanix AI triage summaries & Slack alerts',
      'SOC 2 & ISO 27001 starter evidence exports',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    presetValue: 'Growth Plan',
    tagline: 'Continuous CI/CD security, AI orchestration, and provenance for scaling orgs.',
    monthlyBaseUsd: 2500,
    featured: true,
    ctaLabel: 'Start Growth',
    features: [
      'Up to 2,500 live cloud, web & shadow assets',
      'Continuous PR-triggered KavachScan validation',
      'Full Pramanix AI Core agent orchestration',
      'Restovra, Shelf & SECOND-LIFE-ID API access',
      'Automated exploit retesting & live compliance',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    presetValue: 'Enterprise Plan',
    tagline: 'Dedicated single-tenant isolation, custom SLAs, and global residency.',
    monthlyBaseUsd: 0,
    customLabel: 'Custom',
    ctaLabel: 'Contact Sales',
    features: [
      'Unlimited assets across multi-region clusters',
      'Dedicated ephemeral single-tenant sandboxes',
      'EU, US & India regional data residency options',
      'RELIC custom cryptographic anchoring & KMS',
      'Named security architect & 24/7 response SLA',
    ],
  },
];

export const INFRA_HIGHLIGHTS = [
  { label: 'Sandbox isolation', value: 'Single-tenant', detail: 'Destroyed immediately after each run' },
  { label: 'Median proof latency', value: '184ms', detail: 'Event-driven telemetry pipeline' },
  { label: 'Data residency', value: 'EU / US / IN', detail: 'Strict regional encryption at rest' },
  { label: 'Compliance mapping', value: 'ISO · SOC 2', detail: 'Continuous DORA & NIS2 exports' },
] as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-safe',
    question: 'Does KavachScan disrupt production traffic or cause downtime?',
    answer:
      'No. Every validation run executes inside rate-limited ephemeral sandboxes using non-destructive proof-of-exploit checks. Engineering teams configure explicit allowlists, maintenance windows, and concurrency ceilings before any sweep begins.',
  },
  {
    id: 'faq-suite',
    question: 'Can we adopt one product like KavachScan without the full suite?',
    answer:
      'Yes. Pramanix AI, KavachScan, Restovra, SECOND-LIFE-ID, Pramanix Shelf, and RELIC each deploy independently via standalone APIs. When you connect more modules later, they automatically share the same identity plane and audit log.',
  },
  {
    id: 'faq-false-positives',
    question: 'How does PramanixLabs eliminate noisy false positives?',
    answer:
      'Unlike static pattern scanners that flag theoretical risks, KavachScan attaches a sanitized, reproducible execution proof to each verified finding. That means engineers focus exclusively on reachable issues and retest automatically after merging a fix.',
  },
  {
    id: 'faq-compliance',
    question: 'Which compliance frameworks are supported out of the box?',
    answer:
      'Continuous evidence exports map cleanly to ISO 27001, SOC 2 Type II, DORA, and NIS2 controls. RELIC anchors timestamped artifacts cryptographically so auditors receive verifiable records instead of manual spreadsheets.',
  },
  {
    id: 'faq-onboarding',
    question: 'How long does initial onboarding typically take?',
    answer:
      'Most teams connect their root domains, GitHub repositories, and staging endpoints in under 30 minutes. Initial asset discovery populates the live workspace immediately, with first verified proofs ready the same day.',
  },
];

