import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface KineticRibbonProps {
  phrases: string[];
  accent?: 'emerald' | 'cyan' | 'violet';
  reverse?: boolean;
}

export function KineticRibbon({
  phrases,
  accent = 'emerald',
  reverse = false,
}: KineticRibbonProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const accentColor =
    accent === 'cyan' ? '#22D3EE' : accent === 'violet' ? '#A78BFA' : '#10E5A5';

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.kinetic-ribbon-track', {
          xPercent: reverse ? 14 : -14,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  const items = [...phrases, ...phrases, ...phrases];

  return (
    <div
      ref={wrapRef}
      data-nav-theme="dark"
      aria-hidden="true"
      className="relative overflow-hidden border-y border-obsidian-border/80 bg-[#050809] py-6 sm:py-8"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(60% 100% at 50% 50%, ${accentColor}22, transparent 75%)`,
        }}
      />
      <div className="kinetic-ribbon-track flex w-max items-center gap-10 whitespace-nowrap will-change-transform sm:gap-14">
        {items.map((phrase, idx) => {
          const hollow = idx % 2 === 1;
          return (
            <span
              key={`${phrase}-${idx}`}
              className={`font-pixel text-[clamp(1.6rem,4vw,3.4rem)] font-bold uppercase tracking-wider ${
                hollow ? 'pixel-hollow-text' : 'text-white/90'
              }`}
              style={hollow ? { color: accentColor } : undefined}
            >
              {phrase}
              <span
                className="ml-10 inline-block h-2.5 w-2.5 rotate-45 align-middle sm:ml-14"
                style={{
                  backgroundColor: accentColor,
                  boxShadow: `0 0 14px ${accentColor}`,
                }}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}
