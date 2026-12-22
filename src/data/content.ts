export const MEDIA_ASSETS = {
  heroCity: '/assets/aistudio/hero_pramanix_city_1797868358482_874f17f5.jpg',
  engineMonolith: '/assets/aistudio/engine_prama_abstract_1797868361060_3f0fde8b.jpg',
  bentoFins: '/assets/aistudio/bento_speed_visual_1797868361072_9ec2c857.jpg',
  platformMap: '/assets/aistudio/platform_network_map_1797868359366_d30d632c.jpg',
  caseStudyStudio: '/assets/aistudio/case_study_datacenter_1797868362479_2eb4315c.jpg',
} as const;

export const CLIENT_NAMES = [
  'Kavach Scan',
  'Sentinel',
  'Trace',
  'Blackbox',
  'Second Life ID',
  'Relic',
  'Restovra',
  'Pramanix AI',
  'AI Security',
  'Digital Trust',
  'Cyber Resilience',
  'Privacy Tech',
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
    subtitle: 'Focused software engineering across security, trust, and developer tools.',
    description:
      'From the evolving Pramanix AI engineering workspace to privacy-first peer-to-peer tooling in Relic, every project addresses a specific technical problem.',
    reticleColor: '#10E5A5',
    glowColor: 'rgba(16, 229, 165, 0.22)',
    tag: 'Pramanix AI',
  },
  {
    id: 'secure',
    word: 'SECURE',
    hollowText: 'EXPOSURE',
    subtitle: 'Consent-first website security checks with practical remediation.',
    description:
      'Kavach Scan is our first planned public release—evaluating headers, TLS, DNS hygiene, and email authentication signals for controlled MVP evaluation.',
    reticleColor: '#F5B762',
    glowColor: 'rgba(245, 183, 98, 0.20)',
    tag: 'Kavach Scan',
  },
  {
    id: 'verify',
    word: 'VERIFY',
    hollowText: 'EVIDENCE',
    subtitle: 'Evidence-linked timelines, backup checks, and provenance signals.',
    description:
      'Restovra focuses on backup restore assurance while Trace and Blackbox explore transparent content integrity signals and chronological incident review.',
    reticleColor: '#22D3EE',
    glowColor: 'rgba(34, 211, 238, 0.20)',
    tag: 'Restovra · Trace · Blackbox',
  },
  {
    id: 'trust',
    word: 'TRUST',
    hollowText: 'RECORDS',
    subtitle: 'Practical digital identity and local-first artifact ownership.',
    description:
      'Second Life ID structures repair histories for refurbished devices, while Relic explores direct device-to-device transfer for encrypted personal artifacts.',
    reticleColor: '#A78BFA',
    glowColor: 'rgba(167, 139, 250, 0.22)',
    tag: 'Second Life ID · Relic',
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
      'Purpose-built software projects scoped around real technical constraints, honest maturity, and clear utility.',
    glowClass: 'bg-cyan-glow/22',
    accentHex: '#10E5A5',
    cardBorder: 'border-cyan-glow/30',
    features: [
      {
        title: 'Engineering Workspace',
        detail: 'Pramanix AI helps students plan, build, debug, and present technical projects clearly.',
      },
      {
        title: 'Device & Artifact Trust',
        detail: 'Second Life ID structures refurbished device passports; Relic focuses on local-first transfers.',
      },
      {
        title: 'Scoped Architecture',
        detail: 'Each project states what it does—and explicitly documents what it does not claim to replace.',
      },
    ],
    highlights: ['Pramanix AI', 'Second Life ID', 'Relic'],
    deepNote:
      'Every project in the Pramanix Labs portfolio is documented with its current development stage rather than overclaiming production readiness.',
  },
  {
    id: 'secure',
    tabLabel: '+ SECURE',
    title: 'SECURE',
    headline:
      'Kavach Scan focuses on consent-first website posture evaluation, while Sentinel explores runtime guardrails for AI agents.',
    glowClass: 'bg-violet-shader/22',
    accentHex: '#A78BFA',
    cardBorder: 'border-violet-shader/35',
    features: [
      {
        title: 'Passive Posture Signals',
        detail: 'Checks selected HTTP security headers, TLS setup, DNS records, and email authentication.',
      },
      {
        title: 'Agent Policy Control',
        detail: 'Sentinel evaluates proposed AI agent actions against identity, task context, and policies.',
      },
      {
        title: 'Investigation Context',
        detail: 'Blackbox organizes selected security telemetry into chronological, evidence-linked timelines.',
      },
    ],
    highlights: ['Kavach Scan', 'Sentinel', 'Blackbox'],
    deepNote:
      'Kavach Scan is preparing for controlled MVP evaluation as our first planned public release—focused on clear guidance, not pentest certification.',
  },
  {
    id: 'ship',
    tabLabel: '+ SHIP',
    title: 'SHIP',
    headline:
      'Turn evidence-based validation—from backup restore checks to provenance signals—into dependable engineering practice.',
    glowClass: 'bg-emerald-pillar/22',
    accentHex: '#22D3EE',
    cardBorder: 'border-emerald-pillar/35',
    features: [
      {
        title: 'Recovery Verification',
        detail: 'Restovra verifies whether authorized database backups restore and validate inside a defined scope.',
      },
      {
        title: 'Transparent Provenance',
        detail: 'Trace examines authenticity signals and tamper evidence while communicating confidence limits.',
      },
      {
        title: 'Incremental Rollouts',
        detail: 'Projects move through clear stages: Upcoming, In Development, Live Soon, and Public Repository.',
      },
    ],
    highlights: ['Restovra', 'Trace', 'Honest Maturity'],
    deepNote:
      'We separate implemented functionality from roadmap concepts and visual prototypes so technical evaluators always know where each project stands.',
  },
];

export type ProjectStatus = 'LIVE SOON' | 'IN DEVELOPMENT' | 'UPCOMING' | 'PUBLIC REPOSITORY';
export type ProjectStageGroup = 'development' | 'upcoming' | 'public';

export interface ProductCardItem {
  id: string;
  index: string;
  name: string;
  category: string;
  status: ProjectStatus;
  stageGroup: ProjectStageGroup;
  featured?: boolean;
  featuredNote?: string;
  shortDescription: string;
  overview: string;
  cadence: string;
  capabilities: string[];
  tags: string[];
  scopeNote: string;
  stack: string[];
  repoUrl?: string;
  icon: 'sentinel' | 'trace' | 'blackbox' | 'kavach' | 'id' | 'relic' | 'restovra' | 'ai';
}

export const PRAMANIX_PRODUCTS: ProductCardItem[] = [
  {
    id: 'kavach-scan',
    index: '01',
    name: 'Kavach Scan',
    category: 'Website Security',
    status: 'LIVE SOON',
    stageGroup: 'development',
    featured: true,
    featuredNote: 'First planned public release · Controlled MVP evaluation',
    shortDescription: 'Understand your website security. Fix what matters.',
    overview:
      'Kavach Scan is a consent-first website security assessment tool evaluating selected security headers, TLS configuration, DNS hygiene, and email authentication signals with practical remediation guidance. It is the first planned public release from Pramanix Labs, preparing for controlled MVP evaluation.',
    cadence: 'First planned public release',
    capabilities: [
      'Selected HTTP security header evaluation with remediation notes',
      'TLS configuration and certificate validity checks',
      'DNS hygiene and email authentication signal review (SPF, DMARC)',
    ],
    tags: ['Website Security', 'Security Assessment', 'DNS Security', 'Small Business Security'],
    scopeNote:
      'Preparing for controlled MVP evaluation — not yet generally available to customers. Kavach Scan is a consent-first passive assessment tool, not a penetration-testing platform or security certification service.',
    stack: ['Security Headers', 'TLS Inspection', 'DNS & Mail Signals'],
    icon: 'kavach',
  },
  {
    id: 'pramanix-ai',
    index: '02',
    name: 'Pramanix AI',
    category: 'AI Engineering',
    status: 'PUBLIC REPOSITORY',
    stageGroup: 'public',
    shortDescription: 'An intelligent engineering workspace for building better technical projects.',
    overview:
      'Pramanix AI is an AI-powered engineering workspace helping students understand, plan, build, debug, and present technical projects. It brings together engineering guidance, codebase intelligence, project architecture assistance, and structured academic support in an evolving public project.',
    cadence: 'Evolving public project',
    capabilities: [
      'Guided engineering planning, debugging, and project explanation',
      'Codebase intelligence and architecture structure assistance',
      'Structured academic support for technical project presentation',
    ],
    tags: [
      'Artificial Intelligence',
      'Developer Tools',
      'Engineering Education',
      'Project Development',
    ],
    scopeNote:
      'Pramanix AI is an evolving public engineering project — not a cybersecurity product and not an unreleased upcoming concept. A direct repository link is omitted here until configured for public deployment.',
    stack: ['Engineering Guidance', 'Codebase Intelligence', 'Architecture Support'],
    icon: 'ai',
  },
  {
    id: 'second-life-id',
    index: '03',
    name: 'Second Life ID',
    category: 'Digital Device Identity',
    status: 'IN DEVELOPMENT',
    stageGroup: 'development',
    shortDescription: 'Give every refurbished device a trusted history.',
    overview:
      'Second Life ID is a digital device passport platform for refurbished smartphones and Bluetooth audio accessories. It organizes device registration, technician inspections, repair records, supporting evidence, and QR-accessible passports into one structured lifecycle record.',
    cadence: 'Active development',
    capabilities: [
      'Device registration and QR-accessible digital passports',
      'Technician inspection checklists and repair history records',
      'Supporting evidence attachment across resale and service workflows',
    ],
    tags: ['Digital Identity', 'Device Provenance', 'Refurbished Technology', 'Digital Trust'],
    scopeNote:
      'In development. Second Life ID structures recorded inspections and repair history — it does not certify hardware authenticity or guarantee physical device condition.',
    stack: ['Device Passports', 'QR Lookup', 'Inspection Records'],
    icon: 'id',
  },
  {
    id: 'relic',
    index: '04',
    name: 'Relic',
    category: 'Privacy Technology',
    status: 'IN DEVELOPMENT',
    stageGroup: 'development',
    shortDescription: 'One artifact. One owner. One direct transfer.',
    overview:
      'Relic is a privacy-focused mobile experience for creating and transferring a single digital artifact directly between devices. It emphasizes local-first storage, encrypted personal content, and direct peer-to-peer sharing without relying on centralized cloud drives.',
    cadence: 'Active development',
    capabilities: [
      'Local-first storage for a single encrypted personal artifact',
      'Direct peer-to-peer transfer workflow between devices',
      'Minimalist ownership model centered on direct handover',
    ],
    tags: ['Privacy Technology', 'Peer-to-Peer', 'Encrypted Storage', 'Mobile Technology'],
    scopeNote:
      'In development. Documentation distinguishes implemented Android functionality from visual prototypes; universal cross-platform support is not claimed.',
    stack: ['Local-First Storage', 'Encrypted Content', 'Peer-to-Peer Transfer'],
    icon: 'relic',
  },
  {
    id: 'restovra',
    index: '05',
    name: 'Restovra',
    category: 'Cyber Resilience',
    status: 'IN DEVELOPMENT',
    stageGroup: 'development',
    shortDescription: 'Recoverability, backed by evidence.',
    overview:
      'Restovra is a self-hosted cyber recovery assurance workbench helping IT teams verify whether authorized database backups can be restored and validated within a defined scope. It replaces assumed recoverability with repeatable restore verification evidence.',
    cadence: 'Active development',
    capabilities: [
      'Self-hosted restore verification workflows for authorized backups',
      'Post-restore validation checks within a defined environment scope',
      'Structured recovery evidence logs for internal review',
    ],
    tags: [
      'Cyber Resilience',
      'Backup Verification',
      'Recovery Assurance',
      'Infrastructure Security',
    ],
    scopeNote:
      'In development. Restovra verifies authorized backup restorability within a defined scope — it does not claim automatic production recovery, malware detection, or complete disaster recovery coverage.',
    stack: ['Self-Hosted Workbench', 'Restore Validation', 'Evidence Logs'],
    icon: 'restovra',
  },
  {
    id: 'sentinel',
    index: '06',
    name: 'Sentinel',
    category: 'AI Agent Security',
    status: 'UPCOMING',
    stageGroup: 'upcoming',
    shortDescription: 'Runtime security and policy control for AI agents.',
    overview:
      'Sentinel is a runtime control and audit layer for AI agents that interact with tools, APIs, files, databases, and enterprise applications. It evaluates proposed actions against identity, task context, and security policies, helping organizations allow, deny, constrain, or escalate agent actions.',
    cadence: 'Upcoming project',
    capabilities: [
      'Pre-execution policy evaluation for tool, API, and database actions',
      'Identity- and task-context-aware allow, deny, constrain, or escalate controls',
      'Audit layer recording proposed and enforced agent actions',
    ],
    tags: ['AI Security', 'Agent Security', 'Runtime Governance', 'Access Control'],
    scopeNote:
      'Upcoming concept currently in planning. No public deployment, third-party integration claims, or benchmark guarantees are announced at this stage.',
    stack: ['Policy Evaluation', 'Action Governance', 'Audit Trail'],
    icon: 'sentinel',
  },
  {
    id: 'trace',
    index: '07',
    name: 'Trace',
    category: 'Digital Provenance',
    status: 'UPCOMING',
    stageGroup: 'upcoming',
    shortDescription: 'Evidence-based digital provenance and content integrity.',
    overview:
      'Trace is a digital provenance and content integrity platform designed to help organizations assess the origin, authenticity signals, and integrity of digital content and documents. It focuses on evidence, source identity, and tamper detection while communicating confidence limits transparently.',
    cadence: 'Upcoming project',
    capabilities: [
      'Origin and source-identity signal review for digital content and documents',
      'Integrity and tamper-detection checks anchored in observable evidence',
      'Transparent reporting that highlights confidence limits alongside findings',
    ],
    tags: ['Digital Provenance', 'Content Integrity', 'Digital Trust', 'Document Security'],
    scopeNote:
      'Upcoming project. Trace focuses on observable evidence and transparent confidence limits — it is not a universal deepfake detector and does not claim certainty of truth.',
    stack: ['Source Signals', 'Tamper Detection', 'Confidence Limits'],
    icon: 'trace',
  },
  {
    id: 'blackbox',
    index: '08',
    name: 'Blackbox',
    category: 'Security Investigation',
    status: 'UPCOMING',
    stageGroup: 'upcoming',
    shortDescription: 'Evidence-linked security telemetry and incident investigation.',
    overview:
      'Blackbox organizes selected security events into chronological, evidence-linked timelines. It is designed to help reviewers follow sequences of related technical events clearly during incident analysis and post-event investigation.',
    cadence: 'Upcoming project',
    capabilities: [
      'Chronological timeline assembly from selected security events',
      'Evidence-linked event references for structured incident review',
      'Focused investigation views designed to reduce fragmented log review',
    ],
    tags: [
      'Cybersecurity',
      'Security Telemetry',
      'Incident Investigation',
      'Threat Analysis',
    ],
    scopeNote:
      'Upcoming project. Blackbox is designed to assist structured timeline review — it does not claim to replace EDR, SIEM, or professional forensic tools.',
    stack: ['Event Correlation', 'Evidence Timelines', 'Review Workflow'],
    icon: 'blackbox',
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
    company: 'Kavach Scan',
    sector: 'Website Security · Live Soon',
    headline:
      'Consent-first baseline evaluation across headers, TLS, DNS hygiene, and mail authentication signals.',
    metrics: [
      { value: 'MVP', label: 'Preparing for controlled public evaluation' },
      { value: '7+', label: 'Core HTTP security header checks reviewed' },
    ],
    quote:
      'Small teams need clear remediation steps for the web configuration issues they can actually fix today—without enterprise scanner jargon.',
    author: 'Product Brief',
    role: 'First Planned Public Release · Pramanix Labs',
    challenge:
      'Many smaller engineering and business teams skip baseline web hygiene checks because traditional tools are expensive, noisy, or framed around complex pentest engagements.',
    solution:
      'Kavach Scan evaluates selected public posture signals—security headers, TLS setup, DNS hygiene, and SPF/DMARC records—with plain-language remediation guidance.',
    outcome:
      'Structured as a consent-first assessment workflow preparing for controlled MVP evaluation, clearly distinct from penetration testing or certification.',
    duration: 'Status: Live Soon',
  },
  {
    id: 'restovra-case',
    company: 'Restovra',
    sector: 'Cyber Resilience · In Development',
    headline:
      'Verifying authorized database backup restorability inside a defined self-hosted scope.',
    metrics: [
      { value: 'Scoped', label: 'Authorized restore checks with evidence logs' },
      { value: 'Self', label: 'Self-hosted recovery assurance workbench' },
    ],
    quote:
      'A backup schedule only proves a job ran; recovery assurance asks whether the backup can actually be restored and validated.',
    author: 'Product Brief',
    role: 'Active Development · Pramanix Labs',
    challenge:
      'IT teams frequently rely on backup completion alerts without routine evidence confirming that database dumps restore cleanly into a valid state.',
    solution:
      'Restovra provides a self-hosted workbench to restore authorized backups into a defined verification scope and record validation results.',
    outcome:
      'Focused strictly on restore evidence within a defined scope—without claiming automatic production recovery, malware detection, or full DR coverage.',
    duration: 'Status: In Development',
  },
  {
    id: 'second-life-case',
    company: 'Second Life ID + Relic',
    sector: 'Digital Trust & Privacy · In Development',
    headline:
      'Practical record history for refurbished devices and direct peer-to-peer artifact transfer.',
    metrics: [
      { value: 'QR', label: 'Accessible device passports in Second Life ID' },
      { value: 'P2P', label: 'Direct encrypted transfer focus in Relic' },
    ],
    quote:
      'Trustworthy hardware history and personal digital ownership should stay lightweight, inspectable, and grounded in what the software truly verifies.',
    author: 'Product Brief',
    role: 'Active Development · Pramanix Labs',
    challenge:
      'Refurbished device resale lacks consistent repair documentation, while personal file handovers often default to permanent cloud links.',
    solution:
      'Second Life ID logs technician inspections and repair evidence behind QR-accessible passports; Relic focuses on local-first, single-artifact peer-to-peer transfer.',
    outcome:
      'Clear product boundaries: Second Life ID records history without certifying hardware authenticity, and Relic distinguishes Android builds from prototypes.',
    duration: 'Status: In Development',
  },
];

export interface DashboardRow {
  target: string;
  state: string;
  metric: string;
  severity: 'Critical' | 'High' | 'Active' | 'Clean' | 'Sealed';
  color: string;
  detailLabel: string;
  evidence: string;
}

export interface DashboardProductTab {
  id: 'kavach' | 'ai' | 'restovra' | 'id' | 'sentinel' | 'relic';
  label: string;
  endpoint: string;
  regionLabel: string;
  kpiLabel: string;
  kpiValue: string;
  secondaryLabel: string;
  secondaryValue: string;
  filters: string[];
  rows: DashboardRow[];
}

export const DASHBOARD_TABS: Record<DashboardProductTab['id'], DashboardProductTab> = {
  kavach: {
    id: 'kavach',
    label: 'Kavach Scan',
    endpoint: 'illustrative-preview / passive-checks',
    regionLabel: 'Status: Live Soon (MVP Prep)',
    kpiLabel: 'Check groups',
    kpiValue: '4',
    secondaryLabel: 'Mode',
    secondaryValue: 'Passive',
    filters: ['All', 'High', 'Active', 'Clean'],
    rows: [
      {
        target: 'strict-transport-security',
        state: 'Header check',
        metric: 'Clean',
        severity: 'Clean',
        color: 'text-emerald-pillar',
        detailLabel: 'Illustrative TLS transport note',
        evidence: 'Verifies presence and max-age directives for HTTPS enforcement without sending intrusive payloads.',
      },
      {
        target: 'content-security-policy',
        state: 'Header review',
        metric: 'High',
        severity: 'High',
        color: 'text-amber-reticle',
        detailLabel: 'Remediation guidance example',
        evidence: 'Highlights missing or permissive CSP rules with practical starting policy recommendations.',
      },
      {
        target: 'dmarc._dns_policy',
        state: 'Email auth signal',
        metric: 'Active',
        severity: 'Active',
        color: 'text-cyan-glow',
        detailLabel: 'DNS hygiene check',
        evidence: 'Checks SPF and DMARC record visibility to help small teams spot spoofing hygiene gaps.',
      },
      {
        target: 'tls-certificate-expiry',
        state: 'Transport check',
        metric: 'Clean',
        severity: 'Clean',
        color: 'text-cyan-glow',
        detailLabel: 'Certificate status',
        evidence: 'Surfaces protocol version, trust validity, and remaining days before certificate expiration.',
      },
    ],
  },
  ai: {
    id: 'ai',
    label: 'Pramanix AI',
    endpoint: 'illustrative-preview / workspace',
    regionLabel: 'Status: Public Repository',
    kpiLabel: 'Focus areas',
    kpiValue: '4',
    secondaryLabel: 'Stage',
    secondaryValue: 'Public',
    filters: ['All', 'Active', 'Clean'],
    rows: [
      {
        target: 'project-architecture-plan',
        state: 'Guided planning',
        metric: 'Active',
        severity: 'Active',
        color: 'text-cyan-glow',
        detailLabel: 'Student workspace capability',
        evidence: 'Helps break technical project goals into understandable architecture modules and build steps.',
      },
      {
        target: 'codebase-context-review',
        state: 'Code intelligence',
        metric: 'Active',
        severity: 'Active',
        color: 'text-emerald-pillar',
        detailLabel: 'Engineering understanding',
        evidence: 'Supports reading, explaining, and reasoning over project files during development.',
      },
      {
        target: 'debugging-walkthrough',
        state: 'Issue triage',
        metric: 'Clean',
        severity: 'Clean',
        color: 'text-cyan-glow',
        detailLabel: 'Structured guidance',
        evidence: 'Frames debugging hypotheses step by step so builders learn root causes rather than guessing.',
      },
      {
        target: 'presentation-outline',
        state: 'Academic support',
        metric: 'Active',
        severity: 'Active',
        color: 'text-indigo-shader',
        detailLabel: 'Project communication',
        evidence: 'Organizes design trade-offs and technical documentation for clear project demonstrations.',
      },
    ],
  },
  restovra: {
    id: 'restovra',
    label: 'Restovra',
    endpoint: 'illustrative-preview / recovery-check',
    regionLabel: 'Status: In Development',
    kpiLabel: 'Deployment',
    kpiValue: 'Self-Host',
    secondaryLabel: 'Scope',
    secondaryValue: 'Defined',
    filters: ['All', 'Active', 'High', 'Clean'],
    rows: [
      {
        target: 'backup-artifact-verify',
        state: 'Authorized input',
        metric: 'Active',
        severity: 'Active',
        color: 'text-cyan-glow',
        detailLabel: 'Defined-scope intake',
        evidence: 'Accepts authorized database backup artifacts selected by IT teams for restore testing.',
      },
      {
        target: 'isolated-restore-run',
        state: 'Restore check',
        metric: 'Clean',
        severity: 'Clean',
        color: 'text-emerald-pillar',
        detailLabel: 'Assurance workflow',
        evidence: 'Tests whether the backup restores cleanly inside the configured verification environment.',
      },
      {
        target: 'schema-integrity-check',
        state: 'Validation note',
        metric: 'High',
        severity: 'High',
        color: 'text-amber-reticle',
        detailLabel: 'Post-restore review',
        evidence: 'Surfaces scoped validation results so teams can distinguish verified restores from unverified dumps.',
      },
      {
        target: 'evidence-summary-log',
        state: 'Recorded output',
        metric: 'Sealed',
        severity: 'Sealed',
        color: 'text-indigo-shader',
        detailLabel: 'Scope boundary',
        evidence: 'Produces structured restore-readiness evidence without claiming automatic production recovery or malware detection.',
      },
    ],
  },
  id: {
    id: 'id',
    label: 'Second Life ID',
    endpoint: 'illustrative-preview / device-passport',
    regionLabel: 'Status: In Development',
    kpiLabel: 'Focus',
    kpiValue: 'Refurb',
    secondaryLabel: 'Access',
    secondaryValue: 'QR',
    filters: ['All', 'Sealed', 'Active', 'Clean'],
    rows: [
      {
        target: 'device-registration',
        state: 'Lifecycle record',
        metric: 'Active',
        severity: 'Active',
        color: 'text-cyan-glow',
        detailLabel: 'Structured onboarding',
        evidence: 'Records refurbished smartphones and Bluetooth audio accessories into a unified passport history.',
      },
      {
        target: 'technician-inspection',
        state: 'Checklogged',
        metric: 'Clean',
        severity: 'Clean',
        color: 'text-emerald-pillar',
        detailLabel: 'Inspection record',
        evidence: 'Attaches technician notes and repair records to the device timeline for transparent review.',
      },
      {
        target: 'qr-passport-view',
        state: 'Accessible view',
        metric: 'Sealed',
        severity: 'Sealed',
        color: 'text-indigo-shader',
        detailLabel: 'Buyer-facing lookup',
        evidence: 'Surfaces recorded service history and supporting evidence via a scannable QR passport.',
      },
      {
        target: 'authenticity-boundary',
        state: 'Scope disclosure',
        metric: 'Active',
        severity: 'Active',
        color: 'text-amber-reticle',
        detailLabel: 'Honest scope limit',
        evidence: 'Does not certify hardware authenticity or guarantee physical device condition.',
      },
    ],
  },
  sentinel: {
    id: 'sentinel',
    label: 'Sentinel',
    endpoint: 'illustrative-preview / policy-layer',
    regionLabel: 'Status: Upcoming',
    kpiLabel: 'Decisions',
    kpiValue: '4',
    secondaryLabel: 'Stage',
    secondaryValue: 'Upcoming',
    filters: ['All', 'Active', 'High', 'Clean'],
    rows: [
      {
        target: 'tool.api_write_request',
        state: 'Policy check',
        metric: 'High',
        severity: 'High',
        color: 'text-amber-reticle',
        detailLabel: 'Runtime governance concept',
        evidence: 'Evaluates proposed API actions against identity, task context, and configured policy boundaries.',
      },
      {
        target: 'db.readonly_lookup',
        state: 'Allowed action',
        metric: 'Clean',
        severity: 'Clean',
        color: 'text-emerald-pillar',
        detailLabel: 'Scoped allow decision',
        evidence: 'Permits read-only actions that match the active task context and least-privilege rules.',
      },
      {
        target: 'fs.sensitive_export',
        state: 'Escalation gate',
        metric: 'Active',
        severity: 'Active',
        color: 'text-cyan-glow',
        detailLabel: 'Human-in-the-loop option',
        evidence: 'Routes higher-risk proposed actions to constraint or escalation review before execution.',
      },
      {
        target: 'audit.action_decision',
        state: 'Planned log',
        metric: 'Sealed',
        severity: 'Sealed',
        color: 'text-indigo-shader',
        detailLabel: 'Auditability design',
        evidence: 'Captures proposed actions alongside the allow, deny, constrain, or escalate outcome.',
      },
    ],
  },
  relic: {
    id: 'relic',
    label: 'Relic',
    endpoint: 'illustrative-preview / p2p-transfer',
    regionLabel: 'Status: In Development',
    kpiLabel: 'Storage',
    kpiValue: 'Local',
    secondaryLabel: 'Model',
    secondaryValue: '1-to-1',
    filters: ['All', 'Sealed', 'Active', 'Clean'],
    rows: [
      {
        target: 'artifact-create-local',
        state: 'Local-first',
        metric: 'Clean',
        severity: 'Clean',
        color: 'text-emerald-pillar',
        detailLabel: 'Personal artifact model',
        evidence: 'Designed around a single encrypted digital artifact held directly by its owner.',
      },
      {
        target: 'encrypted-content-store',
        state: 'Protected store',
        metric: 'Sealed',
        severity: 'Sealed',
        color: 'text-cyan-glow',
        detailLabel: 'Privacy emphasis',
        evidence: 'Focuses on encrypted local storage rather than permanent cloud-hosted copies.',
      },
      {
        target: 'direct-device-transfer',
        state: 'Peer-to-peer',
        metric: 'Active',
        severity: 'Active',
        color: 'text-indigo-shader',
        detailLabel: 'Transfer concept',
        evidence: 'Direct device-to-device handover aligned with one artifact, one owner, one transfer.',
      },
      {
        target: 'platform-scope-note',
        state: 'Status note',
        metric: 'Active',
        severity: 'Active',
        color: 'text-amber-reticle',
        detailLabel: 'Implementation clarity',
        evidence: 'Distinguishes implemented Android functionality from visual prototypes; no universal platform claim.',
      },
    ],
  },
};

export const FOOTER_CODE_BLOCKS = {
  left: `class PramanixLabs:
    upcoming = [
        "Sentinel",
        "Trace",
        "Blackbox",
    ]

    in_dev = [
        "Kavach Scan",  # Live soon
        "Second Life ID",
        "Relic",
        "Restovra",
    ]`,
  right: `portfolio = {
    "public": "Pramanix AI",
    "live_soon": "Kavach Scan",
    "in_development": [
        "Second Life ID",
        "Relic",
        "Restovra",
    ],
    "upcoming": [
        "Sentinel", "Trace", "Blackbox"
    ],
}`,
};

export const LEGAL_DOCS: Record<
  'terms' | 'privacy' | 'security',
  { title: string; updated: string; paragraphs: string[] }
> = {
  terms: {
    title: 'Terms of Service',
    updated: 'Effective December 2026',
    paragraphs: [
      'Authorized Testing Only: Users must hold ownership or explicit written authorization for any domain submitted to Kavach Scan or any passive check preview.',
      'Evaluation Scope: Development statuses across the Pramanix Labs portfolio distinguish upcoming concepts, active development, controlled MVP evaluation (Kavach Scan), and evolving public projects (Pramanix AI).',
      'No Unstated Guarantees: Individual tools explicitly document their scope limits—for example, Kavach Scan is not a penetration-testing certification service and Restovra does not claim automatic production recovery.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective December 2026',
    paragraphs: [
      'Data Minimization: Pramanix Labs processes only the contact details and technical metadata submitted through inquiry forms, newsletter signups, and passive domain check requests.',
      'Zero Data Resale: Submitted inquiry details, email addresses, and domain check summaries are never sold or shared with third-party advertisers.',
      'Project-Specific Privacy: Products such as Relic are designed around local-first storage and direct peer-to-peer transfer concepts to minimize centralized personal data.',
    ],
  },
  security: {
    title: 'Security Policy & Responsible Disclosure',
    updated: 'Effective December 2026',
    paragraphs: [
      'Passive & Consent-First Design: The live domain check tool on this site performs passive public DNS, TLS, and HTTP security header inspection only, without intrusive payloads or internal network access.',
      'Honest Assurance Claims: Pramanix Labs communicates product maturity transparently and avoids unverified certification claims across early-stage projects.',
      'Responsible Disclosure: If you identify a security issue affecting pramanixlabs.com, email security@pramanixlabs.com for triage.',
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
    tagline: 'Focused evaluation access for Kavach Scan MVP and small-team web hygiene.',
    monthlyBaseUsd: 1200,
    ctaLabel: 'Discuss Starter',
    features: [
      'Controlled MVP evaluation interest for Kavach Scan',
      'HTTP security header, TLS & DNS hygiene reviews',
      'Email authentication signal checks (SPF & DMARC)',
      'Practical, prioritized remediation guidance',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    presetValue: 'Growth Plan',
    tagline: 'Scoped pilot discussions across active Pramanix Labs development projects.',
    monthlyBaseUsd: 2500,
    featured: true,
    ctaLabel: 'Discuss Growth',
    features: [
      'Early feedback access for Kavach Scan MVP evaluation',
      'Scoped architecture walkthroughs for Restovra',
      'Device passport workflow reviews for Second Life ID',
      'Direct technical feedback channel with the team',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    presetValue: 'Enterprise Plan',
    tagline: 'Research collaborations and early discussions for upcoming portfolio projects.',
    monthlyBaseUsd: 0,
    customLabel: 'Custom',
    ctaLabel: 'Contact Team',
    features: [
      'Early scoping discussions for Sentinel (AI Agent Security)',
      'Provenance signal research reviews for Trace',
      'Investigation timeline feedback for Blackbox',
      'Self-hosted recovery assurance scoping for Restovra',
    ],
  },
];

export const INFRA_HIGHLIGHTS = [
  { label: 'Public project', value: 'Pramanix AI', detail: 'Evolving AI engineering workspace' },
  { label: 'First public release', value: 'Kavach Scan', detail: 'Live Soon · MVP evaluation' },
  { label: 'Active development', value: '3 projects', detail: 'Second Life ID, Relic, Restovra' },
  { label: 'Upcoming roadmap', value: '3 projects', detail: 'Sentinel, Trace, Blackbox' },
] as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-kavach',
    question: 'Is Kavach Scan live for general customers right now?',
    answer:
      'Not yet. Kavach Scan is labeled Live Soon and is our first planned public release, currently preparing for controlled MVP evaluation. You can try the passive header, TLS, and DNS check preview on this page or register interest.',
  },
  {
    id: 'faq-suite',
    question: 'What are the 8 projects in the Pramanix Labs portfolio?',
    answer:
      'Upcoming: Sentinel, Trace, and Blackbox. In development / Live Soon: Kavach Scan (Live Soon), Second Life ID, Relic, and Restovra. Public project: Pramanix AI.',
  },
  {
    id: 'faq-restovra',
    question: 'What does Restovra focus on?',
    answer:
      'Restovra is a self-hosted cyber recovery assurance workbench helping IT teams verify whether authorized database backups can be restored and validated within a defined scope. It does not claim automatic production recovery or malware detection.',
  },
  {
    id: 'faq-limits',
    question: 'Do Trace, Blackbox, or Second Life ID claim absolute guarantees?',
    answer:
      'No. Trace communicates evidence and confidence limits rather than claiming universal deepfake detection; Blackbox supports timeline review without claiming to replace EDR or SIEM tools; Second Life ID records device history without certifying hardware authenticity.',
  },
  {
    id: 'faq-pramanix-ai',
    question: 'Is Pramanix AI a cybersecurity product?',
    answer:
      'No. Pramanix AI is an evolving public engineering workspace designed to help students understand, plan, build, debug, and present technical projects through engineering guidance, codebase intelligence, and architecture assistance.',
  },
];
