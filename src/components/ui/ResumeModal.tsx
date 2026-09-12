import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, Shield, Code, Cpu, Smartphone, Award, GraduationCap, Mail, Phone, MapPin, Github, ExternalLink, CheckCircle2 } from 'lucide-react';

interface ResumeModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ResumeModal = ({ isOpen, onClose }: ResumeModalProps) => {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleKeyDown);
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    const handlePrint = () => {
        window.print();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-0 md:p-6 overflow-y-auto">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-[#0D0F14]/90 backdrop-blur-xl z-0 no-print"
                    />

                    {/* Modal Window Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="relative z-10 w-full max-w-5xl h-full md:h-[92vh] bg-[#12151E] border border-[#767F9E]/25 rounded-none md:rounded-3xl shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Top Action Header */}
                        <div className="px-6 py-4 border-b border-[#767F9E]/20 bg-[#0D0F14]/80 backdrop-blur-md flex items-center justify-between shrink-0 no-print">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-[#DAA464]/15 border border-[#DAA464]/30 flex items-center justify-center">
                                    <Shield className="w-4 h-4 text-[#DAA464]" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-mono font-bold text-[#F7F6F2] leading-none">
                                        HARIVADAN THAKKER <span className="text-[#DAA464]">// RESUME</span>
                                    </h3>
                                    <span className="text-[10px] font-mono text-[#767F9E]">Verified Credentials & Technical Dossier</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <a
                                    href="/Harivadan_Thakker_Resume.pdf"
                                    download="Harivadan_Thakker_Resume.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#DAA464] to-[#DEC384] text-[#0D0F14] text-xs font-mono font-bold flex items-center gap-2 hover:shadow-[0_0_15px_rgba(218,164,100,0.4)] transition-all shadow-md cursor-pointer"
                                >
                                    <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                                    <span className="hidden sm:inline">Download PDF</span>
                                </a>

                                <button
                                    onClick={handlePrint}
                                    className="px-3.5 py-2 rounded-xl glass border border-[#767F9E]/20 text-[#F7F6F2] hover:text-[#DAA464] text-xs font-mono font-semibold flex items-center gap-2 transition-colors"
                                >
                                    <Printer className="w-3.5 h-3.5" />
                                    <span className="hidden sm:inline">Print</span>
                                </button>

                                <button
                                    onClick={onClose}
                                    className="w-9 h-9 rounded-xl glass border border-[#767F9E]/20 text-[#767F9E] hover:text-[#F7F6F2] hover:border-[#DAA464]/40 flex items-center justify-center transition-all"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Resume Content Body */}
                        <div className="printable-resume flex-1 overflow-y-auto p-6 md:p-10 space-y-10 custom-scrollbar text-[#F7F6F2]">
                            {/* Profile Header */}
                            <div className="p-8 rounded-2xl glass-card border border-[#767F9E]/20 relative overflow-hidden bg-gradient-to-br from-[#171A23] to-[#12151E]">
                                <div className="flex flex-col lg:flex-row justify-between gap-6">
                                    <div className="flex flex-col gap-3">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="px-3 py-1 rounded-md bg-[#DAA464]/10 border border-[#DAA464]/25 text-[10px] font-mono font-bold text-[#DAA464] uppercase tracking-wider">
                                                Full Stack & Cybersecurity Engineer
                                            </span>
                                            <span className="px-3 py-1 rounded-md bg-[#767F9E]/10 border border-[#767F9E]/25 text-[10px] font-mono font-bold text-[#DEC384] uppercase tracking-wider">
                                                2+ Years Freelance Exp
                                            </span>
                                        </div>
                                        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#F7F6F2] font-sans">
                                            Harivadan Thakker
                                        </h1>
                                        <p className="text-base text-[#767F9E] max-w-xl font-normal leading-relaxed">
                                            Passionate developer synthesizing high-performance Flutter mobile applications with robust penetration testing and zero-trust security architecture.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 font-mono text-xs text-[#767F9E] shrink-0 border-t lg:border-t-0 lg:border-l border-[#767F9E]/20 pt-4 lg:pt-0 lg:pl-6">
                                        <div className="flex items-center gap-2.5">
                                            <Mail className="w-4 h-4 text-[#DAA464]" />
                                            <a href="mailto:harithakker@creatorsshub.in" className="hover:text-[#DAA464] transition-colors">
                                                harithakker@creatorsshub.in
                                            </a>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <Phone className="w-4 h-4 text-[#DEC384]" />
                                            <span>+91 94848 79368</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <MapPin className="w-4 h-4 text-[#767F9E]" />
                                            <span>Ahmedabad, Gujarat, India</span>
                                        </div>
                                        <div className="flex items-center gap-2.5">
                                            <Github className="w-4 h-4 text-[#E8DDB4]" />
                                            <a href="https://github.com/hariThakker/Creatorsshub.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#DAA464] transition-colors">
                                                github.com/hariThakker
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Executive Summary */}
                            <div>
                                <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#DAA464] mb-3 flex items-center gap-2">
                                    <Code className="w-4 h-4" /> Executive Summary
                                </h4>
                                <div className="p-6 rounded-2xl glass border border-[#767F9E]/18 leading-relaxed text-sm text-[#F7F6F2]/80 font-normal">
                                    Computer Engineering undergraduate with extensive field experience delivering production-ready mobile apps and hardened web services. Specialized in Dart/Flutter cross-platform engineering, Python backend microservices, hardware authentication tokens (ESP-32), network vulnerability scanning, and cryptographic storage. Committed to clean code, zero-trust security, and exceptional user experiences.
                                </div>
                            </div>

                            {/* Technical Competencies Grid */}
                            <div>
                                <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#DAA464] mb-4 flex items-center gap-2">
                                    <Cpu className="w-4 h-4" /> Technical Competencies
                                </h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
                                    <div className="p-5 rounded-2xl glass border border-[#767F9E]/18">
                                        <div className="flex items-center justify-between mb-3 border-b border-[#767F9E]/15 pb-2">
                                            <span className="font-bold text-[#DAA464]">Mobile Development</span>
                                            <Smartphone className="w-4 h-4 text-[#DAA464]" />
                                        </div>
                                        <ul className="space-y-1.5 text-[#767F9E]">
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#DAA464]" /> Flutter & Dart SDK</li>
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#DAA464]" /> State Management (BLoC / Provider)</li>
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#DAA464]" /> Clean Architecture & REST Integration</li>
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#DAA464]" /> Custom Animations & Native Plugins</li>
                                        </ul>
                                    </div>

                                    <div className="p-5 rounded-2xl glass border border-[#767F9E]/18">
                                        <div className="flex items-center justify-between mb-3 border-b border-[#767F9E]/15 pb-2">
                                            <span className="font-bold text-[#DEC384]">Cybersecurity & SecOps</span>
                                            <Shield className="w-4 h-4 text-[#DEC384]" />
                                        </div>
                                        <ul className="space-y-1.5 text-[#767F9E]">
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#DEC384]" /> Penetration Testing & Reconnaissance</li>
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#DEC384]" /> Network Scanning & Packet Analysis</li>
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#DEC384]" /> AES / Cryptographic Encryption</li>
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#DEC384]" /> OWASP Vulnerability Mitigation</li>
                                        </ul>
                                    </div>

                                    <div className="p-5 rounded-2xl glass border border-[#767F9E]/18">
                                        <div className="flex items-center justify-between mb-3 border-b border-[#767F9E]/15 pb-2">
                                            <span className="font-bold text-[#E8DDB4]">Backend Engineering</span>
                                            <Code className="w-4 h-4 text-[#E8DDB4]" />
                                        </div>
                                        <ul className="space-y-1.5 text-[#767F9E]">
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#E8DDB4]" /> Python & Flask Microservices</li>
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#E8DDB4]" /> REST API Security & JWT Authentication</li>
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#E8DDB4]" /> Relational SQL Databases & Firebase</li>
                                        </ul>
                                    </div>

                                    <div className="p-5 rounded-2xl glass border border-[#767F9E]/18">
                                        <div className="flex items-center justify-between mb-3 border-b border-[#767F9E]/15 pb-2">
                                            <span className="font-bold text-[#767F9E]">Hardware & IoT Security</span>
                                            <Cpu className="w-4 h-4 text-[#767F9E]" />
                                        </div>
                                        <ul className="space-y-1.5 text-[#767F9E]">
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#767F9E]" /> ESP32 / ESP8266 Microcontrollers</li>
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#767F9E]" /> Physical Hardware Security Tokens</li>
                                            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#767F9E]" /> Embedded Device Interfacing</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Featured Work & Project Architecture */}
                            <div>
                                <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#DAA464] mb-4 flex items-center gap-2">
                                    <Smartphone className="w-4 h-4" /> Production Projects & Architecture
                                </h4>
                                <div className="space-y-4">
                                    {[
                                        {
                                            title: "MotoDash - Rider Safety Application",
                                            tech: "Flutter / Firebase / GPS Telemetry",
                                            desc: "Engineered a real-time mobile rider safety system equipped with manual/automated SOS trigger capabilities, fall detection algorithms, and live GPS location transmission.",
                                            badge: "Mobile Production"
                                        },
                                        {
                                            title: "Solidify - Hardware File Security System",
                                            tech: "ESP Microcontrollers / C++ / Cryptography",
                                            desc: "Designed an isolated hardware-enforced authentication mechanism utilizing ESP chips to protect restricted filesystems from unauthorized physical and network breaches.",
                                            badge: "Hardware Security"
                                        },
                                        {
                                            title: "Chat Book - Secure P2P Messaging Platform",
                                            tech: "Flutter / Custom Encryption / P2P",
                                            desc: "Developed a peer-to-peer messaging application prioritizing privacy with username-based discovery and custom client-side encryption payload verification.",
                                            badge: "Privacy App"
                                        },
                                        {
                                            title: "NetScan Pro - IoT Vulnerability Audit Utility",
                                            tech: "Python / Network Protocols / Pentesting",
                                            desc: "Built a network scanning and security auditing tool designed to inspect IoT node perimeters and discover unencrypted protocol exposure.",
                                            badge: "SecOps Tool"
                                        }
                                    ].map((proj, idx) => (
                                        <div key={idx} className="p-6 rounded-2xl glass border border-[#767F9E]/18 hover:border-[#DAA464]/30 transition-colors">
                                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-2">
                                                <h5 className="text-base font-bold text-[#F7F6F2] font-sans">{proj.title}</h5>
                                                <span className="text-[10px] font-mono font-bold text-[#DAA464] px-2.5 py-0.5 rounded bg-[#DAA464]/10 border border-[#DAA464]/20">
                                                    {proj.badge}
                                                </span>
                                            </div>
                                            <span className="text-xs font-mono text-[#DEC384] block mb-2">{proj.tech}</span>
                                            <p className="text-xs text-[#767F9E] leading-relaxed font-normal">{proj.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Education & Certifications */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#DAA464] mb-3 flex items-center gap-2">
                                        <GraduationCap className="w-4 h-4" /> Education
                                    </h4>
                                    <div className="p-6 rounded-2xl glass border border-[#767F9E]/18 space-y-2">
                                        <h5 className="text-sm font-bold text-[#F7F6F2]">B.Tech in Computer Engineering</h5>
                                        <span className="text-xs font-mono text-[#DEC384] block">GLS University, Ahmedabad</span>
                                        <p className="text-xs text-[#767F9E]">Focusing on software development, data structures, cloud architectures, and computer security.</p>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#DAA464] mb-3 flex items-center gap-2">
                                        <Award className="w-4 h-4" /> Certifications & Honors
                                    </h4>
                                    <div className="p-6 rounded-2xl glass border border-[#767F9E]/18 space-y-3 font-mono text-xs text-[#767F9E]">
                                        <div className="flex items-start gap-2">
                                            <Award className="w-4 h-4 text-[#DAA464] shrink-0 mt-0.5" />
                                            <div>
                                                <span className="text-[#F7F6F2] font-bold block">1st Position - Inter University IoT Idea Presentation</span>
                                                <span className="text-[10px] text-[#767F9E]">Awarded for hardware file security architecture.</span>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2 pt-2 border-t border-[#767F9E]/15">
                                            <Award className="w-4 h-4 text-[#DEC384] shrink-0 mt-0.5" />
                                            <div>
                                                <span className="text-[#F7F6F2] font-bold block">Advance Diploma in Cyber Security</span>
                                                <span className="text-[10px] text-[#767F9E]">Issued by CyberOctet Certified.</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Direct Engagement CTA Banner */}
                            <div className="p-8 rounded-3xl glass-morphism border border-[#DAA464]/30 bg-gradient-to-r from-[#DAA464]/10 via-[#DEC384]/5 to-[#12151E] flex flex-col sm:flex-row items-center justify-between gap-6 no-print">
                                <div>
                                    <h4 className="text-xl font-bold text-[#F7F6F2] font-sans">Ready to initiate a project or security consultation?</h4>
                                    <p className="text-xs text-[#767F9E] font-mono mt-1">Direct inquiries receive response within 24 business hours.</p>
                                </div>
                                <a
                                    href="#contact"
                                    onClick={onClose}
                                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#DAA464] to-[#DEC384] text-[#0D0F14] text-xs font-mono font-bold whitespace-nowrap flex items-center gap-2 hover:shadow-[0_0_20px_rgba(218,164,100,0.4)] transition-all shadow-md"
                                >
                                    Initiate Direct Message <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ResumeModal;
