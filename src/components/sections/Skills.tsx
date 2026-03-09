import { motion } from 'framer-motion';
import { Smartphone, Layout, ShieldAlert, Cpu, Database, Network, ChevronRight } from 'lucide-react';

const skills = [
    {
        icon: <Smartphone className="w-8 h-8 text-accent-cyan" />,
        title: "Flutter & Dart",
        level: "Expert",
        description: "Building production-grade cross-platform apps with clean architecture.",
        color: "cyan"
    },
    {
        icon: <Layout className="w-8 h-8 text-accent-purple" />,
        title: "Full Stack Development",
        level: "Advanced",
        description: "Responsive frontends and scalable Python/Flask backend APIs.",
        color: "purple"
    },
    {
        icon: <ShieldAlert className="w-8 h-8 text-accent-emerald" />,
        title: "Cyber Security",
        level: "Practitioner",
        description: "Penetration testing, network scanning, and secure code implementation.",
        color: "emerald"
    },
    {
        icon: <Cpu className="w-8 h-8 text-accent-blue" />,
        title: "IoT & Hardware",
        level: "Intermediate",
        description: "ESP-based hardware security and custom device interaction.",
        color: "blue"
    },
    {
        icon: <Database className="w-8 h-8 text-accent-neon" />,
        title: "Data Protection",
        level: "Advanced",
        description: "Implementing encryption and secure local/cloud storage solutions.",
        color: "purple"
    },
    {
        icon: <Network className="w-8 h-8 text-accent-cyan" />,
        title: "Network Security",
        level: "Intermediate",
        description: "Vulnerability assessment and secure network configuration.",
        color: "cyan"
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col gap-4"
                    >
                        <span className="text-accent-cyan font-bold tracking-[0.3em] text-sm uppercase font-mono">My Arsenal</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white">Technical <span className="text-gradient">Versatility</span></h2>
                    </motion.div>

                    <div className="flex gap-4">
                        <div className="h-0.5 w-32 bg-white/5 self-center" />
                        <span className="text-white/40 font-mono text-sm self-center">&lt;expertise /&gt;</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.02 }}
                            className="group relative p-8 rounded-3xl glass-card overflow-hidden border border-white/5"
                        >
                            {/* Dynamic Theme Glow */}
                            <div className={`absolute -top-12 -right-12 w-64 h-64 bg-accent-${skill.color}/5 blur-[100px] group-hover:bg-accent-${skill.color}/15 transition-all duration-500`} />

                            <div className="relative z-10 flex flex-col h-full">
                                <div className={`w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center mb-6 group-hover:border-accent-${skill.color}/40 transition-all`}>
                                    {skill.icon}
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2">{skill.title}</h3>
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-[10px] font-bold tracking-widest uppercase text-white/40 px-2 py-0.5 rounded-full border border-white/5">
                                        {skill.level}
                                    </span>
                                </div>
                                <p className="text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
                                    {skill.description}
                                </p>

                                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="text-[10px] font-mono text-accent-cyan pr-2">Learn More</span>
                                    <ChevronRight className="w-4 h-4 text-accent-cyan" />
                                </div>
                            </div>

                            {/* Decorative Corner */}
                            <div className={`absolute bottom-0 right-0 w-8 h-8 transform rotate-45 translate-x-4 translate-y-4 bg-accent-${skill.color}/20 group-hover:scale-150 transition-transform`} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
