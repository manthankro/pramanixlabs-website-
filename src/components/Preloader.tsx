import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandMark } from './BrandMark';
import { shouldSkipPreloader } from '../utils/logic';

const BOOT_LINES = [
  'LOAD pramanix   // agentic',
  'LOAD kavachscan // continuous',
  'LOAD proof      // zero_noise',
];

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
    const duration = 520;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      setProgress(Math.round(ratio * 100));
      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 140);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [visible]);

  const filledBlocks = Math.round((progress / 100) * 16);
  const barText = `${'█'.repeat(filledBlocks)}${'·'.repeat(16 - filledBlocks)}`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading PramanixLabs"
          initial={{ opacity: 1 }}
          exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.96 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#06090b] p-5 font-mono text-xs text-slate-300 sm:p-8"
        >
          <div className="crt-vertical-scanlines pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />

          {/* Top terminal tab chrome */}
          <div className="relative z-10 flex items-center justify-between border-b border-obsidian-border pb-3">
            <span className="inline-flex items-center gap-2 border-b-2 border-cyan-glow pb-1 text-cyan-glow">
              Console.log
            </span>
            <span className="text-[11px] text-slate-muted">pramanix.boot(v4)</span>
          </div>

          {/* Center silhouette + terminal output */}
          <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-5">
              {BOOT_LINES.map((line, i) => (
                <p
                  key={line}
                  className={`transition-opacity duration-200 ${
                    progress >= i * 24 ? 'text-slate-200 opacity-100' : 'opacity-20'
                  }`}
                >
                  {line}
                </p>
              ))}
              <p className="pt-3 text-cyan-glow">
                [{barText}] <span className="tabular-nums">{progress}%</span>
              </p>
              {progress >= 85 && (
                <div className="space-y-1.5 pt-3">
                  <p className="text-slate-400">&gt;&gt;&gt; Boot Complete · Exit Code 0</p>
                  <span className="inline-block bg-cyan-glow px-2 py-0.5 font-pixel text-[11px] font-bold text-obsidian">
                    * WELCOME TO PRAMANIXLABS *
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-center lg:col-span-7">
              <motion.div
                initial={{ opacity: 0.25, scale: 0.92 }}
                animate={{ opacity: 0.95, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-center rounded-2xl border border-cyan-glow/20 bg-obsidian-card/60 p-10 shadow-[0_0_80px_rgba(16,229,165,0.14)]"
              >
                <BrandMark className="h-24 w-24 sm:h-28 sm:w-28" color="#10E5A5" />
              </motion.div>
            </div>
          </div>

          {/* Bottom status readout */}
          <div className="relative z-10 flex items-center justify-between border-t border-obsidian-border/70 pt-3 text-[11px] text-slate-muted">
            <span>INIT // UI_SLOT_01</span>
            <span className="inline-flex items-center gap-1.5">
              READY
              <span className="animate-cursor inline-block h-3 w-1.5 bg-cyan-glow" />
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
