import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { INFRA_HIGHLIGHTS, MEDIA_ASSETS, PRICING_PLANS } from '../data/content';
import { computePlanPrice, formatCurrencyUsd, type BillingCycle } from '../utils/logic';
import { PixelScannerHeading } from './motion/PixelScannerHeading';
import { SplitButton } from './SplitButton';

interface PricingSectionProps {
  onSelectPlan: (presetPlan: string) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [cycle, setCycle] = useState<BillingCycle>('annual');

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="pricing"
      data-nav-theme="dark"
      aria-label="Plans and infrastructure"
      className="relative overflow-hidden border-t border-obsidian-border bg-[#090e10] py-24 text-white lg:py-32"
    >
      <div
        className="crt-vertical-scanlines pointer-events-none absolute inset-0 opacity-25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-glow/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10 xl:px-16">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <PixelScannerHeading barColor="#10E5A5">
            <p className="mb-3 font-mono text-xs text-cyan-glow">Plans &amp; deployment</p>
            <h2 className="max-w-2xl text-balance font-display text-[clamp(2rem,3.8vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.025em] text-white">
              Transparent tiers engineered for continuous velocity.
            </h2>
          </PixelScannerHeading>

          <div className="flex flex-col items-start gap-2.5 lg:items-end">
            <div
              role="group"
              aria-label="Billing cycle"
              className="relative inline-flex rounded-full border border-obsidian-border bg-obsidian p-1"
            >
              {(['annual', 'monthly'] as const).map((option) => {
                const selected = cycle === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setCycle(option)}
                    className={`relative min-h-[38px] cursor-pointer whitespace-nowrap rounded-full px-5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                      selected ? 'text-obsidian' : 'text-slate-muted hover:text-white'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="pricing-cycle-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-cyan-glow"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">
                      {option === 'annual' ? 'Annual (-20%)' : 'Monthly'}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-[11px] text-slate-400">
              {cycle === 'annual' ? 'Save 20% with annual billing' : 'Switch anytime with no lock-in'}
            </p>
          </div>
        </div>

        {/* 3 Pricing Tier Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const priced = computePlanPrice(plan.monthlyBaseUsd, cycle);
            const displayHeading = plan.customLabel
              ? plan.customLabel
              : formatCurrencyUsd(priced.displayPrice);

            return (
              <div
                key={plan.id}
                onMouseMove={handleCardMove}
                className={`spotlight-card group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border p-8 transition-colors duration-300 ${
                  plan.featured
                    ? 'border-cyan-glow/60 bg-obsidian-card shadow-[0_24px_64px_rgba(16,229,165,0.14)]'
                    : 'border-obsidian-border bg-obsidian-soft/95 hover:border-cyan-glow/40'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="mosaic-shader-hover pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-45"
                />
                <div
                  aria-hidden="true"
                  className="crt-vertical-scanlines-subtle pointer-events-none absolute inset-0 opacity-60"
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-medium tracking-tight text-white">
                      {plan.name}
                    </h3>
                    {plan.featured && (
                      <span className="rounded-sm border border-cyan-glow/40 bg-cyan-glow/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-glow">
                        Popular
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{plan.tagline}</p>

                  <div className="mt-8 border-y border-obsidian-border/80 py-6">
                    <div
                      data-testid={`plan-price-${plan.id}`}
                      className="font-pixel text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-none text-white"
                    >
                      {displayHeading}
                    </div>
                    <p className="mt-2 font-mono text-xs text-slate-400">
                      {plan.customLabel ? 'Scoped to assets & SLAs' : priced.suffix}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-slate-200">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-cyan-glow"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-9">
                  <SplitButton
                    label={plan.ctaLabel}
                    icon={plan.featured ? 'arrow' : 'plus'}
                    variant={plan.featured ? 'accent' : 'light'}
                    cursorLabel="SELECT"
                    onClick={() => onSelectPlan(plan.presetValue)}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Architecture & Performance Banner displaying bento_speed_visual */}
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-xl border border-obsidian-border bg-obsidian lg:grid-cols-12">
          <div className="relative min-h-[240px] overflow-hidden lg:col-span-5">
            <img
              src={MEDIA_ASSETS.bentoFins}
              alt="High-density fiber optic and heatsink compute infrastructure for PramanixLabs"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div
              className="crt-vertical-scanlines pointer-events-none absolute inset-0 opacity-40"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-obsidian/80"
              aria-hidden="true"
            />
          </div>

          <div className="flex flex-col justify-between gap-8 p-8 lg:col-span-7 lg:p-10">
            <div>
              <p className="font-mono text-xs text-emerald-pillar">Deployment architecture</p>
              <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-white sm:text-3xl">
                Isolated execution built for regulated engineering teams.
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-obsidian-border pt-6 sm:grid-cols-4">
              {INFRA_HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <div className="font-mono text-sm font-semibold text-cyan-ice">{item.value}</div>
                  <div className="mt-1 text-xs font-medium text-white/85">{item.label}</div>
                  <div className="mt-0.5 text-[11px] leading-snug text-slate-400">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
