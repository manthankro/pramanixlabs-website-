import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';

interface PixelScannerHeadingProps {
  children: ReactNode;
  className?: string;
  barColor?: string;
}

export function PixelScannerHeading({
  children,
  className = '',
  barColor = '#10E5A5',
}: PixelScannerHeadingProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRevealed(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.35 }}
        animate={revealed ? { clipPath: 'inset(0 0% 0 0)', opacity: 1 } : undefined}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>

      {revealed && (
        <motion.div
          aria-hidden="true"
          initial={{ left: '-12%', opacity: 0 }}
          animate={{ left: '108%', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-y-0 flex w-20"
        >
          <div className="h-full w-1/2" style={{ background: `linear-gradient(to right, transparent, ${barColor}55)` }} />
          <div
            className="grid h-full w-1/2 grid-cols-2 grid-rows-8 gap-0.5"
            style={{ opacity: 0.8 }}
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: barColor,
                  opacity: i % 3 === 0 ? 0.9 : i % 2 === 0 ? 0.45 : 0.2,
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
