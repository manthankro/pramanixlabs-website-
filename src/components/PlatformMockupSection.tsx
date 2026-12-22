import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, RefreshCw, Search } from 'lucide-react';
import {
  DASHBOARD_TABS,
  MEDIA_ASSETS,
  type DashboardProductTab,
} from '../data/content';
import { filterDashboardRows } from '../utils/logic';
import { PixelScannerHeading } from './motion/PixelScannerHeading';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PRODUCT_ORDER: DashboardProductTab['id'][] = [
  'kavach',
  'ai',
  'restovra',
  'id',
  'relic',
  'sentinel',
];

export function PlatformMockupSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeTab, setActiveTab] = useState<DashboardProductTab['id']>('kavach');
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedTarget, setExpandedTarget] = useState<string | null>(
    DASHBOARD_TABS.kavach.rows[0].target
  );
  const [snapshotTick, setSnapshotTick] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [tilt, setTilt] = useState({ rx: 3, ry: -2 });

  const data = DASHBOARD_TABS[activeTab];
  const visibleRows = filterDashboardRows(data.rows, activeFilter, searchQuery);

  const handleTabChange = (nextTab: DashboardProductTab['id']) => {
    setActiveTab(nextTab);
    setActiveFilter('All');
    setSearchQuery('');
    setExpandedTarget(DASHBOARD_TABS[nextTab].rows[0]?.target ?? null);
  };

  const handleRefresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    window.setTimeout(() => {
      setSnapshotTick((t) => t + 1);
      setRefreshing(false);
    }, 320);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.laptop-scroll-unfold', {
          rotateX: 16,
          scale: 0.95,
          y: 28,
          opacity: 0.78,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            end: 'center center',
            scrub: 0.6,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const snapshotLabel =
    snapshotTick === 0 ? 'Snapshot ready' : `Refreshed #${snapshotTick}`;

  return (
    <section
      id="platform"
      ref={sectionRef}
      aria-label="Illustrative project scope preview"
      data-nav-theme="dark"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
        const rx = 4 - ((e.clientY - rect.top) / rect.height) * 5;
        setTilt({ rx, ry });
      }}
      onMouseLeave={() => setTilt({ rx: 3, ry: -2 })}
      className="louver-rib-bg relative overflow-hidden py-24 lg:py-32"
    >
      {/* Glowing 1px horizontal dividers */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-cyan-glow"
        style={{ boxShadow: '0 0 18px 2px rgba(16,229,165,0.62)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-emerald-pillar/70"
        style={{ boxShadow: '0 0 16px 1px rgba(34,211,238,0.48)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10 xl:px-16">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <PixelScannerHeading barColor="#10E5A5">
            <p className="mb-3 font-mono text-xs text-cyan-glow">
              Interactive preview · Illustrative workflows
            </p>
            <h2 className="max-w-2xl text-balance font-display text-[clamp(2rem,3.8vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.025em] text-white">
              Inspect how Pramanix Labs projects are scoped.
            </h2>
          </PixelScannerHeading>

          <p className="max-w-[40ch] text-sm leading-relaxed text-slate-300">
            Switch projects, filter items, search checks, and expand any row to inspect scope notes
            and focus areas (illustrative preview — not live customer metrics).
          </p>
        </div>

        {/* 6-Product Switcher Bar */}
        <div
          role="tablist"
          aria-label="Switch dashboard product"
          className="mb-8 flex max-w-full flex-nowrap gap-1.5 overflow-x-auto rounded-full border border-obsidian-border bg-obsidian/90 p-1.5 [scrollbar-width:none] lg:inline-flex lg:flex-wrap [&::-webkit-scrollbar]:hidden"
        >
          {PRODUCT_ORDER.map((tabKey) => {
            const tab = DASHBOARD_TABS[tabKey];
            const selected = activeTab === tabKey;
            return (
              <button
                key={tabKey}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleTabChange(tabKey)}
                className={`relative min-h-[38px] cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  selected ? 'text-obsidian' : 'text-slate-muted hover:text-white'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="platform-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-cyan-glow"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3D Perspective Laptop Dashboard Mockup */}
        <div className="mx-auto max-w-6xl" style={{ perspective: '1800px' }}>
          <div className="laptop-scroll-unfold will-change-transform">
            <div
              className="transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Laptop Screen Frame */}
              <div className="overflow-hidden rounded-t-2xl border-2 border-cyan-glow/35 bg-[#090e10] p-4 shadow-[0_32px_88px_rgba(16,229,165,0.12)] sm:p-6">
                {/* Top bezel bar */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-obsidian-border pb-3 text-xs">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-cyan-glow">
                    <span>{data.label}</span>
                    <span aria-hidden="true" className="hidden text-slate-600 sm:inline">
                      /
                    </span>
                    <span className="hidden text-slate-muted sm:inline">{data.endpoint}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="hidden font-mono text-[11px] text-slate-400 md:inline">
                      {data.regionLabel}
                    </span>
                    <button
                      type="button"
                      onClick={handleRefresh}
                      className="inline-flex min-h-[30px] cursor-pointer items-center gap-1.5 rounded-full border border-obsidian-border bg-obsidian px-3 font-mono text-[11px] text-cyan-ice transition-colors hover:border-cyan-glow/60 hover:text-cyan-glow"
                    >
                      <RefreshCw
                        className={`h-3 w-3 ${refreshing ? 'animate-spin text-cyan-glow' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{snapshotLabel}</span>
                    </button>
                  </div>
                </div>

                {/* Animated dashboard content */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={data.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 gap-5 lg:grid-cols-12"
                  >
                    <div className="flex flex-col gap-4 lg:col-span-4">
                      <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
                        <div className="rounded-lg border border-obsidian-border bg-obsidian-soft p-5">
                          <div className="text-xs text-slate-muted">{data.kpiLabel}</div>
                          <div className="mt-2 font-pixel text-2xl font-bold text-cyan-glow sm:text-3xl">
                            {data.kpiValue}
                          </div>
                        </div>
                        <div className="rounded-lg border border-obsidian-border bg-obsidian-soft p-5">
                          <div className="text-xs text-slate-muted">{data.secondaryLabel}</div>
                          <div className="mt-2 font-pixel text-2xl font-bold text-white sm:text-3xl">
                            {data.secondaryValue}
                          </div>
                        </div>
                      </div>

                      <div className="relative h-36 overflow-hidden rounded-lg border border-obsidian-border bg-obsidian">
                        <img
                          src={MEDIA_ASSETS.platformMap}
                          alt="PramanixLabs distributed node topology and verification network"
                          loading="lazy"
                          className="h-full w-full object-cover opacity-80"
                        />
                        <div
                          className="crt-vertical-scanlines pointer-events-none absolute inset-0 opacity-45"
                          aria-hidden="true"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent"
                          aria-hidden="true"
                        />
                        <div className="absolute inset-x-4 bottom-3 flex items-center justify-between font-mono text-[11px]">
                          <span className="text-cyan-ice">Mesh topology</span>
                          <span className="text-emerald-pillar">EU · US · IN</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 lg:col-span-8">
                      {/* Interactive Filter + Search Toolbar */}
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div
                          role="group"
                          aria-label={`Filter ${data.label} rows`}
                          className="flex flex-wrap gap-1.5"
                        >
                          {data.filters.map((filter) => {
                            const selected = activeFilter === filter;
                            return (
                              <button
                                key={filter}
                                type="button"
                                aria-pressed={selected}
                                onClick={() => setActiveFilter(filter)}
                                className={`min-h-[32px] cursor-pointer rounded-full border px-3 font-mono text-[11px] font-medium transition-colors ${
                                  selected
                                    ? 'border-cyan-glow bg-cyan-glow/15 text-cyan-glow'
                                    : 'border-obsidian-border bg-obsidian text-slate-400 hover:text-white'
                                }`}
                              >
                                {filter}
                              </button>
                            );
                          })}
                        </div>

                        <div className="relative w-full sm:w-56">
                          <Search
                            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"
                            aria-hidden="true"
                          />
                          <label htmlFor="console-search" className="sr-only">
                            Search {data.label} rows
                          </label>
                          <input
                            id="console-search"
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Filter target or proof…"
                            className="w-full rounded-full border border-obsidian-border bg-obsidian py-1.5 pl-8 pr-3 font-mono text-xs text-white placeholder:text-slate-500 focus:border-cyan-glow focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Expandable Rows Table */}
                      <div className="overflow-hidden rounded-lg border border-obsidian-border bg-obsidian-soft">
                        <div className="grid grid-cols-12 border-b border-obsidian-border px-4 py-2.5 text-[11px] font-medium text-slate-muted">
                          <span className="col-span-8 sm:col-span-6">Target / Pipeline</span>
                          <span className="col-span-3 hidden sm:block">Status</span>
                          <span className="col-span-4 text-right sm:col-span-3">Signal</span>
                        </div>
                        <div className="divide-y divide-obsidian-border/70">
                          {visibleRows.length === 0 ? (
                            <p className="px-4 py-8 text-center font-mono text-xs text-slate-400">
                              No entries match the current filter.
                            </p>
                          ) : (
                            visibleRows.map((row) => {
                              const isExpanded = expandedTarget === row.target;
                              return (
                                <div key={row.target}>
                                  <button
                                    type="button"
                                    aria-expanded={isExpanded}
                                    onClick={() =>
                                      setExpandedTarget(isExpanded ? null : row.target)
                                    }
                                    className="grid w-full cursor-pointer grid-cols-12 items-center px-4 py-3 text-left text-xs transition-colors hover:bg-white/[0.04]"
                                  >
                                    <span className="col-span-8 flex items-center gap-2 truncate font-mono text-white sm:col-span-6">
                                      <ChevronDown
                                        className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-200 ${
                                          isExpanded ? 'rotate-180 text-cyan-glow' : ''
                                        }`}
                                        aria-hidden="true"
                                      />
                                      <span className="truncate">{row.target}</span>
                                    </span>
                                    <span className="col-span-3 hidden truncate text-slate-300 sm:block">
                                      {row.state}
                                    </span>
                                    <span
                                      className={`col-span-4 text-right font-medium sm:col-span-3 ${row.color}`}
                                    >
                                      {row.metric}
                                    </span>
                                  </button>

                                  <AnimatePresence initial={false}>
                                    {isExpanded && (
                                      <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                                        className="overflow-hidden border-t border-obsidian-border/50 bg-obsidian/90"
                                      >
                                        <div className="px-4 py-3.5 sm:pl-9">
                                          <p className="font-mono text-[11px] font-semibold text-cyan-glow">
                                            {row.detailLabel}
                                          </p>
                                          <p className="mt-1 font-mono text-[11px] leading-relaxed text-slate-300">
                                            {row.evidence}
                                          </p>
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Laptop Hinge / Base */}
              <div className="mx-auto h-4 w-[104%] -translate-x-[2%] rounded-b-xl border-x border-b border-obsidian-border bg-gradient-to-b from-[#1e2c30] to-[#0a1012]" />
              <div className="mx-auto h-2 w-1/4 rounded-b-lg bg-[#050809]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
