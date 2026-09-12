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
            icon: <Target className="w-7 h-7 text-[#DAA464]" />,
            title: "The Professional",
            text: "Flutter Developer and Cybersecurity Engineer pursuing a BTech in Computer Science at GLS University."
        },
        {
            icon: <Laptop className="w-7 h-7 text-[#DEC384]" />,
            title: "Tech Stack",
            text: "Expertise in building cross-platform mobile apps with Flutter & Dart, and backend systems with Python & Flask."
        },
        {
            icon: <Shield className="w-7 h-7 text-[#767F9E]" />,
            title: "Security Core",
            text: "Passionate about file security, penetration testing, and implementing hardware-based authentication mechanisms."
        },
    ];

    return (
        <section id="about" className="py-24 relative overflow-hidden bg-[#12151E]/40">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col gap-8"
                    >
                        <span className="text-[#DAA464] font-bold tracking-[0.25em] text-xs uppercase inline-block font-mono">Biography</span>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-[#F7F6F2] leading-tight">
                            Engineering Secure <br /> <span className="text-gradient">Digital Solutions</span>
                        </h2>
                        <p className="text-[#F7F6F2]/70 text-lg leading-relaxed font-normal">
                            I am Harivadan Thakker, a Computer Engineering student with 2+ years of freelancing experience.
                            My work integrates high-performance mobile application development with robust security architecture.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="p-6 rounded-2xl glass border border-[#767F9E]/20 shadow-sm">
                                <div className="flex items-center gap-3 mb-3">
                                    <GraduationCap className="text-[#DAA464] w-5 h-5" />
                                    <h4 className="font-bold text-[#F7F6F2] uppercase text-xs tracking-widest font-mono">Education</h4>
                                </div>
                                <p className="text-sm text-[#767F9E] font-medium">B.Tech In Computer Engineering @ GLS University</p>
                            </div>
                            <div className="p-6 rounded-2xl glass border border-[#767F9E]/20 shadow-sm">
                                <div className="flex items-center gap-3 mb-3">
                                    <Award className="text-[#DEC384] w-5 h-5" />
                                    <h4 className="font-bold text-[#F7F6F2] uppercase text-xs tracking-widest font-mono">Achievements</h4>
                                </div>
                                <p className="text-sm text-[#767F9E] font-medium">1st Position - Inter University IoT Presentation</p>
                            </div>
                        </div>
                    </motion.div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-[#DAA464]/10 blur-[110px] rounded-full pointer-events-none" />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative p-1 rounded-3xl bg-gradient-to-br from-[#DAA464]/30 via-[#767F9E]/20 to-[#DEC384]/30 aspect-square max-w-md mx-auto overflow-hidden group shadow-2xl"
                        >
                            <div className="absolute inset-0 bg-[#12151E] m-0.5 rounded-[calc(1.5rem-2px)] flex items-center justify-center p-8">
                                <div className="flex flex-col gap-6 w-full font-mono text-sm">
                                    <div className="flex justify-between items-center text-[#767F9E] border-b border-[#767F9E]/20 pb-3">
                                        <span># developer_metrics</span>
                                        <Zap className="w-4 h-4 text-[#DAA464]" />
                                    </div>
                                    <div className="flex flex-col gap-4">
                                        <div className="flex justify-between">
                                            <span className="text-[#DEC384]">Experience</span>
                                            <span className="text-[#F7F6F2] font-semibold">2+ Years</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-[#DAA464]">Projects Delivered</span>
                                            <span className="text-[#F7F6F2] font-semibold">12+ Completed</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-[#E8DDB4]">Security Core</span>
                                            <span className="text-[#F7F6F2] font-semibold text-right">Solidify (Hardware Sec)</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-[#767F9E]/20">
                                        <div className="flex justify-between text-xs mb-2">
                                            <span className="text-[#767F9E] uppercase tracking-wider text-[10px]">Flutter Proficiency</span>
                                            <span className="text-[#DAA464] font-bold">85%</span>
                                        </div>
                                        <div className="h-2 w-full rounded-full bg-[#767F9E]/20 overflow-hidden">
                                            <div className="h-full rounded-full bg-gradient-to-r from-[#DAA464] to-[#DEC384]" style={{ width: '85%' }} />
                                        </div>
                                    </div>
                                    <div className="mt-2">
                                        <div className="flex justify-between text-xs mb-2">
                                            <span className="text-[#767F9E] uppercase tracking-wider text-[10px]">Cybersecurity Depth</span>
                                            <span className="text-[#DEC384] font-bold">75%</span>
                                        </div>
                                        <div className="h-2 w-full rounded-full bg-[#767F9E]/20 overflow-hidden">
                                            <div className="h-full rounded-full bg-gradient-to-r from-[#767F9E] to-[#DEC384]" style={{ width: '75%' }} />
                                        </div>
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
                            whileHover={{ y: -8 }}
                            className="glass-card p-10 rounded-3xl relative overflow-hidden group shadow-lg"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-[#767F9E]/10 flex items-center justify-center mb-8 border border-[#767F9E]/20 group-hover:border-[#DAA464]/40 group-hover:bg-[#DAA464]/10 transition-all">
                                {item.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-[#F7F6F2] mb-4">{item.title}</h3>
                            <p className="text-[#767F9E] leading-relaxed font-normal">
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
