import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';

interface Shockwave {
  id: number;
  x: number;
  y: number;
}

export function SpectacleFX() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [ripples, setRipples] = useState<Shockwave[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let idCounter = 0;
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const id = ++idCounter;
      const x = e.clientX;
      const y = e.clientY;
      setRipples((prev) => [...prev.slice(-4), { id, x, y }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return (
    <>
      {/* Subtle cinema film grain overlay */}
      <div className="cinema-grain pointer-events-none fixed inset-0 z-[70]" aria-hidden="true" />

      {/* Left-edge scroll-linked vertical laser telemetry beam */}
      <div
        className="pointer-events-none fixed left-0 top-0 bottom-0 z-[65] hidden w-[2px] bg-white/[0.04] md:block"
        aria-hidden="true"
      >
        <motion.div
          className="h-full w-full origin-top bg-gradient-to-b from-cyan-glow via-[#22D3EE] to-violet-shader shadow-[0_0_14px_rgba(16,229,165,0.85)]"
          style={{ scaleY: smoothProgress }}
        />
      </div>

      {/* Right-edge ultra-thin mirror laser accent */}
      <div
        className="pointer-events-none fixed right-0 top-0 bottom-0 z-[65] hidden w-[2px] bg-white/[0.04] md:block"
        aria-hidden="true"
      >
        <motion.div
          className="h-full w-full origin-bottom bg-gradient-to-t from-cyan-glow via-[#6FF7C9] to-emerald-pillar shadow-[0_0_12px_rgba(34,211,238,0.75)]"
          style={{ scaleY: smoothProgress }}
        />
      </div>

      {/* Interactive click/tap concentric cyber shockwave ripples */}
      <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden" aria-hidden="true">
        <AnimatePresence>
          {ripples.map((r) => (
            <motion.span
              key={r.id}
              initial={{ opacity: 0.9, scale: 0.2 }}
              animate={{ opacity: 0, scale: 2.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
              style={{ left: r.x, top: r.y }}
              className="fixed h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-glow shadow-[0_0_18px_rgba(16,229,165,0.65)]"
            />
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
