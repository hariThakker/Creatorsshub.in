import { useEffect, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';

const StatCounter = ({ value, suffix = "", label }: { value: number, suffix: string, label: string }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

    const springValue = useSpring(0, {
        stiffness: 80,
        damping: 30,
        restDelta: 0.001
    });

    const display = useTransform(springValue, (current) => Math.round(current));

    useEffect(() => {
        if (isInView) {
            springValue.set(value);
        }
    }, [isInView, value, springValue]);

    return (
        <div ref={ref} className="flex flex-col items-center gap-2 p-10 glass-morphism rounded-[2.5rem] relative group border border-white/5 hover:border-accent-purple/30 transition-all duration-300">
            <div className="absolute top-0 left-0 w-24 h-24 bg-accent-purple/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex items-end gap-1">
                <motion.span className="text-5xl md:text-7xl font-bold text-white tracking-tight font-mono">
                    {display}
                </motion.span>
                <span className="text-3xl md:text-4xl font-bold text-accent-purple pb-1 md:pb-3">{suffix}</span>
            </div>
            <span className="text-sm md:text-base font-bold tracking-[0.3em] text-white/40 uppercase group-hover:text-white/70 transition-colors font-mono">
                {label}
            </span>
        </div>
    );
};

const Stats = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <StatCounter value={2} suffix="+" label="Freelance Years" />
                    <StatCounter value={12} suffix="+" label="Projects Built" />
                    <StatCounter value={4} suffix="+" label="Security Certs" />
                </div>
            </div>
        </section>
    );
};

export default Stats;
