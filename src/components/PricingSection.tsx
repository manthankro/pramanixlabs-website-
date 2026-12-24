import { ArrowUpRight, Check } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan: (presetPlan: string) => void;
}

const waysToWork = [
  { title: 'Product development', detail: 'Websites, mobile apps, SaaS products and custom platforms, shaped around your users and goals.' },
  { title: 'Business systems', detail: 'CRM tools, internal dashboards and workflow software designed around how your team works.' },
  { title: 'Ongoing partnership', detail: 'Iteration, improvements and technical support after the first release.' },
];

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section id="pricing" data-nav-theme="dark" className="relative overflow-hidden border-t border-white/[0.07] bg-[#080c0d] py-24 text-white lg:py-32">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-glow">Work with us</p>
            <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em]">One team for the whole build.</h2>
          </div>
          <p className="max-w-[48ch] text-base leading-7 text-white/65 lg:justify-self-end">Every project has a different scope. We shape the plan around the problem, timeline and team, then provide a clear custom quote before work begins.</p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
          {waysToWork.map((item, i) => <article key={item.title} className="bg-[#0b1112] p-7 sm:p-9">
            <span className="font-mono text-xs text-cyan-glow/70">0{i + 1}</span>
            <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-4 text-sm leading-6 text-white/60">{item.detail}</p>
          </article>)}
        </div>
        <div className="relative mt-7 flex flex-col gap-6 overflow-hidden rounded-2xl border border-emerald-300/20 bg-[#071b14] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="pointer-events-none absolute -right-8 top-1/2 h-40 w-64 -translate-y-1/2 rounded-full bg-cyan-glow/10 blur-3xl" aria-hidden="true" />
          <div className="relative z-10"><p className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-glow">Custom project pricing</p><p className="mt-2 max-w-xl text-sm leading-6 text-white/65">No fixed tiers or surprise add-ons. Tell us what you’re building and we’ll scope the work and pricing with you.</p></div>
          <button type="button" onClick={() => onSelectPlan('Custom project inquiry')} className="group relative z-10 inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-emerald-200/20 bg-cyan-glow px-6 py-3.5 text-sm font-semibold text-[#05120d] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#74f2cb] hover:shadow-[0_10px_28px_rgba(16,229,165,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-[#080c0d]">Discuss a project <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></button>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-3 text-xs text-white/65 sm:grid-cols-4">{['Web & mobile apps', 'SaaS platforms', 'CRM & dashboards', 'Custom software'].map((item) => <span key={item} className="inline-flex items-center gap-2.5"><Check className="h-3.5 w-3.5 shrink-0 text-cyan-glow/75" />{item}</span>)}</div>
      </div>
    </section>
  );
}
