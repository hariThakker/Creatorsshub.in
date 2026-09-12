import { motion, useScroll, useTransform } from 'framer-motion';
import { Shield, ArrowRight, Code, Cpu, Github, Mail } from 'lucide-react';
import { useRef } from 'react';

interface HeroProps {
    onOpenResume?: () => void;
}

const Hero = ({ onOpenResume }: HeroProps) => {
    const containerRef = useRef(null);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);
    const rotate = useTransform(scrollY, [0, 500], [0, 10]);

    return (
        <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background ambient accents */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[15%] left-[8%] w-[450px] h-[450px] bg-[#DAA464]/6 blur-[130px] rounded-full animate-float" />
                <div className="absolute bottom-[15%] right-[8%] w-[520px] h-[520px] bg-[#767F9E]/8 blur-[140px] rounded-full animate-float" style={{ animationDelay: '3s' }} />
                <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'radial-gradient(#DAA464 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
            </div>

            <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="flex flex-col gap-8"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        onClick={onOpenResume}
                        className="flex items-center gap-2.5 px-4 py-2 w-fit rounded-xl glass border border-[#767F9E]/25 font-mono shadow-sm cursor-pointer hover:border-[#DAA464]/40 transition-colors"
                    >
                        <Shield className="w-4 h-4 text-[#DAA464]" />
                        <span className="text-xs font-semibold tracking-wider text-[#E8DDB4] uppercase">Security Focused Engineer</span>
                    </motion.div>

                    <div className="flex flex-col gap-3">
                        <h2 className="text-lg md:text-xl font-mono text-[#DAA464] font-semibold tracking-wide">Hello, I am</h2>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight text-[#F7F6F2]">
                            Harivadan <br />
                            <span className="text-gradient">Thakker</span>
                        </h1>
                    </div>

                    <p className="text-lg text-[#F7F6F2]/70 max-w-lg leading-relaxed font-normal">
                        Full Stack & Flutter Developer specializing in <span className="text-[#DEC384] font-medium">Cybersecurity Architecture</span>.
                        Engineering high-performance, secure mobile and web applications with 2+ years of hands-on experience.
                    </p>

                    <div className="flex flex-wrap gap-4 items-center">
                        <motion.a
                            href="#portfolio"
                            whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(218, 164, 100, 0.4)' }}
                            whileTap={{ scale: 0.97 }}
                            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#DAA464] to-[#DEC384] text-[#0D0F14] text-sm font-bold relative group overflow-hidden shadow-lg font-mono"
                        >
                            <span className="relative flex items-center gap-2">
                                View Works <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform stroke-[2.5]" />
                            </span>
                        </motion.a>

                        <motion.button
                            onClick={onOpenResume}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="px-7 py-3.5 rounded-xl glass border border-[#DAA464]/30 text-sm font-bold text-[#F7F6F2] hover:text-[#DAA464] hover:border-[#DAA464]/60 transition-all shadow-md font-mono flex items-center gap-2"
                        >
                            <Code className="w-4 h-4 text-[#DAA464]" /> Detailed Profile & Resume
                        </motion.button>

                        <div className="flex gap-3">
                            {[
                                { icon: <Github className="w-5 h-5" />, href: "https://github.com/hariThakker/Creatorsshub.in" },
                                { icon: <Mail className="w-5 h-5" />, href: "mailto:harithakker@creatorsshub.in" }
                            ].map((social, i) => (
                                <motion.a
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.08, borderColor: 'rgba(218, 164, 100, 0.5)' }}
                                    className="w-13 h-13 p-3.5 rounded-xl glass border border-[#767F9E]/20 flex items-center justify-center text-[#767F9E] hover:text-[#DAA464] transition-all shadow-sm"
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Visual Code Card */}
                <div className="relative h-[550px] hidden lg:block perspective-1000">
                    <motion.div
                        style={{ y: y1, rotate }}
                        className="absolute top-[8%] left-[5%] w-[460px] code-block z-20 shadow-2xl border-[#767F9E]/25 bg-[#12151E]/95"
                    >
                        <div className="flex justify-between items-center mb-4 pb-3 border-b border-[#767F9E]/15">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-[#DAA464]/60" />
                                <div className="w-3 h-3 rounded-full bg-[#DEC384]/60" />
                                <div className="w-3 h-3 rounded-full bg-[#767F9E]/60" />
                            </div>
                            <span className="text-[11px] font-mono text-[#767F9E]">architect.ts</span>
                        </div>
                        <pre className="text-xs md:text-sm text-[#F7F6F2]/85 leading-relaxed font-mono">
                            <code className="block">
                                <span className="text-[#DAA464]">interface</span> <span className="text-[#DEC384]">DeveloperProfile</span> &#123;<br />
                                &nbsp;&nbsp;name: <span className="text-[#E8DDB4]">'Harivadan Thakker'</span>,<br />
                                &nbsp;&nbsp;specialty: <span className="text-[#E8DDB4]">'Full Stack & Security'</span>,<br />
                                &nbsp;&nbsp;coreStack: [<span className="text-[#DEC384]">'Flutter'</span>, <span className="text-[#DEC384]">'Python'</span>, <span className="text-[#DEC384]">'Pentesting'</span>],<br />
                                &nbsp;&nbsp;location: <span className="text-[#E8DDB4]">'Ahmedabad, IN'</span>,<br />
                                &nbsp;&nbsp;securityStandard: <span className="text-[#E8DDB4]">'Zero Trust & Clean Code'</span><br />
                                &#125;<br />
                                <br />
                                <span className="text-[#DAA464]">function</span> <span className="text-[#DEC384]">buildApplication</span>(): <span className="text-[#767F9E]">Solution</span> &#123;<br />
                                &nbsp;&nbsp;<span className="text-[#DAA464]">return</span> &#123; performance: <span className="text-[#E8DDB4]">"100%"</span>, safety: <span className="text-[#E8DDB4]">"Hardened"</span> &#125;;<br />
                                &#125;
                            </code>
                        </pre>
                    </motion.div>

                    <motion.div
                        style={{ y: y2 }}
                        className="absolute bottom-[15%] right-[5%] w-[210px] h-[190px] glass-morphism z-30 flex flex-col items-center justify-center border-[#DAA464]/30 rounded-3xl group shadow-2xl"
                    >
                        <Cpu className="w-10 h-10 text-[#DAA464] mb-3 group-hover:scale-110 transition-transform" />
                        <span className="text-3xl font-extrabold font-mono text-[#F7F6F2]">100%</span>
                        <span className="text-[10px] font-bold tracking-widest text-[#767F9E] uppercase mt-1">Optimized Code</span>
                    </motion.div>

                    <div className="absolute top-[35%] right-[12%] w-14 h-14 rounded-2xl glass border border-[#767F9E]/30 flex items-center justify-center animate-pulse-slow shadow-lg">
                        <Code className="text-[#DEC384] w-7 h-7" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
