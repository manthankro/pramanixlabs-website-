import { useEffect, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#';

interface ScrambleTextProps {
  text: string;
  triggerKey?: string | number;
  className?: string;
  speedMs?: number;
}

export function ScrambleText({
  text,
  triggerKey,
  className = '',
  speedMs = 26,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(text);
      return;
    }

    let iteration = 0;
    const total = text.length;
    const id = window.setInterval(() => {
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '/' || char === '.' || char === '·') return char;
          if (idx < iteration) return char;
          return GLYPHS[(idx * 7 + Math.floor(iteration * 3)) % GLYPHS.length];
        })
        .join('');
      setDisplay(next);
      iteration += 0.65;
      if (iteration >= total) {
        setDisplay(text);
        window.clearInterval(id);
      }
    }, speedMs);

    return () => window.clearInterval(id);
  }, [text, triggerKey, speedMs]);

  return <span className={className}>{display}</span>;
}
