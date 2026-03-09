import { motion } from 'framer-motion';
import { Smartphone, ShieldCheck, Zap, Server, Code, Lock } from 'lucide-react';

const specialties = [
    {
        icon: <Smartphone className="w-10 h-10" />,
        title: "Mobile Architecture",
        description: "Developing robust, scalable Flutter applications with a focus on seamless UX and rider safety.",
        color: "from-blue-500 to-blue-800",
        glow: "shadow-blue-500/20"
    },
    {
        icon: <ShieldCheck className="w-10 h-10" />,
        title: "Cyber Security Audits",
        description: "Specialized in penetration testing, network scanning, and identifying critical file vulnerabilities.",
        color: "from-emerald-500 to-emerald-800",
        glow: "shadow-emerald-500/20"
    },
    {
        icon: <Server className="w-10 h-10" />,
        title: "Secure Backends",
        description: "Building hardened APIs with Python and Flask, ensuring data integrity and unauthorized access prevention.",
        color: "from-purple-500 to-purple-800",
        glow: "shadow-purple-500/20"
    },
    {
        icon: <Lock className="w-10 h-10" />,
        title: "Hardware Security",
        description: "Designing custom hardware-based authentication using ESP-chips for restricted file system access.",
        color: "from-cyan-500 to-cyan-800",
        glow: "shadow-cyan-500/20"
    }
];

const Services = () => {
    return (
        <section id="services" className="py-24 bg-[#0d0d0f]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6"
                    >
                        <Code className="text-accent-purple w-6 h-6" />
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Expertise & <span className="text-gradient">Specialties</span></h2>
                    <p className="text-white/40 max-w-xl text-lg font-medium">
                        Bridging the gap between high-end software development and industrial-grade security principles.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {specialties.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.02 }}
                            className="group relative p-8 lg:p-12 rounded-[2.5rem] glass-morphism overflow-hidden"
                        >
                            {/* Animated Glow Backdrop */}
                            <div className={`absolute -top-12 -right-12 w-64 h-64 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 blur-[80px] transition-all duration-500`} />

                            <div className="relative z-10 flex flex-col items-start lg:flex-row gap-8">
                                <div className={`shrink-0 w-20 h-20 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white/50 group-hover:text-white transition-all duration-300 group-hover:border-white/20 group-hover:${item.glow} group-hover:shadow-2xl`}>
                                    {item.icon}
                                </div>

                                <div className="flex flex-col">
                                    <h3 className="text-2xl font-mono font-bold text-white mb-4 flex items-center gap-3">
                                        {item.title}
                                        <Zap className="w-5 h-5 text-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </h3>
                                    <p className="text-white/60 leading-relaxed text-lg mb-6">
                                        {item.description}
                                    </p>

                                    <div className="flex items-center gap-4">
                                        <button className="text-sm font-bold tracking-widest uppercase text-accent-cyan hover:text-white transition-colors flex items-center gap-2 group/btn">
                                            Explore Case Study
                                            <div className="w-4 h-0.5 bg-accent-cyan group-hover/btn:w-8 transition-all" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Corner Line */}
                            <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-700">
                                <div className="absolute top-[-2px] right-[-2px] w-[2px] h-full bg-accent-cyan/40" />
                                <div className="absolute top-[-2px] right-[-2px] h-[2px] w-full bg-accent-cyan/40" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
