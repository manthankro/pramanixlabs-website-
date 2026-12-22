import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PixelScannerHeading } from './motion/PixelScannerHeading';
import { ScrollVelocitySkew } from './motion/ScrollVelocitySkew';
import { stepOdometerIndex } from '../utils/logic';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function FallingCoinsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 320;
    const height = 180;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const coins = Array.from({ length: 16 }, (_, i) => ({
      x: 18 + (i * 19) % (width - 36),
      y: (i * 37) % height,
      size: 7 + (i % 3) * 3,
      speed: 0.45 + (i % 4) * 0.25,
      color: i % 3 === 0 ? '#10E5A5' : i % 3 === 1 ? '#06090B' : '#22D3EE',
    }));

    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const c of coins) {
        if (!prefersReduced) {
          c.y += c.speed;
          if (c.y > height + c.size) c.y = -c.size;
        }
        ctx.fillStyle = c.color;
        ctx.globalAlpha = c.color === '#06090B' ? 0.16 : 0.72;
        ctx.fillRect(Math.round(c.x), Math.round(c.y), c.size, c.size);
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 0.35;
        ctx.fillRect(Math.round(c.x) + 2, Math.round(c.y) + 2, 2, 2);
      }
      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="falling-coins-canvas"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      aria-hidden="true"
    />
  );
}

const DONUT_COLS = 12;
const DONUT_ROWS = 6;
const ODOMETER_DIGITS = ['99.7', '99.4', '99.1', '98.9', '98.6'];

export function EcosystemStatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [odomIdx, setOdomIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setOdomIdx((prev) => stepOdometerIndex(prev, ODOMETER_DIGITS.length, 1));
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.stat-bento-card', {
          y: 36,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      data-nav-theme="light"
      className="bg-gradient-to-b from-cyan-ice via-[#e7eeec] to-obsidian py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <PixelScannerHeading barColor="#0A6E57">
            <p className="mb-3 font-mono text-xs font-medium text-obsidian/65">
              Ecosystem telemetry
            </p>
            <h2 className="max-w-2xl text-balance font-display text-[clamp(2rem,3.8vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.025em] text-obsidian">
              Measured velocity across every PramanixLabs platform.
            </h2>
          </PixelScannerHeading>
          <p className="max-w-[44ch] text-sm leading-relaxed text-obsidian/75">
            Portfolio overview across Sentinel, Trace, Blackbox, Kavach Scan, Second Life ID,
            Relic, Restovra, and Pramanix AI.
          </p>
        </div>

        {/* 5 Signature Animated Bento Stat Cards with subtle executive scroll-velocity skew */}
        <ScrollVelocitySkew maxSkew={0.6}>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1: Glowing orb sliced by horizontal scan-lines (>80%) */}
          <div className="stat-bento-card relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-obsidian/10 bg-white p-8 md:col-span-5">
            {/* Sliced glowing cobalt-teal orb */}
            <div
              className="pointer-events-none absolute -right-10 -bottom-10 h-56 w-56"
              aria-hidden="true"
            >
              <div className="animate-orb h-full w-full rounded-full bg-gradient-to-tr from-[#0A6E57] via-cyan-glow to-emerald-pillar blur-md" />
              <div className="scanline-horizontal absolute inset-0 rounded-full opacity-55" />
            </div>

            <div className="relative z-10">
              <p className="text-sm font-semibold text-obsidian">Faster remediation &amp; ship time</p>
              <p className="mt-1 text-xs text-obsidian/60">Pramanix AI workflow synthesis</p>
            </div>

            <div className="relative z-10 mt-10 font-pixel text-[clamp(2.8rem,5vw,4.4rem)] font-bold leading-none text-obsidian">
              &gt;80%
            </div>
          </div>

          {/* Card 2: Left-edge vertical ruler + scrolling odometer pixel numbers (99.4%) */}
          <div className="stat-bento-card holo-beam-card relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-obsidian-border bg-obsidian p-8 pl-14 text-white md:col-span-7">
            {/* Shimmering diagonal energy sheen */}
            <div
              className="animate-energy-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-cyan-glow/12 to-transparent"
              aria-hidden="true"
            />
            {/* Left-edge vertical ruler */}
            <div
              className="pointer-events-none absolute inset-y-4 left-3 flex flex-col justify-between"
              aria-hidden="true"
            >
              {Array.from({ length: 18 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[1px] bg-cyan-glow/45"
                  style={{ width: i % 5 === 0 ? '18px' : '9px' }}
                />
              ))}
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  Verified KavachScan finding accuracy
                </p>
                <p className="mt-1 text-xs text-slate-muted">
                  Proof-backed checks eliminate speculative noise
                </p>
              </div>
              <span className="font-mono text-xs text-cyan-glow">SIGNAL</span>
            </div>

            {/* Scrolling odometer pixel readout */}
            <div className="mt-8 flex items-center gap-2 overflow-hidden">
              <div className="relative h-[84px] overflow-hidden">
                <div
                  className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ transform: `translateY(-${odomIdx * 84}px)` }}
                >
                  {ODOMETER_DIGITS.map((val) => (
                    <div
                      key={val}
                      className="flex h-[84px] items-center font-pixel text-[clamp(2.5rem,4.5vw,3.85rem)] font-bold leading-none tracking-tight text-cyan-glow"
                    >
                      {val}
                    </div>
                  ))}
                </div>
              </div>
              <span className="font-pixel text-3xl text-cyan-ice sm:text-4xl">%</span>
            </div>
          </div>

          {/* Card 3: Concentric sonar arcs + floating orbit dots (30x) */}
          <div className="stat-bento-card relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-xl border border-obsidian-border bg-obsidian-soft p-8 text-white md:col-span-4">
            {/* Concentric sonar rings */}
            <div
              className="pointer-events-none absolute -right-12 -bottom-12 h-60 w-60"
              aria-hidden="true"
            >
              <div className="absolute inset-0 rounded-full border border-cyan-glow/20" />
              <div className="absolute inset-6 rounded-full border border-cyan-glow/30" />
              <div className="absolute inset-12 rounded-full border border-cyan-glow/40" />
              <div className="animate-sonar absolute inset-4 rounded-full border border-cyan-glow/60" />
              {/* Live spinning conic radar sweep beam */}
              <div
                className="animate-radar-spin absolute inset-0 rounded-full opacity-55"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 0deg 285deg, rgba(16,229,165,0.42) 358deg, transparent 360deg)',
                }}
              />
              <div
                className="absolute left-8 top-10 h-2 w-2 rounded-full bg-cyan-glow"
                style={{ animation: 'floatDot 3.2s ease-in-out infinite' }}
              />
              <div
                className="absolute right-16 top-16 h-2 w-2 rounded-full bg-indigo-shader"
                style={{ animation: 'floatDot 4.1s ease-in-out infinite reverse' }}
              />
              <div
                className="absolute bottom-14 left-16 h-1.5 w-1.5 rounded-full bg-cyan-ice"
                style={{ animation: 'floatDot 2.8s ease-in-out infinite' }}
              />
            </div>

            <div className="relative z-10">
              <p className="text-sm font-semibold text-white">Faster than manual audits</p>
              <p className="mt-1 text-xs text-slate-muted">Automated exploit chain execution</p>
            </div>

            <div className="relative z-10 mt-12">
              <div className="font-pixel text-[clamp(2.8rem,4.5vw,4rem)] font-bold leading-none text-cyan-glow">
                30×
              </div>
              <p className="mt-2 text-xs text-slate-300">
                Thousands of attack scenarios validated in minutes
              </p>
            </div>
          </div>

          {/* Card 4: Falling pixel coins canvas (+150K) */}
          <div className="stat-bento-card relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-xl border border-obsidian/10 bg-cyan-ice p-8 text-obsidian md:col-span-4">
            <FallingCoinsCanvas />

            <div className="relative z-10">
              <p className="text-sm font-semibold text-obsidian">
                Sealed records &amp; audit proofs
              </p>
              <p className="mt-1 text-xs text-obsidian/70">Provenance &amp; recovery evidence focus</p>
            </div>

            <div className="relative z-10 mt-12">
              <div className="font-pixel text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-none text-obsidian">
                312K+
              </div>
              <p className="mt-2 text-xs font-medium text-obsidian/75">
                Timestamped Merkle-verified artifacts
              </p>
            </div>
          </div>

          {/* Card 5: 12x6 matrix of donut nodes (120K+) */}
          <div className="stat-bento-card relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-xl border border-cyan-glow/25 bg-[#e3ebe8] p-8 text-obsidian md:col-span-4">
            <div className="relative z-10">
              <p className="text-sm font-semibold text-obsidian">
                Security, identity &amp; recovery
              </p>
              <p className="mt-1 text-xs text-obsidian/75">Kavach Scan · Second Life ID · Restovra</p>
            </div>

            {/* 12x6 matrix of donut nodes */}
            <div
              className="my-5 grid gap-1.5"
              style={{
                gridTemplateColumns: `repeat(${DONUT_COLS}, minmax(0, 1fr))`,
              }}
              aria-hidden="true"
            >
              {Array.from({ length: DONUT_COLS * DONUT_ROWS }).map((_, idx) => {
                const isActive = (idx * 7 + Math.floor(idx / DONUT_COLS)) % 5 !== 0;
                const delay = ((idx * 13) % 19) * 0.16;
                return (
                  <div
                    key={idx}
                    className={`mx-auto h-3 w-3 rounded-full border-[2.5px] transition-opacity ${
                      isActive
                        ? 'border-obsidian'
                        : 'border-obsidian/25'
                    }`}
                    style={
                      isActive
                        ? { animation: `nodeBlink 3.2s ease-in-out ${delay}s infinite` }
                        : undefined
                    }
                  />
                );
              })}
            </div>

            <div className="relative z-10 font-pixel text-[clamp(2.4rem,3.6vw,3.25rem)] font-bold leading-none text-obsidian">
              124.8K
            </div>
          </div>
          </div>
        </ScrollVelocitySkew>
      </div>
    </section>
  );
}
