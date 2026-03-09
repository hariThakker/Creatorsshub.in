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
        <section ref={ref} className="py-24 relative overflow-hidden">
            {/* Background Glares */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-purple/10 blur-[150px] rounded-full animate-float pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    style={{ scale, opacity }}
                    className="relative p-12 lg:p-24 rounded-[4rem] overflow-hidden glass-morphism text-center flex flex-col items-center justify-center border border-white/10 group"
                >
                    {/* Code Pattern Backdrop */}
                    <div className="absolute inset-0 z-0 opacity-10 pointer-events-none font-mono text-[8px] overflow-hidden whitespace-nowrap text-left p-4 leading-none">
                        {Array.from({ length: 40 }).map((_, i) => (
                            <div key={i} className="opacity-40">
                                {`while(true) { buildSecureExperience(); optimizePerformance(); encryptData(); sleep(short); } `.repeat(5)}
                            </div>
                        ))}
                    </div>

                    <div className="relative z-10">
                        <motion.div
                            animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
                            transition={{ duration: 6, repeat: Infinity }}
                            className="w-24 h-24 rounded-3xl bg-gradient-to-br from-accent-purple/20 to-accent-blue/20 border border-white/10 flex items-center justify-center mb-10 mx-auto shadow-2xl"
                        >
                            <Code2 className="w-12 h-12 text-accent-purple" />
                        </motion.div>

                        <h2 className="text-4xl md:text-7xl font-bold text-white mb-8 tracking-tight font-sans">
                            Let's Build Something <span className="text-gradient">Secure</span>
                        </h2>

                        <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
                            Whether you have a mobile app idea or need a security audit for your existing system,
                            I'm ready to bring your vision to life with precision and safety.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
                            <motion.button
                                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(147, 51, 234, 0.5)' }}
                                whileTap={{ scale: 0.95 }}
                                onClick={scrollToContact}
                                className="px-12 py-5 rounded-2xl bg-white text-black text-xl font-bold flex items-center gap-3 group/btn overflow-hidden relative"
                            >
                                <span className="relative z-10 flex items-center gap-3 font-mono">
                                    Start Collaboration <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-2 transition-transform" />
                                </span>
                            </motion.button>
                        </div>

                        <div className="mt-16 flex flex-wrap justify-center gap-10 grayscale opacity-40">
                            <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-xs text-white"><Zap className="w-5 h-5" /> Optimized Delivery</div>
                            <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-xs text-white"><ShieldCheck className="w-5 h-5" /> Safety Priority</div>
                            <div className="flex items-center gap-2 font-bold uppercase tracking-widest text-xs text-white flex-row-reverse"><Code2 className="w-5 h-5" /> Scalable Code</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default JoinCTA;
