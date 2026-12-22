import type { ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';

interface ScrollVelocitySkewProps {
  children: ReactNode;
  maxSkew?: number;
  className?: string;
}

export function ScrollVelocitySkew({
  children,
  maxSkew = 1.6,
  className = '',
}: ScrollVelocitySkewProps) {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { stiffness: 320, damping: 38, mass: 0.5 });
  const skewY = useTransform(smooth, [-1800, 0, 1800], [-maxSkew, 0, maxSkew]);

  return (
    <motion.div style={{ skewY }} className={`will-change-transform ${className}`}>
      {children}
    </motion.div>
  );
}
