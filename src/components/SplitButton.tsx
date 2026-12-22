import { ArrowRight, Plus } from 'lucide-react';

interface SplitButtonProps {
  label: string;
  icon?: 'plus' | 'arrow';
  variant?: 'accent' | 'dark' | 'light';
  onClick?: () => void;
  cursorLabel?: string;
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export function SplitButton({
  label,
  icon = 'plus',
  variant = 'accent',
  onClick,
  cursorLabel,
  className = '',
  type = 'button',
  ariaLabel,
}: SplitButtonProps) {
  const iconBoxStyles =
    variant === 'dark'
      ? 'bg-obsidian text-cyan-glow group-hover:bg-[#2553C7] group-hover:text-white'
      : variant === 'light'
        ? 'bg-cyan-ice text-obsidian group-hover:bg-white'
        : 'bg-cyan-glow text-obsidian group-hover:bg-white';

  const labelPillStyles =
    variant === 'dark'
      ? 'border-obsidian/70 bg-obsidian/5 text-obsidian group-hover:border-obsidian group-hover:bg-obsidian group-hover:text-white'
      : variant === 'light'
        ? 'border-obsidian/20 bg-white/85 text-obsidian group-hover:border-obsidian group-hover:bg-obsidian group-hover:text-cyan-ice'
        : 'border-cyan-glow/55 bg-obsidian/65 text-cyan-ice group-hover:border-cyan-glow group-hover:bg-cyan-glow/14 group-hover:text-white';

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel ?? label}
      data-cursor={cursorLabel}
      className={`group inline-flex min-h-[46px] shrink-0 cursor-pointer items-stretch gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow ${className}`}
    >
      <span
        className={`flex w-[46px] shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${iconBoxStyles}`}
        aria-hidden="true"
      >
        {icon === 'plus' ? (
          <Plus className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-90" />
        ) : (
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
        )}
      </span>
      <span
        className={`flex items-center rounded-full border px-5 font-mono text-xs font-semibold tracking-wide transition-colors duration-200 ${labelPillStyles}`}
      >
        {label}
      </span>
    </button>
  );
}
