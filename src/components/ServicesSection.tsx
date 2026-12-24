import { ArrowUpRight } from 'lucide-react';

const services = [
  ['01', 'Web development', 'Fast, accessible websites and web applications, built to give your business a clear digital home.'],
  ['02', 'App development', 'Mobile and cross-platform applications designed around real user needs and reliable foundations.'],
  ['03', 'SaaS products', 'From first product decisions to a working platform, including dashboards, accounts and core workflows.'],
  ['04', 'CRM & business tools', 'Custom CRM systems, internal portals and automation that fit the way your team already works.'],
  ['05', 'Custom software', 'Purpose-built software for workflows and problems that off-the-shelf tools do not handle well.'],
];

export function ServicesSection() {
  return <section id="services" data-nav-theme="light" className="bg-[#f3f5f2] py-24 text-[#111817] lg:py-32">
    <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
      <div className="grid gap-8 border-b border-black/15 pb-10 md:grid-cols-[1fr_0.8fr] md:items-end">
        <div><p className="font-mono text-xs uppercase tracking-[0.18em] text-[#087c62]">What we build</p><h2 className="mt-4 max-w-2xl font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.045em]">Software that fits the way you work.</h2></div>
        <p className="max-w-[48ch] text-base leading-7 text-black/60">Pramanix Labs partners with teams to design, build and improve digital products, from a focused website to a complete custom platform.</p>
      </div>
      <div className="divide-y divide-black/15">{services.map(([num, title, detail]) => <article key={num} className="group grid gap-3 py-7 transition-colors md:grid-cols-[70px_0.8fr_1.2fr_32px] md:items-center md:gap-6">
        <span className="font-mono text-xs text-black/40">{num}</span><h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{title}</h3><p className="max-w-[58ch] text-sm leading-6 text-black/60">{detail}</p><ArrowUpRight className="hidden h-5 w-5 text-[#087c62] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:block" />
      </article>)}</div>
    </div>
  </section>;
}
