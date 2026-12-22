import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { CAROUSEL_SLIDES } from '../data/content';
import { formatSlideCounter, stepCarouselIndex } from '../utils/logic';
import { ScrambleText } from './motion/ScrambleText';

export function FramedCarouselSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const slide = CAROUSEL_SLIDES[index];
  const total = CAROUSEL_SLIDES.length;

  const go = (delta: number) => {
    setDirection(delta >= 0 ? 1 : -1);
    setIndex((prev) => stepCarouselIndex(prev, total, delta));
  };

  return (
    <section
      id="spotlight"
      aria-label="Core capability spotlight"
      data-nav-theme="dark"
      className="relative scroll-mt-10 overflow-hidden bg-obsidian py-24 lg:py-32"
    >
      {/* Subtle corner IDE diagnostic readouts echoing live ethiack.com Issue.section */}
      <div
        className="pointer-events-none absolute left-6 top-8 hidden font-mono text-[9.5px] leading-tight text-slate-500/65 lg:block"
        aria-hidden="true"
      >
        <p>[OPEN_PORT]</p>
        <p>[OUTDATED_HEADER]</p>
        <p>[INFO_LEAK?]</p>
        <p className="text-slate-600">[LOW]</p>
      </div>
      <div
        className="pointer-events-none absolute right-6 top-8 hidden text-right font-mono text-[9.5px] leading-tight text-slate-500/65 lg:block"
        aria-hidden="true"
      >
        <p className="text-emerald-pillar/75">✓ 127 CHECKS VERIFIED</p>
        <p>RISK_SCORE: VALIDATED</p>
        <p className="text-slate-600">× 0 FALSE POSITIVES</p>
      </div>
      <div
        className="pointer-events-none absolute bottom-8 left-6 hidden font-mono text-[9.5px] leading-tight text-slate-500/65 lg:block"
        aria-hidden="true"
      >
        <p>SCAN_001</p>
        <p>SCAN_002</p>
        <p>$ kavach --auto</p>
      </div>
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div
          className="relative overflow-hidden rounded-sm border bg-obsidian-card px-6 py-16 transition-colors duration-300 sm:px-12 lg:px-16 lg:py-24"
          style={{ borderColor: `${slide.reticleColor}44` }}
        >
          {/* Reactive matrix dot glow behind framed slide */}
          <div
            className="matrix-dot-grid pointer-events-none absolute inset-0 transition-colors duration-300"
            style={{ color: slide.reticleColor, opacity: 0.14 }}
            aria-hidden="true"
          />
          <motion.div
            animate={{ backgroundColor: slide.glowColor }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            aria-hidden="true"
          />

          {/* 4 corner crosshair + reticles */}
          {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos) => (
            <Plus
              key={pos}
              aria-hidden="true"
              className={`pointer-events-none absolute h-5 w-5 transition-colors duration-300 ${pos}`}
              style={{ color: slide.reticleColor }}
            />
          ))}

          <div className="relative z-10 flex flex-col gap-12">
            {/* Top row: counter & controls */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-xs">
                <span
                  className="font-pixel tabular-nums transition-colors duration-300"
                  style={{ color: slide.reticleColor }}
                >
                  {formatSlideCounter(index, total)}
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="font-medium text-slate-300">
                  <ScrambleText text={slide.tag} triggerKey={slide.id} speedMs={20} />
                </span>
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous slide"
                  data-cursor="PREV"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-obsidian-border bg-obsidian text-white transition-colors hover:bg-obsidian-soft"
                  style={{ borderColor: `${slide.reticleColor}55` }}
                >
                  <ChevronLeft className="h-4 w-4" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next slide"
                  data-cursor="NEXT"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border text-obsidian transition-transform duration-150 hover:scale-105"
                  style={{
                    backgroundColor: slide.reticleColor,
                    borderColor: slide.reticleColor,
                  }}
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            {/* Center: Spring AnimatePresence transition with mixed solid + hollow pixel type */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, x: direction * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -28 }}
                transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <h2 className="flex flex-wrap items-baseline gap-x-5 gap-y-2 font-pixel text-[clamp(2.4rem,7vw,5.75rem)] font-bold leading-[0.95] tracking-tight">
                  <span className="text-white">
                    <ScrambleText text={slide.word} triggerKey={slide.id} speedMs={24} />
                  </span>
                  <span
                    className="pixel-hollow-text transition-colors duration-300"
                    style={{ color: slide.reticleColor }}
                  >
                    {slide.hollowText}
                  </span>
                </h2>

                <div className="grid grid-cols-1 gap-6 border-t border-obsidian-border/80 pt-8 md:grid-cols-12">
                  <p className="font-display text-xl font-medium text-white md:col-span-5">
                    {slide.subtitle}
                  </p>
                  <p className="max-w-[60ch] text-sm leading-relaxed text-slate-muted md:col-span-7">
                    {slide.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Step indicators */}
            <div className="flex items-center gap-2">
              {CAROUSEL_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setDirection(idx >= index ? 1 : -1);
                    setIndex(idx);
                  }}
                  aria-label={`Show ${s.word} slide`}
                  className="h-1.5 cursor-pointer rounded-full transition-all duration-300"
                  style={{
                    width: idx === index ? '42px' : '16px',
                    backgroundColor: idx === index ? slide.reticleColor : 'rgba(152,162,179,0.28)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
