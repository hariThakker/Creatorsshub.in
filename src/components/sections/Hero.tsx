import { motion, useScroll, useTransform } from 'framer-motion';
import { Shield, ArrowRight, Code, Cpu, Github, Mail } from 'lucide-react';
import { useRef } from 'react';

const Hero = () => {
    const containerRef = useRef(null);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);
    const rotate = useTransform(scrollY, [0, 500], [0, 10]);

    return (
        <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-accent-purple/10 blur-[100px] rounded-full animate-float " />
                <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-accent-blue/10 blur-[120px] rounded-full animate-float " style={{ animationDelay: '3s' }} />

                {/* Abstract Code Grid Backdrop */}
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="flex flex-col gap-8"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="flex items-center gap-2 px-4 py-2 w-fit rounded-lg glass border border-white/10 font-mono"
                    >
                        <Shield className="w-4 h-4 text-accent-emerald" />
                        <span className="text-sm font-semibold tracking-wider text-white/80 uppercase">Security Focused Developer</span>
                    </motion.div>

                    <div className="flex flex-col gap-4">
                        <h2 className="text-xl md:text-2xl font-mono text-accent-purple font-bold">Hi, I am</h2>
                        <h1 className="text-5xl md:text-8xl font-bold leading-tight tracking-tight">
                            Harivadan <br />
                            <span className="text-gradient">Thakker</span>
                        </h1>
                    </div>

                    <p className="text-lg text-white/60 max-w-lg leading-relaxed font-medium">
                        Full Stack & Flutter Developer with a passion for <span className="text-accent-cyan">Cybersecurity</span>.
                        Building secure, high-performance mobile and web applications with 2+ years of field experience.
                    </p>

                    <div className="flex flex-wrap gap-6 items-center">
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(147, 51, 234, 0.4)' }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-xl bg-accent-purple text-lg font-bold text-white relative group overflow-hidden"
                        >
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <span className="relative flex items-center gap-2 font-mono">
                                View Projects <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </motion.button>

                        <div className="flex gap-4">
                            {[
                                { icon: <Github className="w-6 h-6" />, href: "https://github.com/hariThakker/Creatorsshub.in" },
                                { icon: <Mail className="w-6 h-6" />, href: "mailto:harithakker@creatorsshub.in" }
                            ].map((social, i) => (
                                <motion.a
                                    key={i}
                                    href={social.href}
                                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                                    className="w-14 h-14 rounded-xl glass border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all"
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Visual Content - Terminal / Code Visual */}
                <div className="relative h-[600px] hidden lg:block perspective-1000">
                    <motion.div style={{ y: y1, rotate }} className="absolute top-[10%] left-[10%] w-[450px] code-block z-20 shadow-2xl group border-accent-purple/20">
                        <div className="flex gap-1.5 mb-4">
                            <div className="w-3 h-3 rounded-full bg-red-500/50" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                            <div className="w-3 h-3 rounded-full bg-green-500/50" />
                        </div>
                        <pre className="text-xs md:text-sm text-white/80 leading-relaxed font-mono">
                            <code className="block">
                                <span className="text-accent-purple">class</span> <span className="text-accent-cyan">Developer</span> &#123;<br />
                                &nbsp;&nbsp;<span className="text-white/40">// Status: Engineering safe experiences</span><br />
                                &nbsp;&nbsp;name: <span className="text-accent-emerald">'Harivadan Thakker'</span>,<br />
                                &nbsp;&nbsp;role: <span className="text-accent-emerald">'Full Stack & Sec'</span>,<br />
                                &nbsp;&nbsp;skills: [<span className="text-accent-blue">'Flutter'</span>, <span className="text-accent-blue">'Python'</span>, <span className="text-accent-blue">'Pentesting'</span>],<br />
                                &nbsp;&nbsp;location: <span className="text-accent-emerald">'Ahmedabad, IN'</span>,<br />
                                <br />
                                &nbsp;&nbsp;<span className="text-accent-purple">function</span> <span className="text-accent-cyan">buildSecureApp</span>() &#123;<br />
                                &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-accent-purple">return</span> <span className="text-accent-emerald">"High Performance & Secure"</span>;<br />
                                &nbsp;&nbsp;&#125;<br />
                                &#125;
                            </code>
                        </pre>
                        {/* Scanline decorative effect */}
                        <div className="scanline" />
                    </motion.div>

                    <motion.div style={{ y: y2 }} className="absolute bottom-[20%] right-[5%] w-[200px] h-[200px] glass-morphism z-30 flex flex-col items-center justify-center border-accent-blue/30 rounded-3xl group">
                        <Cpu className="w-12 h-12 text-accent-blue mb-4 group-hover:scale-110 transition-transform" />
                        <span className="text-2xl font-bold font-mono">100%</span>
                        <span className="text-[10px] font-bold tracking-widest text-white/40 uppercase">Optimized Code</span>
                    </motion.div>

                    <div className="absolute top-[40%] right-[15%] w-16 h-16 rounded-full glass border border-white/20 flex items-center justify-center animate-pulse-slow">
                        <Code className="text-accent-cyan w-8 h-8" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
