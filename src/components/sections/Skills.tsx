import { motion } from 'framer-motion';
import { Smartphone, Layout, ShieldAlert, Cpu, Database, Network, ChevronRight } from 'lucide-react';

const skills = [
    {
        icon: <Smartphone className="w-7 h-7 text-[#DAA464]" />,
        title: "Flutter & Dart",
        level: "Expert",
        description: "Building production-grade cross-platform apps with clean architecture & BLoC/Provider.",
    },
    {
        icon: <Layout className="w-7 h-7 text-[#DEC384]" />,
        title: "Full Stack Web",
        level: "Advanced",
        description: "Responsive frontends paired with scalable Python and Flask REST APIs.",
    },
    {
        icon: <ShieldAlert className="w-7 h-7 text-[#767F9E]" />,
        title: "Cyber Security",
        level: "Practitioner",
        description: "Penetration testing, network analysis, and secure software development lifecycles.",
    },
    {
        icon: <Cpu className="w-7 h-7 text-[#E8DDB4]" />,
        title: "IoT & Hardware Sec",
        level: "Intermediate",
        description: "ESP microcontrollers for hardware authentication & physical device security.",
    },
    {
        icon: <Database className="w-7 h-7 text-[#DAA464]" />,
        title: "Data Encryption",
        level: "Advanced",
        description: "Implementing cryptographic protocols and secure local/cloud storage schemas.",
    },
    {
        icon: <Network className="w-7 h-7 text-[#DEC384]" />,
        title: "Network Audit",
        level: "Intermediate",
        description: "Vulnerability scanning, packet analysis, and secure infrastructure design.",
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-24 relative overflow-hidden bg-[#12151E]/30">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="flex flex-col gap-3"
                    >
                        <span className="text-[#DAA464] font-bold tracking-[0.25em] text-xs uppercase font-mono">My Arsenal</span>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-[#F7F6F2]">
                            Technical <span className="text-gradient">Versatility</span>
                        </h2>
                    </motion.div>

                    <div className="flex gap-3 items-center">
                        <div className="h-0.5 w-24 bg-[#767F9E]/20" />
                        <span className="text-[#767F9E] font-mono text-xs uppercase tracking-wider">&lt;expertise /&gt;</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.07, duration: 0.5 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            className="group relative p-8 rounded-3xl glass-card border border-[#767F9E]/18 shadow-lg flex flex-col justify-between"
                        >
                            <div>
                                <div className="w-14 h-14 rounded-2xl bg-[#12151E] border border-[#767F9E]/20 flex items-center justify-center mb-6 group-hover:border-[#DAA464]/40 group-hover:bg-[#DAA464]/10 transition-all shadow-sm">
                                    {skill.icon}
                                </div>

                                <h3 className="text-xl font-bold text-[#F7F6F2] mb-2">{skill.title}</h3>
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-[10px] font-bold font-mono tracking-widest uppercase text-[#DAA464] px-2.5 py-0.5 rounded-md bg-[#DAA464]/10 border border-[#DAA464]/20">
                                        {skill.level}
                                    </span>
                                </div>
                                <p className="text-sm text-[#767F9E] leading-relaxed font-normal">
                                    {skill.description}
                                </p>
                            </div>

                            <div className="mt-8 pt-4 border-t border-[#767F9E]/15 flex items-center justify-between opacity-80 group-hover:opacity-100 transition-opacity">
                                <span className="text-[11px] font-mono text-[#DEC384] font-semibold">Security Audited</span>
                                <ChevronRight className="w-4 h-4 text-[#DAA464] group-hover:translate-x-1 transition-transform" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
