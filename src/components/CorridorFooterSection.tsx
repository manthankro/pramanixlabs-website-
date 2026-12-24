import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { BrandMark } from './BrandMark';
import { Magnetic } from './motion/Magnetic';
import { SplitButton } from './SplitButton';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CorridorFooterSectionProps {
  onOpenBooking: (presetPlan?: string) => void;
  onOpenLegal: (doc: 'terms' | 'privacy' | 'security') => void;
  onOpenInbox: () => void;
}

export function CorridorFooterSection({
  onOpenBooking,
  onOpenLegal,
  onOpenInbox,
}: CorridorFooterSectionProps) {
  const footerWrapRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const rects = gsap.utils.toArray<SVGRectElement>('.corridor-draw-rect');
        rects.forEach((rect) => {
          const perim = rect.getTotalLength();
          gsap.set(rect, { strokeDasharray: perim, strokeDashoffset: perim });
        });
        gsap.to(rects, {
          strokeDashoffset: 0,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: 'footer',
            start: 'top 92%',
            end: 'center center',
            scrub: 0.7,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: footerWrapRef }
  );

  return (
    <div ref={footerWrapRef} className="relative overflow-x-clip bg-obsidian">
      {/* Wide staggered vertical scan-line gradient curtain transitioning obsidian -> emerald -> mineral-silver */}
      <div
        className="pointer-events-none flex h-32 w-full items-end gap-[2px] bg-obsidian"
        aria-hidden="true"
      >
        {Array.from({ length: 24 }).map((_, i) => {
          const pct = 52 + ((i * 19) % 48);
          const alpha = 0.28 + ((i * 13) % 5) * 0.14;
          return (
            <div
              key={i}
              className="animate-curtain-bar flex-1"
              style={{
                height: `${pct}%`,
                animationDelay: `${(i * 0.18) % 2.4}s`,
                background: `linear-gradient(to bottom, #06090B 0%, rgba(16,229,165,${alpha.toFixed(
                  2
                )}) 50%, #E5ECE9 100%)`,
              }}
            />
          );
        })}
      </div>

      {/* Bright Architectural Mineral-Silver 3D Wireframe Perspective Tunnel Footer */}
      <footer
        data-nav-theme="light"
        className="relative overflow-hidden bg-cyan-bright text-obsidian"
      >
        {/* SVG Path-Drawn 3D wireframe perspective tunnel */}
        <svg
          viewBox="0 0 1440 620"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {/* Main corner vanishing rays */}
          <line x1="0" y1="0" x2="540" y2="210" stroke="#06090B" strokeOpacity="0.16" strokeWidth="1.2" />
          <line x1="1440" y1="0" x2="900" y2="210" stroke="#06090B" strokeOpacity="0.16" strokeWidth="1.2" />
          <line x1="0" y1="620" x2="540" y2="410" stroke="#06090B" strokeOpacity="0.16" strokeWidth="1.2" />
          <line x1="1440" y1="620" x2="900" y2="410" stroke="#06090B" strokeOpacity="0.16" strokeWidth="1.2" />

          {/* Intermediate tunnel rays for rich depth */}
          {[360, 720, 1080].map((x) => (
            <g key={x}>
              <line
                x1={x}
                y1="0"
                x2={540 + (x / 1440) * 360}
                y2="210"
                stroke="#0A6E57"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
              <line
                x1={x}
                y1="620"
                x2={540 + (x / 1440) * 360}
                y2="410"
                stroke="#0A6E57"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
            </g>
          ))}
          {[155, 310, 465].map((y) => (
            <g key={y}>
              <line
                x1="0"
                y1={y}
                x2="540"
                y2={210 + (y / 620) * 200}
                stroke="#0A6E57"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
              <line
                x1="1440"
                y1={y}
                x2="900"
                y2={210 + (y / 620) * 200}
                stroke="#0A6E57"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
            </g>
          ))}

          {[
            { x: 140, y: 55, w: 1160, h: 510, o: 0.16 },
            { x: 270, y: 105, w: 900, h: 410, o: 0.2 },
            { x: 400, y: 155, w: 640, h: 310, o: 0.24 },
            { x: 540, y: 210, w: 360, h: 200, o: 0.3 },
          ].map((r, i) => (
            <rect
              key={i}
              x={r.x}
              y={r.y}
              width={r.w}
              height={r.h}
              stroke="#0A6E57"
              strokeOpacity={r.o}
              strokeWidth="1.2"
              className="corridor-draw-rect"
            />
          ))}

          {/* Infinite rushing 3D tunnel depth rings emerging from vanishing point */}
          {[0, 1.04, 2.08, 3.12, 4.16].map((delay) => (
            <rect
              key={`rush-${delay}`}
              x="120"
              y="40"
              width="1200"
              height="540"
              stroke="#0A6E57"
              strokeWidth="2"
              style={{ animationDelay: `${delay}s` }}
              className="animate-tunnel-ring"
            />
          ))}
        </svg>

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 lg:px-16 lg:py-24 xl:px-20">
          <div className="grid grid-cols-1 items-start gap-8 pb-12 lg:grid-cols-12">
            <div className="relative flex flex-col items-center text-center lg:col-span-12">
              {/* Rotating holographic reticle halo behind giant footer headline */}
              <div
                aria-hidden="true"
                className="animate-orbit-slow pointer-events-none absolute -top-10 h-64 w-64 rounded-full border border-dashed border-[#0A6E57]/30 sm:h-80 sm:w-80"
              />
              <div className="relative z-10 mb-5 flex items-center gap-2.5">
                <BrandMark className="h-8 w-8" color="#0A6E57" />
                <span className="font-display text-xl font-bold tracking-tight text-obsidian">
                  PramanixLabs
                </span>
              </div>

              <h2 className="relative z-10 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-obsidian">
                <span className="block">Let’s build</span>
                <span className="block text-[#0A6E57]">something useful.</span>
              </h2>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Magnetic strength={0.22}>
                  <SplitButton
                    label="Discuss a project"
                    icon="plus"
                    variant="dark"
                    cursorLabel="START"
                    onClick={() => onOpenBooking('Custom project inquiry')}
                  />
                </Magnetic>
                <Magnetic strength={0.2}>
                  <SplitButton
                    label="Explore projects"
                    icon="arrow"
                    variant="light"
                    cursorLabel="VIEW"
                    onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                  />
                </Magnetic>
              </div>
            </div>

          </div>

          {/* Structured Site Directory */}
          <div className="mb-8 flex items-center gap-3 border-t border-obsidian/15 pt-8">
            <BrandMark className="h-9 w-9" color="#0A6E57" />
            <div><p className="font-display text-base font-semibold">Pramanix Labs</p><p className="mt-0.5 text-xs text-obsidian/60">Independent product &amp; software studio</p></div>
          </div>
          <div className="grid grid-cols-1 gap-8 text-left sm:grid-cols-3">
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-obsidian/60">
                Projects
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-semibold text-obsidian/85">
                <li>
                  <a href="#products" className="hover:text-[#0A6E57] hover:underline">
                    Kavach Scan
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#0A6E57] hover:underline">
                    Pramanix AI
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#0A6E57] hover:underline">
                    Second Life ID
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#0A6E57] hover:underline">
                    Relic
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#0A6E57] hover:underline">
                    Restovra
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#0A6E57] hover:underline">
                    Sentinel
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#0A6E57] hover:underline">
                    Trace
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#0A6E57] hover:underline">
                    Blackbox
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-obsidian/60">
                Explore
              </h3>
              <ul className="mt-3 space-y-2 text-xs font-semibold text-obsidian/85">
                <li>
                  <a href="#services" className="hover:text-[#0A6E57] hover:underline">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-[#0A6E57] hover:underline">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#founder" className="hover:text-[#0A6E57] hover:underline">
                    About the founder
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#0A6E57] hover:underline">
                    Work with us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-obsidian/60">
                Company &amp; Legal
              </h3>
              <ul className="mt-3 space-y-2 text-xs font-semibold text-obsidian/85">
                <li>
                  <a href="https://www.linkedin.com/company/pramanix-labs/" target="_blank" rel="noreferrer" className="hover:text-[#0A6E57] hover:underline">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#0A6E57] hover:underline">
                    FAQ
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="cursor-pointer hover:text-[#0A6E57] hover:underline"
                  >
                    Terms of Service
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="cursor-pointer hover:text-[#0A6E57] hover:underline"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('security')}
                    className="cursor-pointer hover:text-[#0A6E57] hover:underline"
                  >
                    Security Policy
                  </button>
                </li>
              </ul>
              <button type="button" onClick={onOpenInbox} className="mt-4 border-t border-obsidian/10 pt-3 text-xs font-medium text-obsidian/55 transition-colors hover:text-[#0A6E57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6E57]">Admin Inbox</button>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-obsidian/15 pt-6 text-xs font-semibold text-obsidian/75 sm:flex-row">
            <p>© 2026 Pramanix Labs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
