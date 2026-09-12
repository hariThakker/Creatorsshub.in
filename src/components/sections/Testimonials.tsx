import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ChevronLeft, ChevronRight, Award, Trophy, Star } from 'lucide-react';

const achievements = [
    {
        title: "1st Position - IoT Presentation",
        issuer: "Inter University IoT Idea Presentation",
        content: "Recognized for designing a secure hardware-based authentication system for restricted file access.",
        icon: <Trophy className="w-9 h-9 text-[#DAA464]" />,
        badge: "iot-excellence"
    },
    {
        title: "Advance Diploma In Cyber Security",
        issuer: "CyberOctet Certified",
        content: "Professional certification focused on ethical hacking, network scanning, vulnerability assessment, and digital forensics.",
        icon: <Award className="w-9 h-9 text-[#DEC384]" />,
        badge: "cyber-security"
    },
    {
        title: "Flutter Bootcamp (0 to 100)",
        issuer: "Udemy Professional Certification",
        content: "Mastery of Flutter & Dart cross-platform application development with real-world state management & clean architecture.",
        icon: <Star className="w-9 h-9 text-[#E8DDB4]" />,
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
            x: direction > 0 ? 250 : -250,
            opacity: 0,
            scale: 0.92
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
            x: direction < 0 ? 250 : -250,
            opacity: 0,
            scale: 0.92,
            transition: { duration: 0.5 }
        })
    };

    return (
        <section id="testimonials" className="py-24 relative bg-[#0D0F14] overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-[#DAA464] font-bold tracking-[0.25em] text-xs uppercase font-mono mb-2 inline-block">Recognitions</span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-[#F7F6F2] mb-3">
                        Milestones & <span className="text-gradient">Awards</span>
                    </h2>
                    <p className="text-[#767F9E] text-base font-mono">Verified Industry Acknowledgements & Credentials</p>
                </div>

                <div className="relative max-w-4xl mx-auto h-[420px] flex items-center justify-center">
                    <AnimatePresence initial={false} custom={direction}>
                        <motion.div
                            key={index}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            className="absolute inset-0 px-4 md:px-6"
                        >
                            <div className="h-full glass-morphism rounded-3xl p-8 md:p-14 flex flex-col items-center justify-center text-center relative overflow-hidden group border border-[#767F9E]/20 shadow-2xl">
                                <Terminal className="w-14 h-14 text-[#767F9E]/10 absolute top-8 left-8 pointer-events-none" />

                                <div className="w-16 h-16 rounded-2xl bg-[#12151E] flex items-center justify-center mb-6 border border-[#767F9E]/20 group-hover:border-[#DAA464]/40 transition-colors shadow-md">
                                    {achievements[index].icon}
                                </div>

                                <span className="px-3 py-1 rounded-md bg-[#DAA464]/10 border border-[#DAA464]/25 text-[11px] font-mono font-bold text-[#DAA464] uppercase tracking-widest mb-3">
                                    #{achievements[index].badge}
                                </span>

                                <h3 className="text-2xl md:text-3xl font-extrabold text-[#F7F6F2] mb-2">
                                    {achievements[index].title}
                                </h3>
                                <span className="text-xs font-bold text-[#767F9E] uppercase tracking-widest mb-5 font-mono">
                                    ISSUED BY: {achievements[index].issuer}
                                </span>

                                <p className="text-base text-[#F7F6F2]/75 leading-relaxed font-normal max-w-2xl">
                                    {achievements[index].content}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Controls */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-8 z-20">
                        <button onClick={prev} className="p-3.5 rounded-2xl glass border border-[#767F9E]/20 hover:border-[#DAA464]/40 transition-all text-[#767F9E] hover:text-[#DAA464] shadow-md">
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-8 z-20">
                        <button onClick={next} className="p-3.5 rounded-2xl glass border border-[#767F9E]/20 hover:border-[#DAA464]/40 transition-all text-[#767F9E] hover:text-[#DAA464] shadow-md">
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
