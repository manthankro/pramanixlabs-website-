import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { BrandMark } from './BrandMark';

export function FounderSection() {
  return (
    <section id="founder" data-nav-theme="light" className="relative overflow-hidden border-t border-obsidian/10 bg-cyan-ice py-24 text-obsidian lg:py-32">
      <div className="crt-vertical-scanlines-light pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid max-w-[1200px] gap-12 px-6 pb-24 md:grid-cols-[0.8fr_1.2fr] md:items-end lg:px-14">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#087c62]">Behind Pramanix Labs</p>
          <h2 className="mt-5 font-display text-[clamp(2.8rem,5.1vw,4.8rem)] font-semibold leading-[1.01] tracking-[-0.04em]">Built with<br />curiosity.<br /><span className="text-[#087c62]">Made to matter.</span></h2>
          <div className="mt-8 flex max-w-sm items-center gap-4 rounded-2xl border border-obsidian/10 bg-white/55 p-4 shadow-[0_8px_30px_rgba(12,30,24,0.04)]">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-obsidian"><BrandMark className="h-8 w-8" /></div>
            <div><p className="font-display text-sm font-semibold">Independent by design</p><p className="mt-1 text-xs text-obsidian/55">Pune · Product studio · 8 projects</p></div>
          </div>
        </div>
        <div className="relative border-l border-obsidian/15 pl-6 sm:pl-10 before:pointer-events-none before:absolute before:inset-y-0 before:left-[-1px] before:w-px before:bg-gradient-to-b before:from-transparent before:via-cyan-ice before:to-transparent">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-obsidian/55">Founder · Pramanix Labs</p>
          <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Manthan Lonkar</h3>
          <p className="mt-5 max-w-[56ch] text-base leading-[1.65] text-obsidian/70 sm:text-lg">I started Pramanix Labs to turn ambitious ideas in software, AI and cybersecurity into useful products. We build, test and improve in the open, with a focus on solving real problems and being clear about what each project can do today.</p>
          <div id="founder-actions" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <a className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-obsidian px-4 text-xs font-medium text-white transition-transform hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087c62] focus-visible:ring-offset-2" href="https://www.linkedin.com/in/manthan-lonkar-0a18102a7/" target="_blank" rel="noreferrer"><Linkedin className="h-3.5 w-3.5" strokeWidth={1.75} /> Founder on LinkedIn <ArrowUpRight className="h-3.5 w-3.5" /></a>
            <a className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-obsidian/20 px-4 text-xs font-medium transition-colors hover:bg-obsidian/5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087c62] focus-visible:ring-offset-2" href="https://github.com/manthankro" target="_blank" rel="noreferrer"><Github className="h-3.5 w-3.5" strokeWidth={1.75} /> GitHub <ArrowUpRight className="h-3.5 w-3.5" /></a>
            <a className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-obsidian/20 px-4 text-xs font-medium transition-colors hover:bg-obsidian/5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087c62] focus-visible:ring-offset-2" href="https://www.linkedin.com/company/pramanix-labs/" target="_blank" rel="noreferrer"><Linkedin className="h-3.5 w-3.5" strokeWidth={1.75} /> Company page <ArrowUpRight className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
