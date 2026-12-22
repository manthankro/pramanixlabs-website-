import { Github, Linkedin, MessageSquare, ShieldCheck, Youtube } from 'lucide-react';
import type { SurfaceTheme } from '../utils/logic';

interface FloatingEdgeWidgetsProps {
  theme: SurfaceTheme;
  onOpenLegal: (doc: 'terms' | 'privacy' | 'security') => void;
  onOpenSupport: () => void;
}

function XSocialIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

export function FloatingEdgeWidgets({
  theme,
  onOpenLegal,
  onOpenSupport,
}: FloatingEdgeWidgetsProps) {
  const isLight = theme === 'light';

  return (
    <>
      {/* Left edge: slim rotated vertical compliance pill (ISO27001 | Compliant) */}
      <button
        type="button"
        onClick={() => onOpenLegal('security')}
        aria-label="View ISO 27001 compliance and security policy"
        className={`fixed left-1 top-1/2 z-30 hidden -translate-y-1/2 cursor-pointer items-center gap-1.5 rounded-full border px-1 py-2.5 font-mono text-[9px] font-semibold tracking-wider backdrop-blur-md transition-colors duration-300 xl:flex ${
          isLight
            ? 'border-obsidian/20 bg-obsidian text-cyan-glow hover:bg-[#2553C7] hover:text-white'
            : 'border-cyan-glow/35 bg-obsidian/85 text-cyan-ice hover:border-cyan-glow hover:bg-cyan-glow hover:text-obsidian'
        }`}
        style={{ writingMode: 'vertical-rl', transform: 'translateY(-50%) rotate(180deg)' }}
      >
        <ShieldCheck className="h-2.5 w-2.5 rotate-180" aria-hidden="true" />
        <span>ISO27001</span>
        <span className="opacity-45" aria-hidden="true">|</span>
        <span>Compliant</span>
      </button>

      {/* Right edge: vertical social icon stack (LinkedIn, X, GitHub, YouTube) */}
      <div
        aria-label="PramanixLabs social channels"
        className="fixed right-1.5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 xl:flex"
      >
        {[
          { label: 'PramanixLabs on LinkedIn', href: 'https://linkedin.com', icon: <Linkedin className="h-3.5 w-3.5" aria-hidden="true" /> },
          { label: 'PramanixLabs on X', href: 'https://x.com', icon: <XSocialIcon /> },
          { label: 'PramanixLabs on GitHub', href: 'https://github.com', icon: <Github className="h-3.5 w-3.5" aria-hidden="true" /> },
          { label: 'PramanixLabs on YouTube', href: 'https://youtube.com', icon: <Youtube className="h-3.5 w-3.5" aria-hidden="true" /> },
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
        type="button"
        onClick={onOpenSupport}
        data-cursor="TALK"
        title="Pramanix Support & Demo"
        aria-label="Open PramanixLabs support and demo request"
        className={`fixed bottom-4 left-4 z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-105 ${
          isLight
            ? 'border-obsidian/20 bg-obsidian text-cyan-glow hover:bg-[#2553C7] hover:text-white'
            : 'border-cyan-glow/45 bg-obsidian/92 text-cyan-glow hover:border-cyan-glow hover:bg-cyan-glow hover:text-obsidian'
        }`}
      >
        <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>
    </>
  );
}
