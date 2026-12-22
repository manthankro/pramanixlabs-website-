import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandMark } from './BrandMark';
import { shouldSkipPreloader } from '../utils/logic';

export function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !shouldSkipPreloader(window.location.search, reduced);
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let rafId = 0;
    const start = performance.now();
    const duration = 760;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      setProgress(Math.round(ratio * 100));
      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading PramanixLabs"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.92 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-obsidian text-white"
        >
          <div className="crt-vertical-scanlines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-center gap-6 px-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <BrandMark className="h-9 w-9" color="#5B8DEF" />
              <span className="font-display text-2xl font-semibold tracking-tight text-white">
                PramanixLabs
              </span>
            </motion.div>

            <div className="w-56 overflow-hidden rounded-full bg-obsidian-border">
              <div
                className="h-1 origin-left rounded-full bg-gradient-to-r from-cyan-glow to-emerald-pillar transition-transform duration-100"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>

            <div className="flex items-center gap-2 font-pixel text-xs text-cyan-glow tabular-nums">
              <span>{String(progress).padStart(3, '0')}%</span>
              <span className="animate-cursor inline-block h-3 w-1.5 bg-cyan-glow" aria-hidden="true" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
