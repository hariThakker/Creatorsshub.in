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
        <div ref={ref} className="flex flex-col items-center gap-2 p-8 md:p-10 glass-morphism rounded-3xl relative group border border-[#767F9E]/20 hover:border-[#DAA464]/40 transition-all duration-300 shadow-xl">
            <div className="flex items-end gap-1">
                <motion.span className="text-5xl md:text-6xl font-extrabold text-[#F7F6F2] tracking-tight font-mono">
                    {display}
                </motion.span>
                <span className="text-3xl md:text-4xl font-bold text-[#DAA464] pb-1 md:pb-2">{suffix}</span>
            </div>
            <span className="text-xs md:text-sm font-bold tracking-[0.25em] text-[#767F9E] uppercase group-hover:text-[#DEC384] transition-colors font-mono">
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
