import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { FOOTER_CODE_BLOCKS } from '../data/content';
import { BrandMark } from './BrandMark';
import { Magnetic } from './motion/Magnetic';
import { SplitButton } from './SplitButton';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CorridorFooterSectionProps {
  onOpenTrial: () => void;
  onOpenBooking: (presetPlan?: string) => void;
  onOpenLegal: (doc: 'terms' | 'privacy' | 'security') => void;
  onOpenInbox: () => void;
}

function useLiveTyping(fullText: string, speedMs = 34) {
  const initialLen = Math.floor(fullText.length * 0.62);
  const [len, setLen] = useState(initialLen);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setLen(fullText.length);
      return;
    }

    let current = initialLen;
    let direction: 'type' | 'pause' = 'type';
    let pauseCount = 0;

    const id = window.setInterval(() => {
      if (direction === 'type') {
        current += 2;
        if (current >= fullText.length) {
          current = fullText.length;
          direction = 'pause';
          pauseCount = 0;
        }
        setLen(current);
      } else {
        pauseCount += 1;
        if (pauseCount > 85) {
          current = Math.floor(fullText.length * 0.25);
          direction = 'type';
        }
      }
    }, speedMs);

    return () => window.clearInterval(id);
  }, [fullText, speedMs, initialLen]);

  return fullText.slice(0, len);
}

export function CorridorFooterSection({
  onOpenTrial,
  onOpenBooking,
  onOpenLegal,
  onOpenInbox,
}: CorridorFooterSectionProps) {
  const footerWrapRef = useRef<HTMLDivElement | null>(null);
  const leftCode = useLiveTyping(FOOTER_CODE_BLOCKS.left, 42);
  const rightCode = useLiveTyping(FOOTER_CODE_BLOCKS.right, 48);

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
      {/* Pre-footer dark section with tilted floating code pill */}
      <div
        data-nav-theme="dark"
        className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 pt-24 pb-16 text-center lg:px-10"
      >
        <div
          className="holo-beam-card holo-beam-always mb-6 inline-flex rotate-1 items-center gap-1 rounded-sm border border-cyan-glow/40 bg-obsidian-soft px-4 py-2 font-mono text-xs font-medium text-cyan-glow shadow-xl sm:text-sm"
          aria-hidden="true"
        >
          <span>signup(datetime.now());</span>
          <span className="animate-cursor inline-block h-3.5 w-2 bg-cyan-glow" />
        </div>

        <h2 className="max-w-2xl text-balance font-display text-[clamp(2.2rem,4.5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white">
          Validate and ship before threats catch up.
        </h2>

        <div className="mt-9">
          <Magnetic strength={0.24}>
            <SplitButton
              label="signup(pramanixlabs);"
              icon="arrow"
              variant="accent"
              cursorLabel="SIGNUP"
              onClick={onOpenTrial}
            />
          </Magnetic>
        </div>
      </div>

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
            <pre className="hidden overflow-hidden rounded-lg border border-obsidian/15 bg-obsidian/95 px-3.5 py-4 font-mono text-[10px] leading-relaxed text-cyan-ice shadow-xl lg:col-span-3 lg:block xl:px-4 xl:text-[11px]">
              <code>
                {leftCode}
                <span className="animate-cursor ml-0.5 inline-block h-3.5 w-2 bg-cyan-glow align-middle" />
              </code>
            </pre>

            <div className="relative flex flex-col items-center text-center lg:col-span-6">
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

              <h2 className="relative z-10 font-pixel text-[clamp(2.25rem,5vw,4.35rem)] font-bold uppercase leading-[1.02] tracking-tight text-obsidian">
                <span className="block">ACTIVATE</span>
                <span className="block text-[#0A6E57]">PRAMANIX</span>
                <span className="block">AI</span>
              </h2>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Magnetic strength={0.22}>
                  <SplitButton
                    label="Start Free Trial"
                    icon="plus"
                    variant="dark"
                    cursorLabel="START"
                    onClick={onOpenTrial}
                  />
                </Magnetic>
                <Magnetic strength={0.2}>
                  <SplitButton
                    label="Pramanix Support"
                    icon="arrow"
                    variant="light"
                    cursorLabel="TALK"
                    onClick={() => onOpenBooking('Pramanix Support')}
                  />
                </Magnetic>
              </div>
            </div>

            <pre className="hidden overflow-hidden rounded-lg border border-obsidian/15 bg-obsidian/95 px-3.5 py-4 font-mono text-[10px] leading-relaxed text-cyan-ice shadow-xl lg:col-span-3 lg:block xl:px-4 xl:text-[11px]">
              <code>
                {rightCode}
                <span className="animate-cursor ml-0.5 inline-block h-3.5 w-2 bg-cyan-glow align-middle" />
              </code>
            </pre>
          </div>

          {/* Structured Site Directory */}
          <div className="mt-10 grid grid-cols-2 gap-8 border-t border-obsidian/15 pt-10 text-left sm:grid-cols-3 lg:grid-cols-4">
            <div className="col-span-2 sm:col-span-3 lg:col-span-1">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A6E57]">
                pramanixlabs.com
              </p>
              <p className="mt-2 max-w-[30ch] text-xs leading-relaxed text-obsidian/75">
                AI-native systems, continuous offensive security, and verifiable digital
                provenance engineered for modern teams.
              </p>
            </div>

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
                Platform
              </h3>
              <ul className="mt-3 space-y-2 text-xs font-semibold text-obsidian/85">
                <li>
                  <a href="#ai-core" className="hover:text-[#0A6E57] hover:underline">
                    AI Core
                  </a>
                </li>
                <li>
                  <a href="#ecosystem" className="hover:text-[#0A6E57] hover:underline">
                    Telemetry Metrics
                  </a>
                </li>
                <li>
                  <a href="#pillars" className="hover:text-[#0A6E57] hover:underline">
                    Build · Secure · Ship
                  </a>
                </li>
                <li>
                  <a href="#platform" className="hover:text-[#0A6E57] hover:underline">
                    Live Workspace
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#0A6E57] hover:underline">
                    Plans &amp; Pricing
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
                  <a href="#cases" className="hover:text-[#0A6E57] hover:underline">
                    Customer Impact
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
                <li>
                  <button
                    type="button"
                    onClick={onOpenInbox}
                    className="cursor-pointer hover:text-[#0A6E57] hover:underline"
                  >
                    Admin Inbox
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-obsidian/15 pt-6 text-xs font-semibold text-obsidian/75 sm:flex-row">
            <p>© 2026 PramanixLabs. All rights reserved.</p>
            <p className="font-mono text-[11px] text-obsidian/65">
              ISO 27001 · SOC 2 Type II Ready
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
