import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useContent } from '../content/ContentProvider';

export default function Services() {
  const { services, process } = useContent();
  const { hash } = useLocation();
  const [open, setOpen] = useState<string | null>(services[0]?.id ?? null);

  // A click on the hero board links to #service-<id>: open that one.
  useEffect(() => {
    if (hash.startsWith('#service-')) setOpen(hash.replace('#service-', ''));
  }, [hash]);

  return (
    <section id="services" className="scroll-mt-20 border-t border-ink/10 py-24 sm:py-32" aria-labelledby="services-title">
      <div className="page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="services-title" className="text-5xl font-semibold sm:text-6xl">What I can build for you</h2>
          <p className="mt-6 max-w-md text-lg text-ink/75">
            Hire me for one piece or the whole thing. Every project gets the same security review I'd give my own product.
          </p>
        </div>

        <ul className="lg:col-span-7">
          {services.map((s) => {
            const on = open === s.id;
            return (
              <li key={s.id} id={`service-${s.id}`} className="scroll-mt-28 border-t border-ink/15 last:border-b">
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  onClick={() => setOpen(on ? null : s.id)}
                  aria-expanded={on}
                  aria-controls={`service-body-${s.id}`}
                >
                  <span>
                    <span className="block font-display text-3xl font-semibold">{s.title}</span>
                    <span className="mt-1 block text-ink/70">{s.summary}</span>
                  </span>
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                      on ? 'rotate-45 border-copper bg-copper text-silk' : 'border-ink/20'
                    }`}
                    aria-hidden="true"
                  >
                    <Plus size={18} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={`service-body-${s.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <ul className="grid gap-x-8 gap-y-2 pb-7 sm:grid-cols-2">
                        {s.deliverables.map((d) => (
                          <li key={d} className="flex gap-3 text-ink/85">
                            <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>

      {/* How a project runs: a real sequence, so it is numbered */}
      <div className="page mt-24 sm:mt-32">
        <h3 className="text-3xl font-semibold sm:text-4xl">How a project runs</h3>
        <ol className="relative mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span className="absolute left-0 right-0 top-[19px] hidden h-[3px] rounded bg-copper/70 lg:block" aria-hidden="true" />
          {process.map((step, i) => (
            <li key={step.title} className="relative">
              <span className="relative z-10 grid h-10 w-10 place-items-center rounded-full bg-pad font-mono text-sm font-medium text-ink ring-[6px] ring-laminate">
                {i + 1}
              </span>
              <h4 className="mt-5 font-display text-2xl font-semibold">{step.title}</h4>
              <p className="mt-2 text-ink/75">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
