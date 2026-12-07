import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function SolidifyBand() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);
  const rotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-6, 4]);

  return (
    <section ref={ref} className="overflow-hidden bg-mask text-silk" aria-labelledby="solidify-band-title">
      <div className="page grid items-center gap-10 py-24 sm:py-32 lg:grid-cols-2">
        <div>
          <p className="mb-5 text-silk/70">My own product</p>
          <h2 id="solidify-band-title" className="text-5xl font-semibold sm:text-6xl">
            Solidify: files that only open when your key is plugged in.
          </h2>
          <p className="mt-6 max-w-lg text-lg text-silk/80">
            A USB hardware key and desktop app I designed end to end: the circuit board, the firmware, the
            encryption and the enclosure. Without the key and your password, a stolen file is just noise.
          </p>
          <Link to="/solidify" className="btn-pad mt-8">Explore Solidify</Link>
        </div>
        <motion.div style={{ y, rotate }} className="relative">
          <div className="absolute inset-x-10 bottom-4 h-16 rounded-full bg-black/40 blur-2xl" aria-hidden="true" />
          <img src="/media/solidify/key-usbc.webp" alt="The Solidify key: a white and black USB-C key with its cap off" className="relative w-full" loading="lazy" />
        </motion.div>
      </div>
    </section>
  );
}
