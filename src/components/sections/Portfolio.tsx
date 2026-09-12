import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Smartphone, Shield, Lock, MessageSquare } from 'lucide-react';

const categories = ["All", "Mobile", "Security", "Web"];

const projects = [
    {
        id: 1,
        category: "Mobile",
        title: "MotoDash",
        description: "Rider safety app with manual/auto SOS and fall detection using live telemetry.",
        icon: <Smartphone className="w-5 h-5 text-[#DAA464]" />,
        img: "/assets/projects/motodash.png"
    },
    {
        id: 2,
        category: "Security",
        title: "Solidify",
        description: "Hardware-based file security system using ESP microcontrollers for restricted physical access.",
        icon: <Lock className="w-5 h-5 text-[#DEC384]" />,
        img: "/assets/projects/solidify.png"
    },
    {
        id: 3,
        category: "Mobile",
        title: "Chat Book",
        description: "Secure P2P chatting application utilizing custom end-to-end encryption protocols.",
        icon: <MessageSquare className="w-5 h-5 text-[#E8DDB4]" />,
        img: "/assets/projects/chatbook.png"
    },
    {
        id: 4,
        category: "Security",
        title: "NetScan Pro",
        description: "Advanced network assessment and vulnerability scanning utility for IoT ecosystems.",
        icon: <Shield className="w-5 h-5 text-[#767F9E]" />,
        img: "/assets/projects/netscan.png"
    }
];

const Portfolio = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter(project => project.category === activeCategory);

    return (
        <section id="portfolio" className="py-24 relative overflow-hidden bg-[#0D0F14]">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div className="flex flex-col gap-3">
                        <span className="text-[#DAA464] font-bold tracking-[0.25em] text-xs uppercase font-mono">My Works</span>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-[#F7F6F2]">
                            Featured <span className="text-gradient">Projects</span>
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2.5 glass p-2 rounded-2xl border border-[#767F9E]/20">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2.5 rounded-xl text-xs font-bold font-mono transition-all duration-300 relative ${activeCategory === cat
                                        ? 'bg-gradient-to-r from-[#DAA464] to-[#DEC384] text-[#0D0F14] shadow-md'
                                        : 'bg-transparent text-[#767F9E] hover:text-[#F7F6F2]'
                                    }`}
                            >
                                {cat.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                key={project.id}
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className="group relative rounded-3xl overflow-hidden glass-card border border-[#767F9E]/18 h-[390px] shadow-xl"
                            >
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105 brightness-[0.35] group-hover:brightness-[0.25]"
                                />

                                <div className="relative z-10 h-full p-8 md:p-10 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-10 h-10 rounded-xl glass border border-[#767F9E]/25 flex items-center justify-center bg-[#12151E]/60 shadow-sm">
                                                {project.icon}
                                            </div>
                                            <span className="text-xs font-mono font-semibold text-[#DAA464] uppercase tracking-widest">
                                                [{project.category}]
                                            </span>
                                        </div>
                                        <h3 className="text-3xl font-extrabold text-[#F7F6F2] mb-3 drop-shadow-md">{project.title}</h3>
                                        <p className="text-[#F7F6F2]/75 text-base leading-relaxed max-w-md font-normal">
                                            {project.description}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-6 pt-4">
                                        <motion.a
                                            href="https://github.com/hariThakker/Creatorsshub.in"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.05 }}
                                            className="flex items-center gap-2 text-xs font-bold text-[#DEC384] hover:text-[#DAA464] transition-colors font-mono tracking-wider"
                                        >
                                            <Github className="w-4 h-4" /> SOURCE CODE
                                        </motion.a>
                                        <motion.a
                                            href="#contact"
                                            whileHover={{ scale: 1.05 }}
                                            className="flex items-center gap-2 text-xs font-bold text-[#E8DDB4] hover:text-[#DAA464] transition-colors font-mono tracking-wider"
                                        >
                                            <ExternalLink className="w-4 h-4" /> REQUEST DEMO
                                        </motion.a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
