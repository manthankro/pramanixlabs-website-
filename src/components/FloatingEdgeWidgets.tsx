import { useEffect, useState } from 'react';
import { Github, Instagram, Linkedin, MessageSquare } from 'lucide-react';
import type { SurfaceTheme } from '../utils/logic';

interface FloatingEdgeWidgetsProps {
  theme: SurfaceTheme;
  onOpenSupport: () => void;
}

export function FloatingEdgeWidgets({
  theme,
  onOpenSupport,
}: FloatingEdgeWidgetsProps) {
  const isLight = theme === 'light';
  const [clearance, setClearance] = useState(false);

  useEffect(() => {
    const updateClearance = () => {
      const actions = document.getElementById('founder-actions');
      if (!actions) return setClearance(false);
      const bounds = actions.getBoundingClientRect();
      setClearance(bounds.top < window.innerHeight && bounds.bottom > window.innerHeight - 88);
    };
    updateClearance();
    window.addEventListener('scroll', updateClearance, { passive: true });
    window.addEventListener('resize', updateClearance);
    return () => {
      window.removeEventListener('scroll', updateClearance);
      window.removeEventListener('resize', updateClearance);
    };
  }, []);

  return (
    <>
      {/* Right edge: Pramanix Labs social channels */}
      <div
        aria-label="PramanixLabs social channels"
        className="fixed right-1.5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 xl:flex"
      >
        {[
          { label: 'Pramanix Labs on LinkedIn', href: 'https://www.linkedin.com/company/pramanix-labs/', icon: <Linkedin className="h-3.5 w-3.5" aria-hidden="true" /> },
          { label: 'Pramanix Labs on Instagram', href: 'https://www.instagram.com/pramanixlabs/', icon: <Instagram className="h-3.5 w-3.5" aria-hidden="true" /> },
          { label: 'Pramanix Labs on GitHub', href: 'https://github.com/manthankro', icon: <Github className="h-3.5 w-3.5" aria-hidden="true" /> },
        ].map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={item.label}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 hover:scale-110 ${
              isLight
                ? 'border-obsidian/20 bg-white/90 text-obsidian hover:bg-obsidian hover:text-white'
                : 'border-obsidian-border bg-obsidian/85 text-slate-300 hover:border-cyan-glow hover:bg-cyan-glow hover:text-obsidian'
            }`}
          >
            {item.icon}
          </a>
        ))}
      </div>

      {/* Bottom-left compact floating widget button */}
      <button
        data-floating-support
        type="button"
        onClick={onOpenSupport}
        data-cursor="TALK"
        title="Pramanix Support & Demo"
        aria-label="Open PramanixLabs support and demo request"
        aria-hidden={clearance}
        tabIndex={clearance ? -1 : 0}
        className={`fixed bottom-[calc(env(safe-area-inset-bottom)+24px)] right-[calc(env(safe-area-inset-right)+24px)] z-[55] inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 ${clearance ? 'pointer-events-none translate-y-2 opacity-0' : 'opacity-100'} ${
          isLight
            ? 'border-obsidian/20 bg-obsidian text-cyan-glow hover:bg-[#0A6E57] hover:text-white'
            : 'border-cyan-glow/45 bg-obsidian/92 text-cyan-glow hover:border-cyan-glow hover:bg-cyan-glow hover:text-obsidian'
        }`}
      >
        <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>
    </>
  );
}
