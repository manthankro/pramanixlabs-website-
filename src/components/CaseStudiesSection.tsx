import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Building2 } from 'lucide-react';
import { CASE_STUDIES, MEDIA_ASSETS, type CaseStudy } from '../data/content';
import { PixelScannerHeading } from './motion/PixelScannerHeading';
import { SplitButton } from './SplitButton';
import { ScrollVelocitySkew } from './motion/ScrollVelocitySkew';

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (study: CaseStudy) => void;
}

export function CaseStudiesSection({ onSelectCaseStudy }: CaseStudiesSectionProps) {
  const [activeId, setActiveId] = useState(CASE_STUDIES[0].id);
  const [imgFailed, setImgFailed] = useState(false);

  const active = CASE_STUDIES.find((c) => c.id === activeId) ?? CASE_STUDIES[0];

  return (
    <section
      id="cases"
      data-nav-theme="light"
      className="bg-cyan-ice py-24 text-obsidian lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10 xl:px-16">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <PixelScannerHeading barColor="#0A6E57">
            <p className="mb-3 font-mono text-xs font-medium text-obsidian/65">
              Reference benchmarks
            </p>
            <h2 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.025em] text-obsidian">
              Verified specs, operating profiles
            </h2>
          </PixelScannerHeading>

          <div
            role="tablist"
            aria-label="Select featured case study"
            className="flex flex-wrap gap-1 rounded-full border border-obsidian/12 bg-white/85 p-1"
          >
            {CASE_STUDIES.map((study) => {
              const selected = activeId === study.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(study.id)}
                  className={`relative min-h-[40px] cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    selected ? 'text-cyan-ice' : 'text-obsidian/70 hover:text-obsidian'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="case-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-obsidian"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{study.company}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stacked photo card above 2-column oversized pixel-font metric cards */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div className="group/case relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl bg-obsidian p-8 text-white lg:min-h-[380px] lg:p-12">
              {!imgFailed ? (
                <>
                  <img
                    src={MEDIA_ASSETS.caseStudyStudio}
                    alt="Enterprise operations room illustrating PramanixLabs deployment"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="absolute inset-0 h-full w-full object-cover opacity-50 grayscale-[0.45] transition-transform duration-500 group-hover/case:scale-105"
                  />
                  <img
                    src={MEDIA_ASSETS.caseStudyStudio}
                    alt=""
                    referrerPolicy="no-referrer"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 mix-blend-screen transition-all duration-300 group-hover/case:translate-x-2 group-hover/case:opacity-28"
                    style={{ filter: 'hue-rotate(15deg) saturate(1.4)' }}
                  />
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-obsidian text-cyan-glow/20">
                  <Building2 className="h-24 w-24" />
                </div>
              )}
              <div className="crt-vertical-scanlines pointer-events-none absolute inset-0 opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/20" />

              <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-2xl space-y-4">
                  <p className="font-mono text-xs font-medium text-cyan-glow">
                    {active.sector} · {active.duration}
                  </p>
                  <h3 className="text-balance font-display text-[clamp(1.6rem,2.6vw,2.35rem)] font-medium leading-[1.16] text-white">
                    {active.headline}
                  </h3>
                  <blockquote className="text-sm leading-relaxed text-slate-200">
                    “{active.quote}”
                    <footer className="mt-2 font-mono text-xs text-slate-300">
                      {active.author} · {active.role}
                    </footer>
                  </blockquote>
                </div>

                <SplitButton
                  label="Read Case Study"
                  icon="arrow"
                  variant="accent"
                  cursorLabel="READ"
                  onClick={() => onSelectCaseStudy(active)}
                />
              </div>
            </div>

            {/* 2-column oversized pixel-font metric cards with subtle scroll-velocity skew */}
            <ScrollVelocitySkew maxSkew={0.5}>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {active.metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`flex flex-col justify-between rounded-2xl border p-8 lg:p-10 ${
                      idx === 0
                        ? 'border-obsidian bg-obsidian text-white'
                        : 'border-obsidian/12 bg-white text-obsidian'
                    }`}
                  >
                    <p
                      className={`font-mono text-xs font-medium ${
                        idx === 0 ? 'text-slate-300' : 'text-obsidian/65'
                      }`}
                    >
                      {metric.label}
                    </p>
                    <div
                      className={`mt-10 font-pixel text-[clamp(3.2rem,6vw,5.25rem)] font-bold leading-none ${
                        idx === 0 ? 'text-cyan-glow' : 'text-obsidian'
                      }`}
                    >
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollVelocitySkew>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
