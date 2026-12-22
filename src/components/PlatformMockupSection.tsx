import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { DASHBOARD_TABS, MEDIA_ASSETS } from '../data/content';
import { PixelScannerHeading } from './motion/PixelScannerHeading';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function PlatformMockupSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeTab, setActiveTab] = useState<'ai' | 'kavach'>('kavach');
  const [tilt, setTilt] = useState({ rx: 6, ry: -4 });
  const data = DASHBOARD_TABS[activeTab];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.laptop-scroll-unfold', {
          rotateX: 24,
          scale: 0.92,
          y: 44,
          opacity: 0.65,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'center center',
            scrub: 0.8,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="platform"
      ref={sectionRef}
      aria-label="Live platform preview"
      data-nav-theme="dark"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
        const rx = 8 - ((e.clientY - rect.top) / rect.height) * 10;
        setTilt({ rx, ry });
      }}
      onMouseLeave={() => setTilt({ rx: 6, ry: -4 })}
      className="louver-rib-bg relative overflow-hidden py-24 lg:py-32"
    >
      {/* Glowing 1px horizontal dividers */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-cyan-glow"
        style={{ boxShadow: '0 0 18px 2px rgba(91,141,239,0.65)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-emerald-pillar/70"
        style={{ boxShadow: '0 0 16px 1px rgba(34,184,166,0.5)' }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <PixelScannerHeading barColor="#5B8DEF">
            <p className="mb-3 font-mono text-xs text-cyan-glow">Live workspace</p>
            <h2 className="max-w-2xl text-balance font-display text-[clamp(2rem,3.8vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.025em] text-white">
              One command surface for AI agents and security proof.
            </h2>
          </PixelScannerHeading>

          <div
            role="tablist"
            aria-label="Switch dashboard preview"
            className="relative inline-flex rounded-full border border-obsidian-border bg-obsidian/90 p-1"
          >
            {(['kavach', 'ai'] as const).map((tabKey) => {
              const selected = activeTab === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tabKey)}
                  className={`relative min-h-[38px] cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    selected ? 'text-obsidian' : 'text-slate-muted hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="platform-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-cyan-glow"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {tabKey === 'kavach' ? 'KavachScan' : 'Pramanix AI'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Perspective Scroll-Controlled Laptop Dashboard Mockup */}
        <div className="mx-auto max-w-5xl" style={{ perspective: '1600px' }}>
          <div className="laptop-scroll-unfold will-change-transform">
            <div
              className="transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Laptop Screen Frame */}
              <div className="overflow-hidden rounded-t-2xl border-2 border-cyan-glow/35 bg-[#0b0e15] p-3 shadow-[0_35px_95px_rgba(91,141,239,0.16)] sm:p-5">
                {/* Top bezel bar */}
                <div className="mb-4 flex items-center justify-between border-b border-obsidian-border pb-3 text-xs">
                  <div className="flex items-center gap-2 font-mono text-cyan-glow">
                    <span>{data.label}</span>
                    <span aria-hidden="true" className="text-slate-600">
                      /
                    </span>
                    <span className="hidden text-slate-muted sm:inline">{data.endpoint}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-muted">Encrypted session</span>
                </div>

                {/* Animated dashboard content */}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={data.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 gap-5 md:grid-cols-12"
                  >
                    <div className="space-y-4 md:col-span-4">
                      <div className="rounded-lg border border-obsidian-border bg-obsidian-soft p-5">
                        <div className="text-xs text-slate-muted">{data.kpiLabel}</div>
                        <div className="mt-2 font-pixel text-3xl font-bold text-cyan-glow">
                          {data.kpiValue}
                        </div>
                      </div>
                      <div className="rounded-lg border border-obsidian-border bg-obsidian-soft p-5">
                        <div className="text-xs text-slate-muted">{data.secondaryLabel}</div>
                        <div className="mt-2 font-pixel text-3xl font-bold text-white">
                          {data.secondaryValue}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4 md:col-span-8">
                      <div className="relative h-40 overflow-hidden rounded-lg border border-obsidian-border bg-obsidian">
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
                          <span className="text-cyan-ice">Live mesh topology</span>
                          <span className="text-emerald-pillar">EU · US · IN nodes</span>
                        </div>
                      </div>

                      <div className="overflow-hidden rounded-lg border border-obsidian-border bg-obsidian-soft">
                        <div className="grid grid-cols-12 border-b border-obsidian-border px-4 py-2.5 text-[11px] font-medium text-slate-muted">
                          <span className="col-span-6">Target / Pipeline</span>
                          <span className="col-span-4">Status</span>
                          <span className="col-span-2 text-right">Result</span>
                        </div>
                        <div className="divide-y divide-obsidian-border/70">
                          {data.rows.map((row) => (
                            <div
                              key={row.target}
                              className="grid grid-cols-12 items-center px-4 py-3 text-xs transition-colors hover:bg-white/[0.03]"
                            >
                              <span className="col-span-6 truncate font-mono text-white">
                                {row.target}
                              </span>
                              <span className="col-span-4 text-slate-300">{row.state}</span>
                              <span className={`col-span-2 text-right font-medium ${row.color}`}>
                                {row.metric}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Laptop Hinge / Base */}
              <div className="mx-auto h-4 w-[104%] -translate-x-[2%] rounded-b-xl border-x border-b border-obsidian-border bg-gradient-to-b from-[#232b3d] to-[#0c1018]" />
              <div className="mx-auto h-2 w-1/4 rounded-b-lg bg-[#07090e]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
