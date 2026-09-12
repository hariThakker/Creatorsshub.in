import { motion } from 'framer-motion';
import { Smartphone, ShieldCheck, Zap, Server, Code, Lock } from 'lucide-react';

const specialties = [
    {
        icon: <Smartphone className="w-8 h-8 text-[#DAA464]" />,
        title: "Mobile Architecture",
        description: "Developing robust, scalable Flutter applications with clean architecture and smooth user experiences.",
        badge: "Flutter / Dart"
    },
    {
        icon: <ShieldCheck className="w-8 h-8 text-[#DEC384]" />,
        title: "Cyber Security Audits",
        description: "Specialized in penetration testing, network scanning, vulnerability assessment, and file security.",
        badge: "SecOps / Audit"
    },
    {
        icon: <Server className="w-8 h-8 text-[#767F9E]" />,
        title: "Secure Backends",
        description: "Building hardened APIs with Python and Flask, ensuring strict data integrity and access control.",
        badge: "Python / Flask"
    },
    {
        icon: <Lock className="w-8 h-8 text-[#E8DDB4]" />,
        title: "Hardware Security",
        description: "Designing custom hardware-based authentication using ESP microcontrollers for restricted access.",
        badge: "IoT / Hardware"
    }
];

const Services = () => {
    return (
        <section id="services" className="py-24 bg-[#0D0F14] relative">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="w-13 h-13 p-3 rounded-2xl bg-[#DAA464]/10 border border-[#DAA464]/25 flex items-center justify-center mb-5"
                    >
                        <Code className="text-[#DAA464] w-6 h-6" />
                    </motion.div>
                    <span className="text-[#DAA464] font-bold tracking-[0.25em] text-xs uppercase mb-3 font-mono">Capabilities</span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-[#F7F6F2] mb-5">
                        Expertise & <span className="text-gradient">Specialties</span>
                    </h2>
                    <p className="text-[#767F9E] max-w-xl text-lg font-normal">
                        Bridging high-end software development with industrial-grade security principles.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                    {specialties.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -6 }}
                            className="group relative p-8 lg:p-10 rounded-3xl glass-card border border-[#767F9E]/18 overflow-hidden shadow-xl"
                        >
                            <div className="relative z-10 flex flex-col items-start sm:flex-row gap-6">
                                <div className="shrink-0 w-16 h-16 rounded-2xl bg-[#12151E] border border-[#767F9E]/20 flex items-center justify-center group-hover:border-[#DAA464]/40 group-hover:bg-[#DAA464]/10 transition-all duration-300 shadow-md">
                                    {item.icon}
                                </div>

                                <div className="flex flex-col">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-2xl font-mono font-bold text-[#F7F6F2] flex items-center gap-2">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <span className="text-[11px] font-mono text-[#DAA464] mb-3 uppercase tracking-wider font-semibold">
                                        [{item.badge}]
                                    </span>
                                    <p className="text-[#767F9E] leading-relaxed text-base mb-6 font-normal">
                                        {item.description}
                                    </p>

                                    <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#DEC384] group-hover:text-[#DAA464] transition-colors font-mono">
                                        <span>Production Ready</span>
                                        <Zap className="w-3.5 h-3.5" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
