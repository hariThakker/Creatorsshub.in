import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ShieldCheck, Code2, Zap } from 'lucide-react';
import { useRef } from 'react';

const JoinCTA = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

    const scrollToContact = () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section ref={ref} className="py-24 relative overflow-hidden bg-[#0D0F14]">
            {/* Background Glares */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#DAA464]/6 blur-[140px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    style={{ scale, opacity }}
                    className="relative p-10 lg:p-20 rounded-3xl overflow-hidden glass-morphism text-center flex flex-col items-center justify-center border border-[#767F9E]/20 shadow-2xl group"
                >
                    {/* Code Pattern Backdrop */}
                    <div className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none font-mono text-[9px] overflow-hidden whitespace-nowrap text-left p-4 leading-none text-[#DEC384]">
                        {Array.from({ length: 30 }).map((_, i) => (
                            <div key={i}>
                                {`while(true) { buildSecureExperience(); optimizePerformance(); encryptData(); deliverValue(); } `.repeat(4)}
                            </div>
                        ))}
                    </div>

                    <div className="relative z-10">
                        <motion.div
                            animate={{ rotate: [0, 4, -4, 0], scale: [1, 1.04, 1] }}
                            transition={{ duration: 6, repeat: Infinity }}
                            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#DAA464]/20 to-[#DEC384]/10 border border-[#DAA464]/30 flex items-center justify-center mb-8 mx-auto shadow-xl"
                        >
                            <Code2 className="w-10 h-10 text-[#DAA464]" />
                        </motion.div>

                        <h2 className="text-4xl md:text-6xl font-extrabold text-[#F7F6F2] mb-6 tracking-tight">
                            Let's Build Something <span className="text-gradient">Secure</span>
                        </h2>

                        <p className="text-lg md:text-xl text-[#F7F6F2]/70 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
                            Whether you need a high-performance mobile application or a security audit for your existing platform,
                            I am ready to engineer your solution with precision and protection.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-5 items-center justify-center">
                            <motion.button
                                whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(218, 164, 100, 0.4)' }}
                                whileTap={{ scale: 0.97 }}
                                onClick={scrollToContact}
                                className="px-10 py-4.5 rounded-xl bg-gradient-to-r from-[#DAA464] to-[#DEC384] text-[#0D0F14] text-lg font-bold flex items-center gap-3 group/btn overflow-hidden relative shadow-lg"
                            >
                                <span className="relative z-10 flex items-center gap-2.5 font-mono">
                                    Start Collaboration <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1.5 transition-transform stroke-[2.5]" />
                                </span>
                            </motion.button>
                        </div>

                        <div className="mt-14 flex flex-wrap justify-center gap-8 text-[#767F9E]">
                            <div className="flex items-center gap-2 font-mono font-semibold uppercase tracking-wider text-xs"><Zap className="w-4 h-4 text-[#DAA464]" /> High Performance</div>
                            <div className="flex items-center gap-2 font-mono font-semibold uppercase tracking-wider text-xs"><ShieldCheck className="w-4 h-4 text-[#DEC384]" /> Zero Trust Security</div>
                            <div className="flex items-center gap-2 font-mono font-semibold uppercase tracking-wider text-xs"><Code2 className="w-4 h-4 text-[#E8DDB4]" /> Clean Architecture</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default JoinCTA;
