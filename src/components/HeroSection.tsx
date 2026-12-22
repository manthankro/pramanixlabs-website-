import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Shield } from 'lucide-react';
import { CLIENT_NAMES, MEDIA_ASSETS } from '../data/content';
import { HeroShaderCanvas } from './motion/HeroShaderCanvas';
import { Magnetic } from './motion/Magnetic';
import { ScrambleText } from './motion/ScrambleText';
import { SplitButton } from './SplitButton';
import { VelocityMarquee } from './motion/VelocityMarquee';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroSectionProps {
  onOpenTrial: () => void;
  onOpenExposureCheck: () => void;
}

const MOSAIC_COLS = 36;
const MOSAIC_ROWS = 4;

export function HeroSection({ onOpenTrial, onOpenExposureCheck }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 1800);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-reveal-line', {
          yPercent: 112,
          opacity: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: 'power4.out',
          clearProps: 'transform',
        });

        gsap.from('.hero-fade-in', {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          delay: 0.25,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        gsap.to('.hero-parallax-img', {
          yPercent: 14,
          scale: 1.09,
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
    },
    { scope: sectionRef }
  );

  const mosaicBlocks = useMemo(() => {
    const items: Array<{ row: number; col: number; threshold: number; seed: number }> = [];
    for (let r = 0; r < MOSAIC_ROWS; r++) {
      for (let c = 0; c < MOSAIC_COLS; c++) {
        const seed = Math.abs(Math.sin(r * 19.31 + c * 7.13) * 10000) % 1;
        const threshold = r === 0 ? 0.18 : r === 1 ? 0.42 : r === 2 ? 0.68 : 0.92;
        items.push({ row: r, col: c, threshold, seed });
      }
    }
    return items;
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-obsidian pt-20"
    >
      {/* Background image + subtle aurora + Three.js interactive WebGL shader */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {!imgFailed ? (
          <img
            src={MEDIA_ASSETS.heroCity}
            alt="Night cityscape representing the PramanixLabs studio and digital infrastructure"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="hero-parallax-img h-full w-full object-cover object-center opacity-35 grayscale-[0.6] brightness-[0.72] will-change-transform"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-obsidian via-obsidian-soft to-obsidian">
            <Shield className="h-32 w-32 text-cyan-glow/15" />
          </div>
        )}

        {/* Ambient aurora glow */}
        <div
          className="animate-aurora absolute -top-24 left-1/4 h-[440px] w-[640px] rounded-full bg-cyan-glow/20 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="animate-aurora absolute bottom-12 right-1/6 h-[320px] w-[460px] rounded-full bg-emerald-pillar/14 blur-[110px]"
          style={{ animationDelay: '-6s' }}
          aria-hidden="true"
        />

        {/* Three.js WebGL interactive shader ribbon & particle constellation */}
        <HeroShaderCanvas />

        <div className="crt-vertical-scanlines absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/75 via-obsidian/28 to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/15 to-obsidian/65" />
      </div>

      {/* Main focal anchor row (no backdrop-blur over active WebGL canvas) */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-6 py-20 lg:px-14 xl:px-20 lg:py-24">
        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div
            className="pointer-events-none absolute -top-8 left-0 hidden h-5 w-5 border-t border-l border-cyan-glow/60 lg:block"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-8 right-0 hidden h-5 w-5 border-r border-b border-cyan-glow/60 lg:block"
            aria-hidden="true"
          />

          <div className="lg:col-span-7">
            <h1 className="max-w-2xl text-balance font-display text-[clamp(2.65rem,5.5vw,4.85rem)] font-medium leading-[1.02] tracking-[-0.03em] text-white">
              <span className="block overflow-hidden pb-1">
                <span className="hero-reveal-line block">AI Offensive Security.</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-reveal-line block bg-gradient-to-r from-cyan-glow via-[#6FF7C9] to-emerald-pillar bg-clip-text text-transparent">
                  Built, Proven.
                </span>
              </span>
            </h1>
            <p className="hero-fade-in mt-5 font-pixel text-xs tracking-wider text-cyan-ice/80 sm:text-sm">
              <ScrambleText text="BUILD // SECURE // SHIP // SCALE" speedMs={24} />
            </p>
            {/* Subtle monospace signal markers echoing live reference */}
            <div className="hero-fade-in mt-6 hidden flex-wrap items-center gap-3 font-mono text-[10px] text-slate-400 lg:flex" aria-hidden="true">
              <span className="rounded-sm border border-obsidian-border bg-obsidian/70 px-2 py-0.5 text-coral-reticle">
                risk_detected!
              </span>
              <span className="rounded-sm border border-obsidian-border bg-obsidian/70 px-2 py-0.5 text-emerald-pillar">
                proof_verified ✓
              </span>
              <span className="rounded-sm border border-obsidian-border bg-obsidian/70 px-2 py-0.5 text-cyan-glow">
                p95_latency: 184ms
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <p className="hero-fade-in max-w-[54ch] text-base leading-[1.65] text-slate-200 lg:text-[17px]">
              PramanixLabs builds autonomous AI software, continuous security validation, and
              verifiable identity infrastructure. Every product ships with proof-backed reliability
              across <strong className="font-semibold text-white">Pramanix AI</strong>,{' '}
              <strong className="font-semibold text-white">KavachScan</strong>, and our ecosystem
              suite.
            </p>

            <div className="hero-fade-in flex flex-wrap items-center gap-4">
              <Magnetic strength={0.24}>
                <SplitButton
                  label="Start Free Trial"
                  icon="plus"
                  variant="accent"
                  cursorLabel="START"
                  onClick={onOpenTrial}
                />
              </Magnetic>

              <Magnetic strength={0.2}>
                <SplitButton
                  label="KavachScan Preview"
                  icon="arrow"
                  variant="accent"
                  cursorLabel="SCAN"
                  onClick={onOpenExposureCheck}
                />
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom animated dithered pixel-mosaic dissolve into obsidian */}
      <div className="relative z-10 w-full">
        <div
          className="pointer-events-none grid h-20 w-full sm:h-24"
          style={{
            gridTemplateColumns: `repeat(${MOSAIC_COLS}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${MOSAIC_ROWS}, minmax(0, 1fr))`,
          }}
          aria-hidden="true"
        >
          {mosaicBlocks.map((b) => {
            const shimmer = (b.col + b.row + tick) % 13 === 0 ? 0.14 : 0;
            const active = b.seed < b.threshold + shimmer;
            const isSpark = b.row < 2 && (b.col * 7 + tick * 3) % 41 === 0;
            return (
              <div
                key={`${b.row}-${b.col}`}
                className="transition-opacity duration-700"
                style={{
                  backgroundColor: isSpark ? 'rgba(16, 229, 165, 0.52)' : '#06090B',
                  opacity: isSpark ? 0.9 : active ? 1 : 0,
                }}
              />
            );
          })}
        </div>

        {/* Scroll-direction-reactive kinetic marquee strip */}
        <div className="border-t border-obsidian-border/70 bg-obsidian py-4">
          <VelocityMarquee baseVelocity={-16}>
            {CLIENT_NAMES.map((name) => (
              <span
                key={name}
                className="shrink-0 whitespace-nowrap font-display text-base font-medium tracking-tight text-slate-muted/85 transition-colors hover:text-cyan-glow"
              >
                {name}
              </span>
            ))}
          </VelocityMarquee>
        </div>
      </div>
    </section>
  );
}
