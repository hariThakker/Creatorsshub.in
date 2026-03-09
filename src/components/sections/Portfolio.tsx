import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Smartphone, Shield, Lock, MessageSquare } from 'lucide-react';

const categories = ["All", "Mobile", "Security", "Web"];

const projects = [
    {
        id: 1,
        category: "Mobile",
        title: "MotoDash",
        description: "Rider safety app with manual/auto SOS and fall detection using live location.",
        icon: <Smartphone className="w-5 h-5" />,
        img: "/assets/projects/motodash.png"
    },
    {
        id: 2,
        category: "Security",
        title: "Solidify",
        description: "Hardware-based file security system using ESP-chips for restricted access.",
        icon: <Lock className="w-5 h-5" />,
        img: "/assets/projects/solidify.png"
    },
    {
        id: 3,
        category: "Mobile",
        title: "Chat Book",
        description: "Secure P2P chatting app based on usernames and custom encryption.",
        icon: <MessageSquare className="w-5 h-5" />,
        img: "/assets/projects/chatbook.png"
    },
    {
        id: 4,
        category: "Security",
        title: "NetScan Pro",
        description: "Advanced network scanning tool for identifying IoT vulnerabilities.",
        icon: <Shield className="w-5 h-5" />,
        img: "/assets/projects/netscan.png"
    }
];

const Portfolio = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter(project => project.category === activeCategory);

    return (
        <section id="portfolio" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
                    <div className="flex flex-col gap-2">
                        <span className="text-accent-cyan font-bold tracking-[0.3em] text-sm uppercase font-mono">My Creations</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white">Featured <span className="text-gradient">Projects</span></h2>
                    </div>

                    <div className="flex flex-wrap gap-4 glass p-2 rounded-2xl">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2 rounded-xl text-xs font-bold font-mono transition-all duration-300 ${activeCategory === cat
                                        ? 'bg-accent-cyan text-black'
                                        : 'bg-transparent text-white/50 hover:text-white'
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
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4 }}
                                className="group relative rounded-[2.5rem] overflow-hidden glass-card border border-white/5 h-[400px]"
                            >
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 brightness-[0.4] group-hover:brightness-[0.3]"
                                />

                                <div className="relative z-10 h-full p-10 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-accent-cyan">
                                                {project.icon}
                                            </div>
                                            <span className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">{project.category}</span>
                                        </div>
                                        <h3 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">{project.title}</h3>
                                        <p className="text-white/80 text-lg leading-relaxed max-w-sm drop-shadow-md">
                                            {project.description}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <motion.a
                                            href="#"
                                            whileHover={{ scale: 1.1 }}
                                            className="flex items-center gap-2 text-sm font-bold text-white hover:text-accent-cyan transition-colors font-mono"
                                        >
                                            <Github className="w-4 h-4" /> SOURCE
                                        </motion.a>
                                        <motion.a
                                            href="#"
                                            whileHover={{ scale: 1.1 }}
                                            className="flex items-center gap-2 text-sm font-bold text-white hover:text-accent-cyan transition-colors font-mono"
                                        >
                                            <ExternalLink className="w-4 h-4" /> LIVE DEMO
                                        </motion.a>
                                    </div>
                                </div>

                                {/* Hover Glow */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/10 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
