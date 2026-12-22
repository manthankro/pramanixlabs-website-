import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Cpu } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/content';
import { SplitButton } from './SplitButton';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface MeetCoreSectionProps {
  onOpenInspector: () => void;
}

const TILE_LETTERS = ['P', 'R', 'A', 'M', 'A', 'N', 'I', 'X', 'A', 'I', 'C', 'O'];

export function MeetCoreSection({ onOpenInspector }: MeetCoreSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('.meet-core-pill', {
          x: 42,
          rotate: 1.5,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap.from('.core-tile', {
          scale: 0.82,
          y: 22,
          duration: 0.55,
          stagger: { amount: 0.32, from: 'center' },
          ease: 'back.out(1.7)',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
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
      id="ai-core"
      ref={sectionRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
        setTilt({ rx, ry });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      data-nav-theme="light"
      className="group/core relative scroll-mt-20 overflow-x-clip bg-cyan-ice py-24 text-obsidian lg:py-32"
    >
      {/* Tilted dark monospace code pill drifting subtly on scroll */}
      <div
        className="meet-core-pill pointer-events-none absolute left-6 -top-4 z-20 inline-flex -rotate-2 items-center gap-1 rounded-sm border border-cyan-glow/35 bg-obsidian px-4 py-2 font-mono text-xs font-medium text-cyan-glow shadow-xl will-change-transform sm:left-14 xl:left-20 sm:text-sm"
        aria-hidden="true"
      >
        <span>pramanix.meet(ai_core);</span>
        <span className="animate-cursor inline-block h-3.5 w-2 bg-cyan-glow" />
      </div>

      {/* Subtle vertical scan-lines over light architectural grid */}
      <div className="crt-vertical-scanlines-light pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-14 xl:px-20">
        <div className="mb-10 flex flex-wrap items-center justify-end gap-6">
          <SplitButton
            label="Inspect Core Architecture"
            icon="plus"
            variant="dark"
            onClick={onOpenInspector}
          />
        </div>

        {/* 6-column rounded tile grid with 3D visor silhouette behind */}
        <div
          className="relative mx-auto overflow-hidden rounded-xl border border-obsidian/15 bg-cyan-ice/60 p-4 sm:p-6"
          style={{ perspective: '1200px' }}
        >
          {/* Rotating cyber orbital rings framing the monolith */}
          <div
            className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
            aria-hidden="true"
          >
            <div className="animate-orbit-slow h-[420px] w-[420px] rounded-full border-2 border-dashed border-[#0A6E57]/45 sm:h-[540px] sm:w-[540px]" />
            <div className="animate-orbit-reverse absolute h-[320px] w-[320px] rounded-full border border-cyan-glow/60 sm:h-[410px] sm:w-[410px]" />
          </div>

          {/* 3D Visor / Monolith Silhouette behind tiles */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(10px)`,
            }}
            aria-hidden="true"
          >
            <div className="relative h-[88%] w-[62%] max-w-[520px] overflow-hidden rounded-2xl bg-obsidian/90 shadow-2xl">
              {!imgFailed ? (
                <>
                  <img
                    src={MEDIA_ASSETS.engineMonolith}
                    alt=""
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover/core:scale-105"
                  />
                  {/* Subtle emerald shift hover distortion overlay */}
                  <img
                    src={MEDIA_ASSETS.engineMonolith}
                    alt=""
                    referrerPolicy="no-referrer"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 mix-blend-screen transition-all duration-300 group-hover/core:translate-x-2 group-hover/core:opacity-30"
                    style={{ filter: 'hue-rotate(18deg) saturate(1.4)' }}
                  />
                </>
              ) : (
                <div className="flex h-full w-full items-center justify-center text-cyan-glow/30">
                  <Cpu className="h-24 w-24" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-glow/22 via-transparent to-emerald-pillar/22" />
            </div>
          </div>

          {/* 6-column rounded tile grid overlay */}
          <div className="relative z-10 grid grid-cols-3 gap-2.5 sm:grid-cols-6 sm:gap-3.5">
            {TILE_LETTERS.map((letter, idx) => {
              const isGlitch = letter === 'C' && idx === 10;
              return (
                <div
                  key={`${letter}-${idx}`}
                  className="core-tile flex aspect-square items-center justify-center rounded-xl border border-obsidian/10 bg-cyan-ice/45 backdrop-blur-[2px] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-cyan-glow/70 hover:bg-white/85 hover:shadow-[0_12px_28px_rgba(16,229,165,0.22)]"
                >
                  <span
                    className={`font-pixel text-[clamp(2rem,4vw,3.5rem)] font-bold leading-none ${
                      isGlitch ? 'chroma-glitch text-obsidian' : 'text-obsidian/85'
                    }`}
                  >
                    {letter}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Descriptive footer row */}
        <div className="mt-10 grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.03em] text-obsidian">
              Meet the Pramanix AI Core.
            </h2>
          </div>
          <p className="max-w-[54ch] text-sm leading-relaxed text-obsidian/80 md:col-span-5 md:text-base">
            Focused software initiatives spanning Kavach Scan website security, Sentinel AI agent
            policy control, Restovra backup recovery assurance, Second Life ID, Relic, Trace,
            Blackbox, and the Pramanix AI engineering workspace.
          </p>
        </div>
      </div>
    </section>
  );
}
