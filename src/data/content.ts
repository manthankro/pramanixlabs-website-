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
  'ISO 27001',
  'SOC 2 Type II',
  'DORA Ready',
  'NIS2 Aligned',
  'EU DPP',
  'OpenAPI 3.1',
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
    reticleColor: '#10E5A5',
    glowColor: 'rgba(16, 229, 165, 0.22)',
    tag: 'Pramanix AI Core',
  },
  {
    id: 'secure',
    word: 'SECURE',
    hollowText: 'EVERYTHING',
    subtitle: 'Continuous offensive validation backed by reproducible exploit proof.',
    description:
      'KavachScan maps your evolving attack surface, chains multi-step vulnerabilities, and removes false-positive noise so teams ship with verified confidence.',
    reticleColor: '#F5B762',
    glowColor: 'rgba(245, 183, 98, 0.20)',
    tag: 'KavachScan Engine',
  },
  {
    id: 'ship',
    word: 'SHIP',
    hollowText: 'FASTER',
    subtitle: 'Event-driven releases without waiting weeks for manual sign-off.',
    description:
      'Embed continuous checks directly into CI/CD pipelines across Restovra, Pramanix Shelf, and enterprise APIs with automated regression verification.',
    reticleColor: '#22D3EE',
    glowColor: 'rgba(34, 211, 238, 0.20)',
    tag: 'Zero-Friction Pipelines',
  },
  {
    id: 'scale',
    word: 'SCALE',
    hollowText: 'GLOBALLY',
    subtitle: 'Cryptographic trust and verifiable records across borders.',
    description:
      'SECOND-LIFE-ID and RELIC deliver tamper-evident product lifecycles, verifiable digital provenance, and automated compliance reporting worldwide.',
    reticleColor: '#A78BFA',
    glowColor: 'rgba(167, 139, 250, 0.22)',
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
    accentHex: '#10E5A5',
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
    accentHex: '#A78BFA',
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
    accentHex: '#22D3EE',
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
    company: 'KavachScan Reference',
    sector: 'B2B SaaS API Estate',
    headline:
      'Validated 14 reachable authorization gaps pre-release across 4,800+ monitored web and API endpoints.',
    metrics: [
      { value: '4.2×', label: 'Faster mean-time-to-triage vs. static PDF reports' },
      { value: '98.8%', label: 'Reproducible proof signal rate across staging sweeps' },
    ],
    quote:
      'Attaching a sanitized HTTP reproduction trace to every finding removed back-and-forth between security reviewers and backend squads.',
    author: 'Reference Benchmark',
    role: 'Security Engineering Profile · 18 Microservices',
    challenge:
      'Weekly microservice deployments outpaced annual third-party assessments, leaving newly added GraphQL resolvers and OAuth callback flows untested between audits.',
    solution:
      'Integrated KavachScan into staging CI pipelines and perimeter DNS discovery with strict rate limits (12 req/s) and non-destructive sandbox assertions.',
    outcome:
      'Caught 14 confirmed broken-object-level authorization and misconfiguration paths before production rollout while maintaining continuous DORA control logs.',
    duration: '12-month operating profile',
  },
  {
    id: 'restovra-case',
    company: 'Restovra + Shelf',
    sector: 'Multi-Venue Hospitality',
    headline:
      'Shortened peak-hour ticket turnaround by 38% and lowered weekly prep variance across 18 kitchen stations.',
    metrics: [
      { value: '38%', label: 'Shorter peak dinner-service ticket turnaround' },
      { value: '99.7%', label: 'Real-time order sync uptime across KDS displays' },
    ],
    quote:
      'Linking QR table orders directly to live ingredient depletion prevented weekend stockouts without adding manual end-of-shift counts.',
    author: 'Reference Benchmark',
    role: 'Hospitality Ops Profile · 18 Active Venues',
    challenge:
      'Disconnected POS tablets, paper kitchen chits, and spreadsheet inventory counts created order delays and high spoilage on high-volume weekends.',
    solution:
      'Deployed Restovra station routing alongside Pramanix Shelf batch expiry rules and automated supplier reorder thresholds via webhooks.',
    outcome:
      'Recovered roughly 12 staff hours per location each week with real-time margin visibility from supplier delivery to plated ticket.',
    duration: '9-month operating profile',
  },
  {
    id: 'second-life-case',
    company: 'SECOND-LIFE-ID + RELIC',
    sector: 'Hardware Provenance',
    headline:
      'Anchored 120K+ signed digital product passports with Merkle-verified ownership and repair histories.',
    metrics: [
      { value: '120K+', label: 'Signed QR / NFC passports anchored in RELIC' },
      { value: '1.4s', label: 'Median public authenticity verification latency' },
    ],
    quote:
      'One mobile scan verifies serial provenance, warranty window, and authorized service logs without exposing private customer PII.',
    author: 'Reference Benchmark',
    role: 'Circular Product Profile · EU DPP Schema',
    challenge:
      'Lost paper warranties and counterfeit resale listings slowed RMA triage and prevented compliance with emerging EU Digital Product Passport rules.',
    solution:
      'Minted SECOND-LIFE-ID attestations at factory QA and sealed every repair or ownership transfer event inside RELIC timestamped Merkle trees.',
    outcome:
      'Cut warranty claim verification from days to seconds while providing auditors with independently verifiable cryptographic export bundles.',
    duration: '14-month operating profile',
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
  id: 'kavach' | 'ai' | 'restovra' | 'id' | 'shelf' | 'relic';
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
    label: 'KavachScan',
    endpoint: 'kavach.pramanixlabs.com/v2/runs',
    regionLabel: 'Sandbox: EU-WEST · 12 req/s',
    kpiLabel: 'Assets mapped',
    kpiValue: '4,820',
    secondaryLabel: 'Signal accuracy',
    secondaryValue: '98.8%',
    filters: ['All', 'Critical', 'High', 'Clean'],
    rows: [
      {
        target: 'api-v2.staging.internal',
        state: 'Proof attached',
        metric: 'Critical',
        severity: 'Critical',
        color: 'text-coral-reticle',
        detailLabel: 'Sanitized HTTP reproduction',
        evidence: 'GET /v2/orders/90412 returned 200 across tenant boundary (missing orgId claim check). Patch PR #418 queued for auto-retest.',
      },
      {
        target: 'auth-callback.app.io',
        state: 'Proof attached',
        metric: 'High',
        severity: 'High',
        color: 'text-amber-reticle',
        detailLabel: 'OAuth redirect analysis',
        evidence: 'Wildcard subdomain accepted in redirect_uri during PKCE exchange. Recommend exact allowlist matching in identity config.',
      },
      {
        target: 'admin-portal.internal',
        state: 'Fixed · Retested',
        metric: 'Clean',
        severity: 'Clean',
        color: 'text-emerald-pillar',
        detailLabel: 'Regression verification',
        evidence: 'Previous SSRF probe blocked with 403 EgressPolicyDenied after merge commit a94d2f1. Signed SOC 2 artifact archived.',
      },
      {
        target: 'edge-cdn.app.io',
        state: 'Hardened',
        metric: 'Clean',
        severity: 'Clean',
        color: 'text-cyan-glow',
        detailLabel: 'TLS & header audit',
        evidence: 'TLS 1.3 enforced, HSTS max-age=63072000, CSP nonce policy valid, GraphQL introspection disabled on public edge.',
      },
    ],
  },
  ai: {
    id: 'ai',
    label: 'Pramanix AI',
    endpoint: 'core.pramanixlabs.com/agents',
    regionLabel: 'Cluster: Multi-region DAG',
    kpiLabel: 'Active pipelines',
    kpiValue: '48',
    secondaryLabel: 'p95 latency',
    secondaryValue: '184ms',
    filters: ['All', 'Active', 'Sealed'],
    rows: [
      {
        target: 'prama-triage-agent',
        state: 'Guardrail verified',
        metric: '1,420 runs',
        severity: 'Active',
        color: 'text-cyan-glow',
        detailLabel: 'Execution trace',
        evidence: 'Correlated 38 KavachScan payloads against repo ownership graph and opened 6 deduplicated Jira issues with severity rationale.',
      },
      {
        target: 'restovra-forecast-v2',
        state: 'Running',
        metric: '94.6% acc',
        severity: 'Active',
        color: 'text-emerald-pillar',
        detailLabel: 'Demand model window',
        evidence: '7-day rolling forecast updated at 06:00 UTC using POS velocity, weather deltas, and weekend booking reservation density.',
      },
      {
        target: 'shelf-reorder-sync',
        state: 'Running',
        metric: '18 stores',
        severity: 'Active',
        color: 'text-cyan-glow',
        detailLabel: 'Dispatch summary',
        evidence: 'Generated 3 draft vendor purchase orders after SKU velocity breached safety stock threshold (lead time: 48h).',
      },
      {
        target: 'relic-audit-summarizer',
        state: 'Policy locked',
        metric: 'ISO · SOC 2',
        severity: 'Sealed',
        color: 'text-indigo-shader',
        detailLabel: 'Deterministic output',
        evidence: 'Compiled quarterly control evidence packet with zero external egress; signed digest anchored inside RELIC vault.',
      },
    ],
  },
  restovra: {
    id: 'restovra',
    label: 'Restovra',
    endpoint: 'ops.restovra.app/kds-stream',
    regionLabel: 'Edge: Sub-second WS sync',
    kpiLabel: 'Avg ticket time',
    kpiValue: '6m 42s',
    secondaryLabel: 'Sync uptime',
    secondaryValue: '99.7%',
    filters: ['All', 'Active', 'High', 'Clean'],
    rows: [
      {
        target: 'station-hot-grill-01',
        state: 'Peak load',
        metric: '11 tickets',
        severity: 'High',
        color: 'text-amber-reticle',
        detailLabel: 'Load balancer recommendation',
        evidence: 'Avg fire time climbed to 8m 15s (+18%). Automatically routing flatbread prep items to secondary deck oven station.',
      },
      {
        target: 'station-cold-bar-02',
        state: 'On pace',
        metric: '4 tickets',
        severity: 'Clean',
        color: 'text-emerald-pillar',
        detailLabel: 'Throughput readout',
        evidence: 'Last 25 orders cleared in 4m 10s median. Zero missed modifier alerts during dinner wave.',
      },
      {
        target: 'qr-table-checkout',
        state: 'Live syncing',
        metric: '99.9% ok',
        severity: 'Active',
        color: 'text-cyan-glow',
        detailLabel: 'Split-bill bridge',
        evidence: 'Instant webhook settlement connected to kitchen print queue and table turnover tracker across 42 dining tables.',
      },
      {
        target: 'prep-depletion-hook',
        state: 'Synced to Shelf',
        metric: '2 alerts',
        severity: 'Active',
        color: 'text-indigo-shader',
        detailLabel: 'Cross-product event',
        evidence: 'Fired real-time stock delta for olive oil (1.8L remaining) and burrata batch #B-44 directly to Pramanix Shelf.',
      },
    ],
  },
  id: {
    id: 'id',
    label: 'SECOND-LIFE-ID',
    endpoint: 'id.pramanixlabs.com/passports',
    regionLabel: 'Schema: EU DPP v1.2',
    kpiLabel: 'Passports live',
    kpiValue: '124.8K',
    secondaryLabel: 'Verify latency',
    secondaryValue: '1.4s',
    filters: ['All', 'Sealed', 'Active', 'Clean'],
    rows: [
      {
        target: 'dpp-batch-2026-q4-a',
        state: 'Anchored',
        metric: '8,400 IDs',
        severity: 'Sealed',
        color: 'text-cyan-glow',
        detailLabel: 'Attestation signature',
        evidence: 'Ed25519 batch root signed at factory QA station; QR/NFC payloads validated against counterfeit cloning policy.',
      },
      {
        target: 'transfer-warranty-9104',
        state: 'Ownership moved',
        metric: 'Verified',
        severity: 'Active',
        color: 'text-emerald-pillar',
        detailLabel: 'Chain-of-custody event',
        evidence: 'Secondary resale transfer approved with prior authorized service log intact; zero private buyer PII stored on-chain.',
      },
      {
        target: 'rma-service-node-eu',
        state: 'Active API',
        metric: '312 / day',
        severity: 'Active',
        color: 'text-indigo-shader',
        detailLabel: 'Warranty verification',
        evidence: 'Automated partner check confirmed battery replacement eligibility in 1.2s from NFC serial read.',
      },
      {
        target: 'compliance-export-dpp',
        state: 'Audit ready',
        metric: 'Pass',
        severity: 'Clean',
        color: 'text-emerald-pillar',
        detailLabel: 'Material traceability',
        evidence: 'Recycled alloy %, repairability score, and disposal instructions serialized cleanly for EU regulatory review.',
      },
    ],
  },
  shelf: {
    id: 'shelf',
    label: 'Pramanix Shelf',
    endpoint: 'shelf.pramanixlabs.com/inventory',
    regionLabel: 'Sync: 18 active depots',
    kpiLabel: 'Tracked SKUs',
    kpiValue: '9,640',
    secondaryLabel: 'Stock accuracy',
    secondaryValue: '99.1%',
    filters: ['All', 'High', 'Active', 'Clean'],
    rows: [
      {
        target: 'sku-dairy-burrata-04',
        state: 'Expiry warning',
        metric: '18h left',
        severity: 'High',
        color: 'text-amber-reticle',
        detailLabel: 'Batch alert trigger',
        evidence: 'Lot #B-44 (14 units, Depot West) approaches use-by window. Recommended priority special pairing in Restovra KDS.',
      },
      {
        target: 'sku-coffee-arabica-kg',
        state: 'Reorder drafted',
        metric: 'Low stock',
        severity: 'High',
        color: 'text-coral-reticle',
        detailLabel: 'Velocity threshold',
        evidence: 'Current cover dropped to 1.6 days against 2-day vendor lead time. Draft PO-2091 awaits manager one-click approval.',
      },
      {
        target: 'depot-central-scan',
        state: 'Barcode synced',
        metric: '412 scans',
        severity: 'Active',
        color: 'text-cyan-glow',
        detailLabel: 'Mobile scan queue',
        evidence: 'Morning goods-in reconciliation completed with 0.2% shrink variance against packing slip manifest.',
      },
      {
        target: 'sku-pack-compost-box',
        state: 'Healthy cover',
        metric: '16 days',
        severity: 'Clean',
        color: 'text-emerald-pillar',
        detailLabel: 'Replenishment status',
        evidence: 'Stock levels balanced across North, Central, and Airport branches with zero overstock risk detected.',
      },
    ],
  },
  relic: {
    id: 'relic',
    label: 'RELIC',
    endpoint: 'vault.pramanixlabs.com/proofs',
    regionLabel: 'Cipher: AES-256-GCM · Merkle',
    kpiLabel: 'Sealed artifacts',
    kpiValue: '312K',
    secondaryLabel: 'Integrity checks',
    secondaryValue: '100%',
    filters: ['All', 'Sealed', 'Active', 'Clean'],
    rows: [
      {
        target: 'soc2-2026-q4-bundle',
        state: 'Merkle sealed',
        metric: 'SHA-256',
        severity: 'Sealed',
        color: 'text-cyan-glow',
        detailLabel: 'Cryptographic digest',
        evidence: 'Root 0x9f3c...81e4 anchored with RFC 3161 timestamp authority. Independently verifiable via public read endpoint.',
      },
      {
        target: 'iso27001-evidence-pack',
        state: 'Share link active',
        metric: 'Read-only',
        severity: 'Active',
        color: 'text-indigo-shader',
        detailLabel: 'Role-scoped access',
        evidence: 'External assessor token expires in 14 days. Every document download recorded inside immutable access ledger.',
      },
      {
        target: 'kms-key-rotation-eu',
        state: 'Completed',
        metric: '90-day cycle',
        severity: 'Clean',
        color: 'text-emerald-pillar',
        detailLabel: 'Envelope encryption',
        evidence: 'Data encryption keys rotated across 3 availability zones with zero service interruption or re-indexing backlog.',
      },
      {
        target: 'dpp-passport-merkle-log',
        state: 'Merkle sealed',
        metric: '124.8K leaf',
        severity: 'Sealed',
        color: 'text-cyan-glow',
        detailLabel: 'Cross-suite bridge',
        evidence: 'Continuously ingests SECOND-LIFE-ID signed events and outputs compact inclusion proofs for mobile scanners.',
      },
    ],
  },
};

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

