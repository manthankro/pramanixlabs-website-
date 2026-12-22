import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Shield } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLIENT_NAMES, MEDIA_ASSETS } from '../data/content';
import { HeroScanOverlay } from './motion/HeroScanOverlay';
import { Magnetic } from './motion/Magnetic';
import { SplitButton } from './SplitButton';
import { VelocityMarquee } from './motion/VelocityMarquee';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroSectionProps {
  onOpenTrial: () => void;
  onOpenExposureCheck: () => void;
}

const MOSAIC_COLS = 36;
const MOSAIC_ROWS = 4;

const ALERT_TAGS = [
  { id: 'xss', label: 'XSS IN API', top: '62%', left: '8%', patchedAfter: false },
  { id: 'token', label: 'LEAKED TOKEN', top: '76%', left: '22%', patchedAfter: true },
  { id: 'auth', label: 'AUTH BYPASS', top: '54%', left: '34%', patchedAfter: false },
  { id: 'bucket', label: 'OPEN BUCKET', top: '68%', left: '48%', patchedAfter: true },
  { id: 'tls', label: 'STALE TLS CERT', top: '58%', left: '61%', patchedAfter: false },
  { id: 'shadow', label: 'SHADOW SUBDOMAIN', top: '74%', left: '54%', patchedAfter: true },
];

const CONSOLE_SNIPPET = `hello(you) {
  this.is
  pramanix.labs();
  print('Welcome');
}

we_are (
  autonomous_engineers
)

// VALIDATING
validate(target) {
  map
    .the_surface();
  test
    .the_gaps();
  if (proof.is_real()) {
    flags
      .turn_red();
  }
  calm = false;
}`;

const DOT_MATRIX = [
  '····■■·■■■■■■■■····',
  '··■■■■■··■■■■■·····',
  '·····■■■■■■■■······',
  '··■■■·■■■··········',
  '··■■··■■■■■■■■·····',
];

export function HeroSection({ onOpenTrial, onOpenExposureCheck }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [cycle, setCycle] = useState(0);
  const [typedLen, setTypedLen] = useState(110);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedLen(CONSOLE_SNIPPET.length);
      return;
    }

    const cycleId = window.setInterval(() => setCycle((c) => c + 1), 2600);

    let len = 110;
    const typeId = window.setInterval(() => {
      len += 2;
      if (len > CONSOLE_SNIPPET.length + 60) len = 60;
      setTypedLen(Math.min(len, CONSOLE_SNIPPET.length));
    }, 45);

    return () => {
      window.clearInterval(cycleId);
      window.clearInterval(typeId);
    };
  }, []);

  useGSAP(
    () => {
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
    },
    { scope: sectionRef }
  );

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

  // Rotate which 2-3 alert chips are visible over the cityscape
  const visibleAlerts = useMemo(() => {
    return ALERT_TAGS.filter((_, idx) => (idx + cycle) % 3 !== 0);
  }, [cycle]);

  const typedLines = CONSOLE_SNIPPET.slice(0, typedLen).split('\n');

  return (
    <section
      id="top"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative flex min-h-[94vh] flex-col justify-between overflow-hidden bg-[#061113] pt-20"
    >
      {/* Clean Ethiack-style full-bleed night cityscape + CRT vertical scan-lines + pixelated scan blocks */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {!imgFailed ? (
          <img
            src={MEDIA_ASSETS.heroCity}
            alt="Night cityscape representing PramanixLabs offensive security and digital infrastructure"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="hero-parallax-img h-full w-full object-cover object-center opacity-70 saturate-[0.75] contrast-[1.08] brightness-[0.82] will-change-transform"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#061113] via-[#0c1f22] to-[#06090b]">
            <Shield className="h-32 w-32 text-cyan-glow/15" />
          </div>
        )}

        {/* Deep emerald-teal atmospheric tint matching Ethiack editorial mood */}
        <div className="absolute inset-0 bg-[#081a1d]/52 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061113]/82 via-[#061113]/20 to-[#06090B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061113]/60 via-transparent to-[#061113]/72" />

        {/* Signature fine vertical CRT scan-line louvers across entire photo */}
        <div className="crt-vertical-scanlines absolute inset-0 opacity-90" />

        {/* Animated pixelated block scan overlay (NO wireframe spiderwebs) */}
        <HeroScanOverlay />

        {/* Soft slow vertical scanner sheen */}
        <div
          className="animate-laser-sweep-y absolute inset-x-0 top-0 h-[90px] bg-gradient-to-b from-transparent via-cyan-glow/12 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Subtle right-side Ethiack-style Console.log live code column on wide desktops */}
      <aside
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 bottom-0 z-[15] hidden w-[296px] flex-col border-l border-cyan-glow/15 bg-[#050d0f]/78 pl-5 pr-14 pt-24 pb-10 font-mono text-[11px] leading-[1.6] text-slate-300/80 backdrop-blur-[2px] xl:flex"
      >
        <div className="mb-4 flex items-center justify-between border-b border-cyan-glow/20 pb-2 text-[10px]">
          <span className="border-b border-cyan-glow pb-1 font-semibold text-cyan-glow">
            Console.log
          </span>
          <span className="text-slate-500">live</span>
        </div>

        {/* Dot-matrix banner */}
        <div className="mb-5 space-y-[3px] text-[8px] leading-none tracking-[0.2em] text-cyan-glow/90">
          {DOT_MATRIX.map((row, idx) => (
            <div key={idx}>{row}</div>
          ))}
        </div>

        {/* Numbered live-typing code block */}
        <div className="flex-1 overflow-hidden">
          {typedLines.map((line, i) => {
            const isComment = line.trim().startsWith('//');
            const isAccent =
              line.includes('pramanix') ||
              line.includes('proof') ||
              line.includes('validate') ||
              line.includes('autonomous');
            return (
              <div key={i} className="flex gap-3">
                <span className="w-5 shrink-0 select-none text-right text-[10px] text-slate-600 tabular-nums">
                  {String(i + 1).padStart(3, '0')}
                </span>
                <span
                  className={
                    isComment
                      ? 'text-slate-500'
                      : line.includes('turn_red')
                        ? 'text-coral-reticle'
                        : isAccent
                          ? 'text-cyan-glow'
                          : 'text-slate-300'
                  }
                >
                  {line || '\u00A0'}
                  {i === typedLines.length - 1 && (
                    <span className="animate-cursor ml-0.5 inline-block h-3 w-1.5 bg-cyan-glow align-middle" />
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </aside>

      {/* Top architectural copy row (exact Ethiack composition: big green headline left, copy + buttons right) */}
      <div className="relative z-10 mx-auto mt-8 w-full max-w-[1440px] px-6 pt-8 pb-20 lg:mt-12 lg:px-14 xl:pr-[320px]">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="max-w-xl font-display text-[clamp(2.75rem,5.4vw,4.7rem)] font-medium leading-[1.03] tracking-[-0.03em] text-cyan-glow">
              <span className="block overflow-hidden pb-1">
                <span className="hero-reveal-line block">AI Offensive Security.</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-reveal-line block text-[#7FFAD2]">Proven, Continuous.</span>
              </span>
            </h1>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5 lg:pt-2">
            <p className="hero-fade-in max-w-[46ch] text-[15px] leading-[1.65] text-slate-200/95 lg:text-base">
              Annual audits give you a static snapshot. PramanixLabs continuously validates live
              exposure across <strong className="font-semibold text-white">Pramanix AI</strong> and{' '}
              <strong className="font-semibold text-white">KavachScan</strong>—delivering proof of
              what matters first.
            </p>

            <div className="hero-fade-in flex flex-wrap items-center gap-3.5">
              <Magnetic strength={0.22}>
                <SplitButton
                  label="Start Free Trial"
                  icon="plus"
                  variant="accent"
                  cursorLabel="START"
                  onClick={onOpenTrial}
                />
              </Magnetic>

              <Magnetic strength={0.18}>
                <SplitButton
                  label="Live Domain Check"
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

      {/* Live animated floating vulnerability alert tags drifting over the cityscape */}
      <div
        className="pointer-events-none relative z-10 hidden h-36 w-full sm:block lg:h-44"
        aria-hidden="true"
      >
        <AnimatePresence>
          {visibleAlerts.map((tag) => {
            const isPatched = tag.patchedAfter && cycle % 2 === 0;
            return (
              <motion.div
                key={`${tag.id}-${isPatched ? 'ok' : 'alert'}`}
                initial={{ opacity: 0, y: 12, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.94 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{ left: tag.left, top: `calc(${tag.top} - 50%)` }}
                className={`absolute inline-flex items-center gap-2 rounded-[3px] px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider shadow-[0_8px_24px_rgba(0,0,0,0.55)] ${
                  isPatched
                    ? 'border border-cyan-glow/60 bg-cyan-glow/95 text-obsidian'
                    : 'border border-[#ff5b6e]/80 bg-[#dc2638] text-white'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isPatched ? 'bg-obsidian' : 'animate-pulse bg-white'
                  }`}
                />
                <span>{isPatched ? `${tag.label} · VERIFIED` : tag.label}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Bottom animated dithered pixel-mosaic dissolve into obsidian */}
      <div className="relative z-10 w-full xl:pr-[290px]">
        <div
          className="pointer-events-none grid h-16 w-full sm:h-20"
          style={{
            gridTemplateColumns: `repeat(${MOSAIC_COLS}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${MOSAIC_ROWS}, minmax(0, 1fr))`,
          }}
          aria-hidden="true"
        >
          {mosaicBlocks.map((b) => {
            const shimmer = (b.col + b.row + cycle) % 13 === 0 ? 0.14 : 0;
            const active = b.seed < b.threshold + shimmer;
            const isSpark = b.row < 2 && (b.col * 7 + cycle * 3) % 41 === 0;
            return (
              <div
                key={`${b.row}-${b.col}`}
                className="transition-opacity duration-700"
                style={{
                  backgroundColor: isSpark ? 'rgba(16, 229, 165, 0.55)' : '#06090B',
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
