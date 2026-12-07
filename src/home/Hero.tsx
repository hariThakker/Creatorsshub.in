import { motion, useReducedMotion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useContent } from '../content/ContentProvider';
import BoardHero from './BoardHero';

export default function Hero() {
  const { hero, profile } = useContent();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const words = hero.headline.split(' ');

  return (
    <section className="pt-28 sm:pt-36" aria-labelledby="hero-title">
      <div className="page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-6 inline-flex items-center gap-2.5 text-[0.95rem] text-ink/80">
              <span className="relative flex h-2.5 w-2.5">
                {profile.availability.open && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3fae6a] opacity-60" />
                )}
                <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${profile.availability.open ? 'bg-[#3fae6a]' : 'bg-muted'}`} />
              </span>
              {profile.availability.text}
            </p>
            <h1 id="hero-title" className="text-[2.6rem] font-semibold sm:text-6xl lg:text-[5.1rem]">
              {words.map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={reduce ? false : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, delay: 0.04 * i, ease: [0.2, 0.7, 0.2, 1] }}
                  >
                    {w}
                    {i < words.length - 1 ? ' ' : ''}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>
          <motion.div
            className="flex flex-col gap-6 lg:col-span-4 lg:pb-3"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="max-w-md text-lg leading-relaxed text-ink/80">{hero.intro}</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/#contact" className="btn-primary">Start a project</Link>
              <Link to="/#work" className="btn-ghost">See my work</Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 sm:mt-20">
          <BoardHero onPick={(id) => navigate(`/#service-${id}`)} />
          <p className="mt-4 text-sm text-muted">Pick a part of the board to see what that service includes.</p>
        </div>
      </div>
    </section>
  );
}
