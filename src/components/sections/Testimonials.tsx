import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ChevronLeft, ChevronRight, Award, Trophy, Star } from 'lucide-react';

const achievements = [
    {
        title: "1st Position - IoT Presentation",
        issuer: "Inter University IoT Idea Presentation",
        content: "Recognized for designing a secure hardware-based authentication system for file protection.",
        icon: <Trophy className="w-10 h-10 text-accent-cyan" />,
        badge: "iot-excellence"
    },
    {
        title: "Advance Diploma In Cyber Security",
        issuer: "CyberOctet",
        content: "Professional certification focused on ethical hacking, network scanning, and digital forensics.",
        icon: <Award className="w-10 h-10 text-accent-purple" />,
        badge: "cyber-security"
    },
    {
        title: "Flutter Bootcamp (0 to 100)",
        issuer: "Udemy Certified",
        content: "Complete mastery of Flutter & Dart for cross-platform application development with real-world state management.",
        icon: <Star className="w-10 h-10 text-accent-blue" />,
        badge: "mobile-dev"
    }
];

const Testimonials = () => {
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const next = () => {
        setDirection(1);
        setIndex((prev) => (prev + 1) % achievements.length);
    };

    const prev = () => {
        setDirection(-1);
        setIndex((prev) => (prev - 1 + achievements.length) % achievements.length);
    };

    useEffect(() => {
        const timer = setInterval(next, 6000);
        return () => clearInterval(timer);
    }, []);

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 300 : -300,
            opacity: 0,
            scale: 0.8
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5 }
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 300 : -300,
            opacity: 0,
            scale: 0.8,
            transition: { duration: 0.5 }
        })
    };

    return (
        <section id="testimonials" className="py-24 relative bg-[#0a0a0b] overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-accent-blue font-bold tracking-[0.3em] text-xs uppercase font-mono">Recognitions</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Milestones & <span className="text-gradient">Awards</span></h2>
                    <p className="text-white/40 text-lg font-mono">Verified Expertise & Industry Acknowledgements</p>
                </div>

                <div className="relative max-w-4xl mx-auto h-[450px] flex items-center justify-center">
                    <AnimatePresence initial={false} custom={direction}>
                        <motion.div
                            key={index}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            className="absolute inset-0 px-6"
                        >
                            <div className="h-full glass-morphism rounded-[3rem] p-10 md:p-16 flex flex-col items-center justify-center text-center relative overflow-hidden group border border-white/5">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/5 rounded-full blur-3xl" />
                                <Terminal className="w-16 h-16 text-accent-blue/10 absolute top-10 left-10" />

                                <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform">
                                    {achievements[index].icon}
                                </div>

                                <span className="px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-[10px] font-mono font-bold text-accent-blue uppercase tracking-widest mb-4">
                                    #{achievements[index].badge}
                                </span>

                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                                    {achievements[index].title}
                                </h3>
                                <span className="text-sm font-bold text-white/40 uppercase tracking-widest mb-6">
                                    ISSUED BY: {achievements[index].issuer}
                                </span>

                                <p className="text-lg text-white/60 leading-relaxed font-medium max-w-2xl">
                                    {achievements[index].content}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Controls */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-8 z-20">
                        <button onClick={prev} className="p-4 rounded-full glass border border-white/5 hover:border-accent-blue/30 transition-all text-white/50 hover:text-white">
                            <ChevronLeft />
                        </button>
                    </div>
                    <div className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-8 z-20">
                        <button onClick={next} className="p-4 rounded-full glass border border-white/5 hover:border-accent-blue/30 transition-all text-white/50 hover:text-white">
                            <ChevronRight />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
