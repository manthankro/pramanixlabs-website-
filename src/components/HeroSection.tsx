import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Shield } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/content';
import { HeroScanOverlay } from './motion/HeroScanOverlay';
import { Magnetic } from './motion/Magnetic';
import { SplitButton } from './SplitButton';
import { VelocityMarquee } from './motion/VelocityMarquee';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroSectionProps {
  onOpenTrial: () => void;
}

const MOSAIC_COLS = 36;
const MOSAIC_ROWS = 4;

export function HeroSection({ onOpenTrial }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const cycleId = window.setInterval(() => setCycle((c) => c + 1), 2600);
    return () => window.clearInterval(cycleId);
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-reveal-line', {
        yPercent: 108,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power4.out',
        clearProps: 'transform',
      });
      gsap.from('.hero-fade-in', {
        y: 18,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform',
      });
      gsap.to('.hero-parallax-img', {
        yPercent: 12,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
    return () => mm.revert();
  }, { scope: sectionRef });

  const mosaicBlocks = useMemo(() => {
    const items: Array<{ row: number; col: number; threshold: number; seed: number }> = [];
    for (let r = 0; r < MOSAIC_ROWS; r++) {
      for (let c = 0; c < MOSAIC_COLS; c++) {
        const seed = Math.abs(Math.sin(r * 19.31 + c * 7.13) * 10000) % 1;
        const threshold = r === 0 ? 0.16 : r === 1 ? 0.42 : r === 2 ? 0.7 : 0.94;
        items.push({ row: r, col: c, threshold, seed });
      }
    }
    return items;
  }, []);

  return (
    <section id="top" ref={sectionRef} data-nav-theme="dark" className="relative flex min-h-[94vh] flex-col justify-between overflow-hidden bg-[#061113] pt-20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {!imgFailed ? (
          <img
            src={MEDIA_ASSETS.heroCity}
            alt="Aerial city lights at night"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="hero-parallax-img h-full w-full object-cover object-center opacity-70 saturate-[0.75] contrast-[1.08] brightness-[0.82] will-change-transform"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#061113] via-[#0c1f22] to-[#06090b]"><Shield className="h-32 w-32 text-cyan-glow/15" /></div>
        )}
        <div className="absolute inset-0 bg-[#081a1d]/52 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061113]/82 via-[#061113]/20 to-[#06090B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061113]/60 via-transparent to-[#061113]/72" />
        <div className="crt-vertical-scanlines absolute inset-0 opacity-90" />
        <HeroScanOverlay />
        <div className="animate-laser-sweep-y absolute inset-x-0 top-0 h-[90px] bg-gradient-to-b from-transparent via-cyan-glow/12 to-transparent" aria-hidden="true" />
      </div>

      <div className="relative z-10 mx-auto mt-8 w-full max-w-[1440px] px-6 pb-20 pt-8 lg:mt-12 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="max-w-2xl font-display text-[clamp(2.75rem,6vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white">
              <span className="block overflow-hidden pb-1"><span className="hero-reveal-line block">Technology with</span></span>
              <span className="block overflow-hidden pb-1"><span className="hero-reveal-line block text-cyan-glow">purpose.</span></span>
            </h1>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5 lg:pt-2">
            <p className="hero-fade-in max-w-[46ch] text-[15px] leading-[1.65] text-slate-200/95 lg:text-base">
              Pramanix Labs is an independent product studio building practical software across AI, cybersecurity, privacy and digital trust. Explore the work, see what is in development, and follow each project as it grows.
            </p>
            <div className="hero-fade-in flex flex-wrap items-center gap-3.5">
              <Magnetic strength={0.22}><SplitButton label="Talk about your project" icon="plus" variant="accent" cursorLabel="START" onClick={onOpenTrial} /></Magnetic>
              <a href="#services" className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:border-cyan-glow hover:text-cyan-glow">Explore services <span className="ml-2" aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full">
        <div className="pointer-events-none grid h-16 w-full sm:h-20" style={{ gridTemplateColumns: `repeat(${MOSAIC_COLS}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${MOSAIC_ROWS}, minmax(0, 1fr))` }} aria-hidden="true">
          {mosaicBlocks.map((b) => {
            const shimmer = (b.col + b.row + cycle) % 13 === 0 ? 0.14 : 0;
            const active = b.seed < b.threshold + shimmer;
            const isSpark = b.row < 2 && (b.col * 7 + cycle * 3) % 41 === 0;
            return <div key={`${b.row}-${b.col}`} className="transition-opacity duration-700" style={{ backgroundColor: isSpark ? 'rgba(16, 229, 165, 0.55)' : '#06090B', opacity: isSpark ? 0.9 : active ? 1 : 0 }} />;
          })}
        </div>
        <div className="marquee-edge-fade border-t border-obsidian-border/70 bg-obsidian py-4">
          <VelocityMarquee baseVelocity={-8}>
            {['Web development', 'Mobile apps', 'SaaS products', 'CRM systems', 'Custom software'].map((name) => (
              <span key={name} className="shrink-0 whitespace-nowrap font-display text-sm font-medium tracking-tight text-slate-muted/65 transition-colors hover:text-cyan-glow">{name}<span className="ml-10 text-cyan-glow/45" aria-hidden="true">·</span></span>
            ))}
          </VelocityMarquee>
        </div>
      </div>
    </section>
  );
}
