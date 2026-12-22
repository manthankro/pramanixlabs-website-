import { useRef, type ReactNode } from 'react';
import {
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  motion,
} from 'motion/react';

interface VelocityMarqueeProps {
  children: ReactNode;
  baseVelocity?: number;
  className?: string;
}

export function VelocityMarquee({
  children,
  baseVelocity = -28,
  className = '',
}: VelocityMarqueeProps) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  const directionRef = useRef<number>(1);
  const x = useTransform(baseX, (v) => {
    // Wrap seamlessly between -50% and 0% (two identical tracks)
    const wrapped = ((v % 50) + 50) % 50;
    return `${-wrapped}%`;
  });

  useAnimationFrame((_t, delta) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let moveBy = directionRef.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionRef.current = -1;
    else if (vf > 0) directionRef.current = 1;
    moveBy += directionRef.current * moveBy * Math.min(Math.abs(vf), 4);
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className={`marquee-edge-fade overflow-hidden ${className}`}>
      <motion.div className="flex w-max items-center will-change-transform" style={{ x }}>
        <div className="flex shrink-0 items-center gap-12 pr-12">{children}</div>
        <div className="flex shrink-0 items-center gap-12 pr-12" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
