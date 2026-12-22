import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Magnetic } from './motion/Magnetic';
import { PRAMANIX_PRODUCTS } from '../data/content';
import type { SurfaceTheme } from '../utils/logic';

interface NavbarProps {
  theme: SurfaceTheme;
  onOpenBooking: (presetPlan?: string) => void;
  onOpenTrial: () => void;
  onOpenExposureCheck: () => void;
  onOpenInbox: () => void;
}

const NAV_LINKS = [
  { href: '#ai-core', label: 'AI Core', index: '01' },
  { href: '#ecosystem', label: 'Metrics', index: '02' },
  { href: '#pillars', label: 'Lifecycle', index: '03' },
  { href: '#products', label: 'Products', index: '04' },
  { href: '#pricing', label: 'Plans', index: '05' },
  { href: '#cases', label: 'Impact', index: '06' },
  { href: '#faq', label: 'FAQ', index: '07' },
];

export function Navbar({
  theme,
  onOpenBooking,
  onOpenTrial,
  onOpenExposureCheck,
  onOpenInbox,
}: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const isLight = theme === 'light';

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(ratio);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-4 sm:top-4 sm:px-6">
        <div
          data-nav-state={theme}
          className={`pointer-events-auto relative mx-auto flex h-13 max-w-[1140px] items-center justify-between gap-2 overflow-hidden rounded-full border pl-4 pr-1.5 backdrop-blur-md transition-colors duration-300 sm:gap-4 sm:pl-5 sm:pr-2 ${
            isLight
              ? 'border-cyan-glow/30 bg-obsidian/94 text-cyan-ice shadow-[0_14px_38px_rgba(8,10,15,0.28)]'
              : 'border-obsidian/10 bg-cyan-ice/94 text-obsidian shadow-[0_14px_38px_rgba(0,0,0,0.45)]'
          }`}
        >
          <a
            href="#top"
            className={`flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-base font-semibold tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow sm:text-lg ${
              isLight ? 'text-white' : 'text-obsidian'
            }`}
          >
            <BrandMark className="h-5 w-5" color={isLight ? '#10E5A5' : '#0A6E57'} />
            <span>PramanixLabs</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`shrink-0 whitespace-nowrap font-mono text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow ${
                  isLight
                    ? 'text-slate-300 hover:text-cyan-glow'
                    : 'text-obsidian/70 hover:text-[#0A6E57]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Magnetic strength={0.18} className="hidden sm:inline-block">
              <button
                type="button"
                onClick={() => onOpenBooking('Pramanix AI Suite')}
                className={`inline-flex h-9 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border px-4 font-mono text-[11px] font-semibold transition-colors ${
                  isLight
                    ? 'border-cyan-glow/40 text-cyan-glow hover:bg-cyan-glow/15'
                    : 'border-obsidian/20 text-obsidian hover:bg-obsidian/10'
                }`}
              >
                Book Demo
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open full-screen menu"
              aria-expanded={menuOpen}
              aria-controls="fullscreen-nav-overlay"
              data-cursor="MENU"
              className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 font-mono text-[11px] font-bold tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow ${
                isLight
                  ? 'bg-cyan-glow text-obsidian hover:bg-white'
                  : 'bg-obsidian text-cyan-ice hover:bg-[#0A6E57] hover:text-white'
              }`}
            >
              <span>MENU</span>
              <span
                className={`h-1.5 w-1.5 rounded-full ${isLight ? 'bg-obsidian' : 'bg-cyan-glow'}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Integrated scroll progress line along bottom edge of pill */}
          <div className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] overflow-hidden rounded-full">
            <div
              className="h-full origin-left transition-transform duration-150"
              style={{
                backgroundColor: isLight ? '#10E5A5' : '#0A6E57',
                transform: `scaleX(${scrollProgress})`,
              }}
            />
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="fullscreen-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
            initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.96 }}
            animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
            exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.92 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[90] flex flex-col justify-between overflow-y-auto bg-obsidian px-6 py-6 text-white sm:px-10 sm:py-8"
          >
            <div className="crt-vertical-scanlines pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full bg-cyan-glow/15 blur-[120px]"
              aria-hidden="true"
            />

            {/* Overlay top bar */}
            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BrandMark className="h-6 w-6" color="#10E5A5" />
                <span className="font-display text-lg font-semibold tracking-tight text-white">
                  PramanixLabs
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close full-screen menu"
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-cyan-glow/40 bg-obsidian-soft px-5 font-mono text-xs font-semibold text-cyan-ice transition-colors hover:bg-cyan-glow hover:text-obsidian"
              >
                <span>CLOSE</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Center grid: primary pixel navigation + ecosystem quick links */}
            <div className="relative z-10 mx-auto my-10 grid w-full max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12">
              <nav aria-label="Full screen navigation" className="lg:col-span-7">
                <ul className="space-y-1.5">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + idx * 0.04, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-baseline gap-4 border-b border-obsidian-border/70 py-2.5 transition-colors hover:border-cyan-glow/60"
                      >
                        <span className="font-mono text-xs text-cyan-glow">{link.index}</span>
                        <span className="font-pixel text-[clamp(1.6rem,4vw,3.15rem)] font-bold uppercase tracking-tight text-white transition-transform duration-200 group-hover:translate-x-2 group-hover:text-cyan-glow">
                          {link.label}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="flex flex-col justify-between gap-8 lg:col-span-5">
                <div>
                  <p className="mb-4 font-mono text-xs text-slate-muted">Project Portfolio</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {PRAMANIX_PRODUCTS.map((p) => (
                      <a
                        key={p.id}
                        href="#products"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between rounded-lg border border-obsidian-border bg-obsidian-card/90 px-4 py-3 text-sm text-slate-200 transition-colors hover:border-cyan-glow/60 hover:text-white"
                      >
                        <span>{p.name}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-cyan-glow" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="font-mono text-xs text-slate-muted">Direct Actions</p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenTrial();
                      }}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-cyan-glow px-5 font-mono text-xs font-semibold text-obsidian hover:bg-white"
                    >
                      <span>Start Free Trial</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenExposureCheck();
                      }}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-cyan-glow/45 px-5 font-mono text-xs font-semibold text-cyan-ice hover:bg-cyan-glow/15"
                    >
                      <span>Live Domain Check</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenInbox();
                      }}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-obsidian-border px-5 font-mono text-xs font-semibold text-slate-300 hover:border-cyan-glow/50 hover:text-cyan-glow"
                    >
                      <span>Admin Inbox</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-obsidian-border/70 pt-5 font-mono text-[11px] text-slate-muted">
              <span>pramanix.route(all_systems);</span>
              <span>ISO 27001 · SOC 2 Ready</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
