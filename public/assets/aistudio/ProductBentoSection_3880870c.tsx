import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Box, Cpu, Database, Lock, ShieldCheck, Utensils } from 'lucide-react';
import { PRAMANIX_PRODUCTS, type ProductCardItem } from '../data/content';
import { SpotlightCard } from './motion/SpotlightCard';
import { PixelScannerHeading } from './motion/PixelScannerHeading';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ProductBentoSectionProps {
  onSelectProduct: (product: ProductCardItem) => void;
}

function ProductGlyph({ icon }: { icon: ProductCardItem['icon'] }) {
  switch (icon) {
    case 'ai':
      return <Cpu className="h-5 w-5" aria-hidden="true" />;
    case 'kavach':
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
    case 'restovra':
      return <Utensils className="h-5 w-5" aria-hidden="true" />;
    case 'id':
      return <Database className="h-5 w-5" aria-hidden="true" />;
    case 'shelf':
      return <Box className="h-5 w-5" aria-hidden="true" />;
    case 'relic':
      return <Lock className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ProductBentoSection({ onSelectProduct }: ProductBentoSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.product-bento-item', {
          y: 34,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.product-bento-grid',
            start: 'top 80%',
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
      id="products"
      ref={sectionRef}
      data-nav-theme="dark"
      className="bg-obsidian py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        {/* Headline revealed via horizontal pixelated scanner wipe */}
        <PixelScannerHeading className="mb-16 max-w-3xl" barColor="#5B8DEF">
          <p className="mb-3 font-mono text-xs text-indigo-shader">Ecosystem suite</p>
          <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.03em] text-white">
            Six products. One unified <span className="text-cyan-glow">PramanixLabs</span> stack.
          </h2>
        </PixelScannerHeading>

        {/* 2x3 Split-Pill Bento Grid with Spotlight border + 3D tilt + stepped pixel mosaic shader */}
        <div className="product-bento-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRAMANIX_PRODUCTS.map((product) => (
            <SpotlightCard
              key={product.id}
              onClick={() => onSelectProduct(product)}
              cursorLabel="OPEN"
              className="product-bento-item flex min-h-[280px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-obsidian-border bg-obsidian-card p-7 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
            >
              {/* Stepped pixel-mosaic & scan-line shader revealed on hover */}
              <div
                aria-hidden="true"
                className="mosaic-shader-hover pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <div
                aria-hidden="true"
                className="crt-vertical-scanlines-subtle pointer-events-none absolute inset-0 opacity-40"
              />

              {/* Top split row: icon + index on left, → circle that fills solid on hover */}
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-cyan-glow">
                  <ProductGlyph icon={product.icon} />
                  <span className="font-mono text-xs text-slate-muted">{product.index}.</span>
                </div>

                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-obsidian-border text-white transition-all duration-300 group-hover:border-cyan-glow group-hover:bg-cyan-glow group-hover:text-obsidian group-focus-visible:border-cyan-glow group-focus-visible:bg-cyan-glow group-focus-visible:text-obsidian"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>

              {/* Hover shifts title up in bright accent color to reveal description copy */}
              <div className="relative z-10 mt-10 flex flex-col justify-end">
                <div className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:translate-y-8 md:group-hover:translate-y-0 md:group-focus-visible:translate-y-0">
                  <p className="font-mono text-[11px] font-medium text-slate-muted transition-colors group-hover:text-cyan-ice">
                    {product.category}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-glow group-focus-visible:text-cyan-glow">
                    {product.name}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-200 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                  {product.shortDescription}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
