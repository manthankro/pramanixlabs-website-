import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { STICKY_PILLARS } from '../data/content';
import { PixelScannerHeading } from './motion/PixelScannerHeading';

export function StickyPillarsSection() {
  const [activeId, setActiveId] = useState<'build' | 'secure' | 'ship'>('build');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      for (const pillar of STICKY_PILLARS) {
        const el = document.getElementById(`pillar-${pillar.id}`);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 240 && rect.bottom >= 180) {
          setActiveId(pillar.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToPillar = (id: 'build' | 'secure' | 'ship') => {
    setActiveId(id);
    const el = document.getElementById(`pillar-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="pillars" data-nav-theme="dark" className="relative bg-obsidian py-24 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <PixelScannerHeading className="mb-10" barColor="#22D3EE">
          <p className="mb-3 font-mono text-xs text-cyan-glow">Lifecycle architecture</p>
          <h2 className="max-w-2xl text-balance font-display text-[clamp(2rem,3.8vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.025em] text-white">
            One continuous loop from code to verified proof.
          </h2>
        </PixelScannerHeading>

        {/* Sticky Pillar Tabs with soft red, orange, and teal radial blurs tucked behind */}
        <div className="sticky top-[74px] z-30 mb-10 overflow-hidden rounded-full border border-obsidian-border bg-obsidian/92 px-3 py-2 backdrop-blur-md">
          <div
            className="pointer-events-none absolute -top-6 left-6 h-20 w-40 rounded-full bg-[#F46B7A]/32 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-6 left-36 h-20 w-40 rounded-full bg-[#F5B762]/28 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-6 left-64 h-20 w-40 rounded-full bg-[#10E5A5]/32 blur-2xl"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-nowrap items-center gap-2 overflow-x-auto [scrollbar-width:none] sm:flex-wrap [&::-webkit-scrollbar]:hidden">
          {STICKY_PILLARS.map((p) => {
            const active = activeId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToPillar(p.id)}
                className={`relative min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-obsidian-border px-3.5 py-1.5 font-pixel text-[10.5px] font-bold transition-colors sm:min-h-[40px] sm:px-5 sm:text-xs ${
                  active ? 'text-obsidian' : 'bg-obsidian-card text-slate-muted hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-pillar-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full"
                    style={{
                      backgroundColor: p.accentHex,
                      boxShadow: `0 0 22px ${p.accentHex}55`,
                    }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{p.tabLabel}</span>
              </button>
            );
          })}
          </div>
        </div>

        {/* Stepped Pixel-Mosaic Shader Cards */}
        <div className="space-y-12">
          {STICKY_PILLARS.map((pillar, idx) => (
            <article
              key={pillar.id}
              id={`pillar-${pillar.id}`}
              className={`relative scroll-mt-36 overflow-hidden rounded-xl border bg-obsidian-card ${pillar.cardBorder}`}
            >
              {/* Subtle vertical CRT scan-line overlay */}
              <div className="crt-vertical-scanlines-subtle pointer-events-none absolute inset-0" aria-hidden="true" />
              {/* Blurred radial ambient glow */}
              <div
                className={`pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-[90px] ${pillar.glowClass}`}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage: `linear-gradient(to right, ${pillar.accentHex}18 1px, transparent 1px), linear-gradient(to bottom, ${pillar.accentHex}18 1px, transparent 1px)`,
                  backgroundSize: '28px 28px',
                }}
                aria-hidden="true"
              />

              {/* Stepped pixel mosaic edge accent */}
              <div className="pointer-events-none flex h-3 w-full" aria-hidden="true">
                {Array.from({ length: 32 }).map((_, c) => {
                  const lit = (c + idx * 5) % 4 !== 0;
                  return (
                    <div
                      key={c}
                      className="flex-1"
                      style={{
                        backgroundColor: pillar.accentHex,
                        opacity: lit ? 0.12 + ((c * 7) % 5) * 0.08 : 0,
                      }}
                    />
                  );
                })}
              </div>

              <div className="relative z-10 grid grid-cols-1 gap-10 p-7 lg:grid-cols-12 lg:p-12">
                <div className="flex flex-col justify-between gap-6 lg:col-span-4">
                  <div className="font-mono text-xs text-slate-muted">0{idx + 1}. Lifecycle stage</div>
                  <h3
                    className="font-pixel text-[clamp(2.5rem,5vw,4rem)] font-bold leading-none"
                    style={{ color: pillar.accentHex }}
                  >
                    {pillar.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                    {pillar.highlights.map((h, hIdx) => (
                      <span key={h} className="inline-flex items-center gap-3">
                        <span>{h}</span>
                        {hIdx < pillar.highlights.length - 1 && (
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-8 lg:col-span-8">
                  <p className="max-w-[58ch] font-display text-xl leading-[1.35] text-white lg:text-2xl">
                    {pillar.headline}
                  </p>

                  <div className="grid grid-cols-1 gap-6 border-t border-obsidian-border/80 pt-7 sm:grid-cols-3">
                    {pillar.features.map((feat) => (
                      <div key={feat.title}>
                        <h4 className="text-sm font-semibold text-white">{feat.title}</h4>
                        <p className="mt-2 text-xs leading-relaxed text-slate-muted">
                          {feat.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-obsidian-border/70 pt-5">
                    <button
                      type="button"
                      onClick={() => setExpandedId((prev) => (prev === pillar.id ? null : pillar.id))}
                      aria-expanded={expandedId === pillar.id}
                      className="inline-flex cursor-pointer items-center gap-2 font-mono text-xs font-medium text-cyan-ice transition-colors hover:text-cyan-glow"
                    >
                      <span>{expandedId === pillar.id ? 'Hide pipeline specification' : 'Expand pipeline specification'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${
                          expandedId === pillar.id ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {expandedId === pillar.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-xs leading-relaxed text-slate-300/95">
                            {pillar.deepNote}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
