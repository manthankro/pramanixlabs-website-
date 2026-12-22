import { useEffect, useRef } from 'react';

interface Block {
  x: number;
  y: number;
  w: number;
  h: number;
  alpha: number;
  life: number;
  maxLife: number;
  tint: 'dark' | 'emerald' | 'coral' | 'slate';
}

export function HeroScanOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;

    const resize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const BLOCK_SIZE = 28;
    const blocks: Block[] = [];

    const spawnBlock = (randomLife = false) => {
      const cols = Math.max(1, Math.floor(width / BLOCK_SIZE));
      const minRow = Math.floor((height * 0.60) / BLOCK_SIZE);
      const maxRow = Math.max(minRow + 1, Math.floor(height / BLOCK_SIZE));
      const col = Math.floor(Math.random() * cols);
      const row = minRow + Math.floor(Math.random() * (maxRow - minRow));
      const spanW = Math.random() > 0.72 ? 2 : 1;
      const spanH = Math.random() > 0.8 ? 2 : 1;
      const roll = Math.random();
      const tint: Block['tint'] =
        roll > 0.93 ? 'coral' : roll > 0.78 ? 'emerald' : roll > 0.42 ? 'slate' : 'dark';
      const maxLife = 60 + Math.floor(Math.random() * 90);
      blocks.push({
        x: col * BLOCK_SIZE,
        y: row * BLOCK_SIZE,
        w: spanW * BLOCK_SIZE - 2,
        h: spanH * BLOCK_SIZE - 2,
        alpha: 0.14 + Math.random() * 0.45,
        life: randomLife ? Math.floor(Math.random() * maxLife) : 0,
        maxLife,
        tint,
      });
    };

    for (let i = 0; i < 42; i++) spawnBlock(true);

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced && blocks.length < 48 && Math.random() > 0.62) {
        spawnBlock(false);
      }

      for (let i = blocks.length - 1; i >= 0; i--) {
        const b = blocks[i];
        const progress = b.life / b.maxLife;
        const fade = progress < 0.2 ? progress / 0.2 : progress > 0.75 ? (1 - progress) / 0.25 : 1;
        const a = b.alpha * fade;

        if (b.tint === 'emerald') {
          ctx.fillStyle = `rgba(16, 229, 165, ${(a * 0.42).toFixed(3)})`;
        } else if (b.tint === 'coral') {
          ctx.fillStyle = `rgba(244, 107, 122, ${(a * 0.35).toFixed(3)})`;
        } else if (b.tint === 'slate') {
          ctx.fillStyle = `rgba(20, 40, 44, ${(a * 0.85).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(6, 9, 11, ${(a * 0.92).toFixed(3)})`;
        }

        ctx.fillRect(b.x, b.y, b.w, b.h);

        if (b.tint === 'emerald' || b.tint === 'coral') {
          ctx.strokeStyle =
            b.tint === 'emerald'
              ? `rgba(16, 229, 165, ${(a * 0.55).toFixed(3)})`
              : `rgba(244, 107, 122, ${(a * 0.45).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1);
        }

        if (!prefersReduced) {
          b.life += 1;
          if (b.life >= b.maxLife) {
            blocks.splice(i, 1);
          }
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="hero-mosaic-canvas"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
