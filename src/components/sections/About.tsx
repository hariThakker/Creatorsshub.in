import { motion } from 'framer-motion';
import { Target, Zap, Shield, Laptop, GraduationCap, Award } from 'lucide-react';

const About = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
    };

    const infoItems = [
        {
            icon: <Target className="w-8 h-8 text-accent-purple" />,
            title: "The Professional",
            text: "Flutter Developer and Cybersecurity Engineer pursuing a BTech in Computer Science at GLS University."
        },
        {
            icon: <Laptop className="w-8 h-8 text-accent-blue" />,
            title: "Tech Stack",
            text: "Expertise in building cross-platform mobile apps with Flutter & Dart, and backend systems with Python & Flask."
        },
        {
            icon: <Shield className="w-8 h-8 text-accent-emerald" />,
            title: "Security Core",
            text: "Passionate about file security, penetration testing, and implementing hardware-based authentication mechanisms."
        },
    ];

    return (
        <section id="about" className="py-24 relative overflow-hidden bg-[#0d0d0f]/50">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col gap-8"
                    >
                        <span className="text-accent-purple font-bold tracking-[0.3em] text-sm uppercase mb-2 inline-block font-mono">Biography</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">Engineering Secure <br /> <span className="text-gradient">Digital Solutions</span></h2>
                        <p className="text-white/60 text-lg leading-relaxed">
                            I am Harivadan Thakker, a 2nd-year B.Tech student with 2 years of freelancing experience.
                            My journey is defined by a unique intersection of high-performance app development and deep-rooted
                            security architecture.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="p-6 rounded-2xl glass border border-white/5">
                                <div className="flex items-center gap-3 mb-3">
                                    <GraduationCap className="text-accent-blue w-5 h-5" />
                                    <h4 className="font-bold text-white uppercase text-xs tracking-widest">Education</h4>
                                </div>
                                <p className="text-sm text-white/50">B.Tech In Computer Engineering @ GLS University</p>
                            </div>
                            <div className="p-6 rounded-2xl glass border border-white/5">
                                <div className="flex items-center gap-3 mb-3">
                                    <Award className="text-accent-purple w-5 h-5" />
                                    <h4 className="font-bold text-white uppercase text-xs tracking-widest">Achievements</h4>
                                </div>
                                <p className="text-sm text-white/50">1st Position - Inter University IOT Presentation</p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-accent-purple/20 blur-[100px] rounded-full" />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative p-1 rounded-3xl bg-gradient-to-br from-accent-purple/30 to-accent-blue/30 aspect-square max-w-md mx-auto overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-[#0a0a0b] m-0.5 rounded-[calc(1.5rem-2px)] flex items-center justify-center p-8">
                                <div className="flex flex-col gap-6 w-full font-mono text-sm">
                                    <div className="flex justify-between items-center text-white/40 border-b border-white/5 pb-2">
                                        <span># git_stats</span>
                                        <Zap className="w-4 h-4" />
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <div className="flex justify-between">
                                            <span className="text-accent-cyan">Experience</span>
                                            <span className="text-white">2+ Years</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-accent-purple">Projects</span>
                                            <span className="text-white">12+ Completed</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-accent-emerald">Security</span>
                                            <span className="text-white text-right">Solidify (File-Sec)</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-white/5">
                                        <div className="flex gap-2 mb-2">
                                            <div className="h-2 flex-1 rounded-full bg-accent-purple" style={{ width: '85%' }} />
                                            <div className="h-2 w-12 rounded-full bg-white/10" />
                                        </div>
                                        <span className="text-[10px] text-white/40 uppercase tracking-widest">Flutter Proficiency</span>
                                    </div>
                                    <div className="mt-2">
                                        <div className="flex gap-2 mb-2">
                                            <div className="h-2 flex-1 rounded-full bg-accent-blue" style={{ width: '75%' }} />
                                            <div className="h-2 w-24 rounded-full bg-white/10" />
                                        </div>
                                        <span className="text-[10px] text-white/40 uppercase tracking-widest">Cybersecurity Expertise</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {infoItems.map((item, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ y: -10 }}
                            className="glass-card p-10 rounded-3xl relative overflow-hidden group"
                        >
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent-purple/5 blur-3xl group-hover:bg-accent-purple/20 transition-all duration-500" />
                            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/5 group-hover:bg-accent-purple/10 transition-colors">
                                {item.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                            <p className="text-white/60 leading-relaxed font-medium">
                                {item.text}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default About;
