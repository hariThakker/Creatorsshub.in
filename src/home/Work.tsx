import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useContent } from '../content/ContentProvider';
import type { Project } from '../content/types';

function ProjectLink({ p }: { p: Project }) {
  if (!p.link) {
    return (
      <Link to="/#contact" className="inline-flex items-center gap-1.5 font-medium underline decoration-copper decoration-2 underline-offset-4">
        Ask me about this project
      </Link>
    );
  }
  const internal = p.link.startsWith('/');
  const cls = 'inline-flex items-center gap-1.5 font-medium underline decoration-copper decoration-2 underline-offset-4';
  return internal ? (
    <Link to={p.link} className={cls}>{p.linkLabel || 'View project'}</Link>
  ) : (
    <a href={p.link} target="_blank" rel="noreferrer" className={cls}>
      {p.linkLabel || 'View project'} <ArrowUpRight size={16} />
    </a>
  );
}

export default function Work() {
  const { projects } = useContent();
  const list = projects.filter((p) => p.featured);
  const [active, setActive] = useState(0);
  const current = list[active] ?? list[0];

  if (!list.length) return null;

  return (
    <section id="work" className="scroll-mt-20 py-24 sm:py-32" aria-labelledby="work-title">
      <div className="page">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 id="work-title" className="text-5xl font-semibold sm:text-6xl">Selected work</h2>
          <p className="max-w-sm text-muted">Apps, tools and hardware I've designed and built, alone or with a client.</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <ol className="lg:col-span-7">
            {list.map((p, i) => {
              const on = i === active;
              return (
                <li key={p.id} className="border-t border-ink/15 last:border-b">
                  <button
                    className="group flex w-full items-baseline justify-between gap-6 py-6 text-left"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-expanded={on}
                    aria-controls={`project-${p.id}`}
                  >
                    <span
                      className={`font-display text-4xl font-semibold transition-colors duration-300 sm:text-5xl ${on ? 'text-ink' : 'text-ink/35 group-hover:text-ink/70'}`}
                    >
                      {p.title}
                    </span>
                    <span className="shrink-0 text-sm text-muted">
                      {p.category}
                      {p.year ? `, ${p.year}` : ''}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        id={`project-${p.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8">
                          <img src={p.image} alt="" className="mb-6 aspect-[4/3] w-full rounded-2xl object-cover lg:hidden" loading="lazy" />
                          <p className="max-w-xl text-lg text-ink/85">{p.summary}</p>
                          {p.details && <p className="mt-3 max-w-xl text-ink/70">{p.details}</p>}
                          {p.stack.length > 0 && (
                            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
                              {p.stack.map((s) => (
                                <li key={s} className="rounded-full bg-ink/[0.06] px-3 py-1 text-sm text-ink/80">{s}</li>
                              ))}
                            </ul>
                          )}
                          <div className="mt-6"><ProjectLink p={p} /></div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 overflow-hidden rounded-[28px] bg-mask p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[20px]">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={`${current.title} preview`}
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                  />
                </AnimatePresence>
              </div>
              <div className="flex items-center justify-between px-2 pb-1 pt-3 font-mono text-xs text-silk/60">
                <span>{current.title}</span>
                <span>{String(active + 1).padStart(2, '0')} of {String(list.length).padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
