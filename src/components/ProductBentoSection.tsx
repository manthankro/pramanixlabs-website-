import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  ArrowRight,
  Code2,
  DatabaseBackup,
  Fingerprint,
  Lock,
  Shield,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  PRAMANIX_PRODUCTS,
  type ProductCardItem,
  type ProjectStageGroup,
  type ProjectStatus,
} from '../data/content';
import { SpotlightCard } from './motion/SpotlightCard';
import { PixelScannerHeading } from './motion/PixelScannerHeading';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ProductBentoSectionProps {
  onSelectProduct: (product: ProductCardItem) => void;
}

type StageFilter = 'all' | ProjectStageGroup;

const STAGE_FILTERS: Array<{ id: StageFilter; label: string; count: number }> = [
  { id: 'all', label: 'All Projects', count: PRAMANIX_PRODUCTS.length },
  {
    id: 'development',
    label: 'In Development',
    count: PRAMANIX_PRODUCTS.filter((p) => p.stageGroup === 'development').length,
  },
  {
    id: 'upcoming',
    label: 'Upcoming',
    count: PRAMANIX_PRODUCTS.filter((p) => p.stageGroup === 'upcoming').length,
  },
  {
    id: 'public',
    label: 'Public',
    count: PRAMANIX_PRODUCTS.filter((p) => p.stageGroup === 'public').length,
  },
];

function ProductGlyph({ icon }: { icon: ProductCardItem['icon'] }) {
  switch (icon) {
    case 'sentinel':
      return <Shield className="h-4.5 w-4.5" aria-hidden="true" />;
    case 'trace':
      return <Fingerprint className="h-4.5 w-4.5" aria-hidden="true" />;
    case 'blackbox':
      return <Activity className="h-4.5 w-4.5" aria-hidden="true" />;
    case 'kavach':
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
    case 'id':
      return <Smartphone className="h-4.5 w-4.5" aria-hidden="true" />;
    case 'relic':
      return <Lock className="h-4.5 w-4.5" aria-hidden="true" />;
    case 'restovra':
      return <DatabaseBackup className="h-4.5 w-4.5" aria-hidden="true" />;
    case 'ai':
      return <Code2 className="h-4.5 w-4.5" aria-hidden="true" />;
  }
}

function StatusBadge({ status }: { status: ProjectStatus }) {
  const toneClass =
    status === 'LIVE SOON'
      ? 'border-cyan-glow/25 bg-cyan-glow/[0.07] text-cyan-glow'
      : status === 'PUBLIC REPOSITORY'
        ? 'border-cyan-glow/25 bg-cyan-glow/[0.07] text-cyan-ice'
        : status === 'IN DEVELOPMENT'
          ? 'border-white/10 bg-white/[0.035] text-slate-200'
          : 'border-white/10 bg-white/[0.025] text-slate-400';

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.04em] whitespace-nowrap ${toneClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${status === 'LIVE SOON' || status === 'PUBLIC REPOSITORY' ? 'bg-cyan-glow' : status === 'IN DEVELOPMENT' ? 'bg-amber-reticle' : 'bg-slate-500'}`} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function ProductBentoSection({ onSelectProduct }: ProductBentoSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');

  const visibleProducts =
    stageFilter === 'all'
      ? PRAMANIX_PRODUCTS
      : PRAMANIX_PRODUCTS.filter((p) => p.stageGroup === stageFilter);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.product-bento-item', {
          y: 26,
          duration: 0.6,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.product-bento-grid',
            start: 'top 86%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="products"
      ref={sectionRef}
      data-nav-theme="dark"
      className="scroll-mt-20 bg-obsidian py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <PixelScannerHeading className="max-w-3xl" barColor="#10E5A5">
            <p className="mb-3 font-mono text-xs text-indigo-shader">Project portfolio</p>
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white">
              Eight projects. Built with <span className="text-cyan-glow">clear scope</span> and honest status.
            </h2>
            <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-slate-300">
              Explore Pramanix Labs initiatives across security, digital trust, privacy, recovery
              assurance, and AI engineering—grouped by actual development maturity.
            </p>
          </PixelScannerHeading>

          {/* Restrained stage filters */}
          <div
            role="tablist"
            aria-label="Filter projects by stage"
            className="flex flex-wrap gap-1.5 self-start lg:self-end"
          >
            {STAGE_FILTERS.map((filter) => {
              const active = stageFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStageFilter(filter.id)}
                  className={`min-h-[36px] cursor-pointer rounded-full border px-3.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                    active
                      ? 'border-cyan-glow bg-cyan-glow text-obsidian'
                      : 'border-obsidian-border bg-obsidian-card text-slate-300 hover:border-cyan-glow/50 hover:text-white'
                  }`}
                >
                  {filter.label}{' '}
                  <span className={active ? 'text-obsidian/70' : 'text-slate-500'}>
                    ({filter.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Bento Grid:
            All view -> Row 1: Kavach Scan (2 cols, featured) + Pramanix AI (1 col)
                        Row 2: Second Life ID + Relic + Restovra (3 cols)
                        Row 3: Sentinel + Trace + Blackbox (3 cols) */}
        <div
          className={`product-bento-grid grid grid-cols-1 gap-5 ${
            stageFilter === 'public'
              ? 'md:grid-cols-2 lg:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleProducts.map((product) => {
            const isFeatured = Boolean(product.featured) && stageFilter === 'all';
            const isFeaturedInDev = Boolean(product.featured) && stageFilter === 'development';

            return (
              <SpotlightCard
                key={product.id}
                onClick={() => onSelectProduct(product)}
                cursorLabel="OPEN"
                tiltStrength={isFeatured ? 5 : 7}
                className={`product-bento-item holo-beam-card flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-7 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow ${
                  isFeatured
                    ? 'min-h-[310px] border-cyan-glow/40 bg-[#0b1514] md:col-span-2 lg:col-span-2'
                    : isFeaturedInDev
                      ? 'min-h-[290px] border-cyan-glow/35 bg-[#0b1514] md:col-span-2 lg:col-span-3'
                      : 'min-h-[290px] border-obsidian-border bg-obsidian-card'
                }`}
              >
                {/* Stepped pixel-mosaic & scan-line shader revealed on hover */}
                <div
                  aria-hidden="true"
                  className="mosaic-shader-hover pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <div
                  aria-hidden="true"
                  className="crt-vertical-scanlines-subtle pointer-events-none absolute inset-0 opacity-35"
                />
                {/* Animated hover corner targeting brackets */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-cyan-glow/0 transition-all duration-300 group-hover:left-2.5 group-hover:top-2.5 group-hover:border-cyan-glow"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-cyan-glow/0 transition-all duration-300 group-hover:bottom-2.5 group-hover:right-2.5 group-hover:border-cyan-glow"
                />

                {/* Top row: icon + index + restrained status label on left, arrow action on right */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5 text-cyan-glow">
                    <ProductGlyph icon={product.icon} />
                    <span className="font-mono text-xs text-slate-muted">{product.index}.</span>
                    <StatusBadge status={product.status} />
                  </div>

                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:border-cyan-glow group-hover:bg-cyan-glow group-hover:text-obsidian group-focus-visible:border-cyan-glow group-focus-visible:bg-cyan-glow group-focus-visible:text-obsidian ${
                      isFeatured || isFeaturedInDev
                        ? 'border-cyan-glow/40 text-cyan-glow'
                        : 'border-obsidian-border text-white'
                    }`}
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </div>

                {/* Middle/bottom content: always legible on both desktop and mobile */}
                <div className="relative z-10 mt-8 flex flex-1 flex-col justify-between gap-5">
                  <div>
                    <p className="font-mono text-[11px] font-medium text-slate-400 transition-colors group-hover:text-cyan-ice">
                      {product.category}
                    </p>
                    <h3
                      className={`mt-1 font-display font-medium tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-glow group-focus-visible:text-cyan-glow ${
                        isFeatured || isFeaturedInDev ? 'text-3xl sm:text-[2.15rem]' : 'text-2xl'
                      }`}
                    >
                      {product.name}
                    </h3>
                    {product.featuredNote && (isFeatured || isFeaturedInDev) && (
                      <p className="mt-1.5 font-mono text-[11px] text-cyan-glow/90">
                        {product.featuredNote}
                      </p>
                    )}
                    <p
                      className={`mt-3 leading-relaxed text-slate-200 ${
                        isFeatured || isFeaturedInDev ? 'max-w-[62ch] text-[15px]' : 'text-sm'
                      }`}
                    >
                      {product.shortDescription}
                    </p>
                  </div>

                  {/* Restrained category tags */}
                  <div className="flex flex-wrap items-center gap-1.5 border-t border-obsidian-border/70 pt-4">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-obsidian-border/80 bg-obsidian/70 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
