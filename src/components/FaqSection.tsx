import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { PixelScannerHeading } from './motion/PixelScannerHeading';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      data-nav-theme="dark"
      aria-label="Frequently asked questions"
      className="relative overflow-hidden border-t border-obsidian-border bg-obsidian py-24 text-white lg:py-32"
    >
      <div
        className="crt-vertical-scanlines pointer-events-none absolute inset-0 opacity-20"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10 xl:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <PixelScannerHeading barColor="#10E5A5">
              <p className="mb-3 font-mono text-xs text-cyan-glow">FAQ</p>
              <h2 className="text-balance font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.025em] text-white">
                Questions teams ask before going live.
              </h2>
            </PixelScannerHeading>
            <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-slate-300">
              Clear answers on execution safety, modular adoption, compliance evidence, and
              onboarding speed across the PramanixLabs platform.
            </p>
          </div>

          <div className="divide-y divide-obsidian-border border-y border-obsidian-border lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-cyan-glow"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-cyan-glow">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-lg font-medium text-white transition-colors group-hover:text-cyan-glow sm:text-xl">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-obsidian-border text-cyan-glow transition-transform duration-300 ${
                        isOpen ? 'rotate-45 border-cyan-glow/60 bg-cyan-glow/10' : ''
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${item.id}-panel`}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-9 pr-12 text-sm leading-relaxed text-slate-300">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
