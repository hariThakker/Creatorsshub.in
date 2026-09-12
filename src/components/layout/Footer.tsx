import { Terminal, Github, Mail, ArrowUpRight, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

interface FooterProps {
    onOpenResume?: () => void;
}

const Footer = ({ onOpenResume }: FooterProps) => {
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        {
            title: "Navigation",
            links: ["About Me", "My Expertise", "Projects", "Contact"]
        },
        {
            title: "Tech Stack",
            links: ["Flutter", "Python / Flask", "Cyber Security", "Pentesting"]
        },
        {
            title: "Legals",
            links: ["Privacy Policy", "Sitemap", "Cookie Policy"]
        }
    ];

    return (
        <footer className="pt-24 pb-12 relative overflow-hidden bg-transparent">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
                    {/* Brand Info */}
                    <div className="flex flex-col gap-8">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#DAA464] to-[#DEC384] flex items-center justify-center shadow-md">
                                <Terminal className="text-[#0D0F14] w-6 h-6 stroke-[2.5]" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-extrabold tracking-tight text-[#F7F6F2] leading-none font-mono">
                                    HARIVADAN.<span className="text-[#DAA464]">THAKKER</span>
                                </span>
                                <span className="text-[10px] font-semibold tracking-[0.25em] text-[#767F9E] leading-none mt-1 uppercase font-mono">
                                    Dev & Sec Specialist
                                </span>
                            </div>
                        </div>

                        <p className="text-base text-[#767F9E] max-w-md leading-relaxed font-normal">
                            Engineering secure, high-performance digital experiences with a focus on Flutter mobile development
                            and advanced Cybersecurity principles. Based in Ahmedabad, India.
                        </p>

                        <div className="flex gap-3">
                            {[
                                { Icon: Github, href: "https://github.com/hariThakker/Creatorsshub.in" },
                                { Icon: Mail, href: "mailto:harithakker@creatorsshub.in" }
                            ].map(({ Icon, href }, idx) => (
                                <motion.a
                                    key={idx}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.08, borderColor: 'rgba(218, 164, 100, 0.4)' }}
                                    className="w-11 h-11 rounded-xl glass border border-[#767F9E]/20 flex items-center justify-center text-[#767F9E] hover:text-[#DAA464] transition-colors shadow-sm"
                                >
                                    <Icon className="w-5 h-5" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
                        {footerLinks.map((column, idx) => (
                            <div key={idx} className="flex flex-col gap-5">
                                <h4 className="text-[#F7F6F2] font-bold tracking-[0.2em] text-xs uppercase font-mono">{column.title}</h4>
                                <ul className="flex flex-col gap-3">
                                    {column.links.map((link, lIdx) => (
                                        <li key={lIdx}>
                                            <a href="#contact" className="text-sm font-normal text-[#767F9E] hover:text-[#DAA464] transition-colors flex items-center gap-1 group font-sans">
                                                {link}
                                                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#DAA464]" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Status Bar */}
                <div className="flex flex-col lg:flex-row gap-8 items-center justify-between p-8 rounded-3xl glass-morphism border border-[#767F9E]/20 mb-16 relative overflow-hidden group shadow-xl">
                    <div className="flex items-center gap-5 relative z-10 w-full lg:w-auto">
                        <div className="w-12 h-12 rounded-2xl bg-[#DAA464]/10 border border-[#DAA464]/25 flex items-center justify-center text-[#DAA464] shrink-0">
                            <Cpu className="w-6 h-6 animate-pulse" />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-[#F7F6F2] font-mono">Availability & Credentials</h4>
                            <div className="flex items-center gap-2 mt-0.5">
                                <div className="w-2 h-2 rounded-full bg-[#DAA464] animate-pulse" />
                                <p className="text-[#767F9E] font-mono text-xs">Available for select client projects & security consultations</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto relative z-10">
                        <button
                            onClick={onOpenResume}
                            className="w-full lg:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#DAA464] to-[#DEC384] text-[#0D0F14] font-bold text-center hover:shadow-[0_0_20px_rgba(218,164,100,0.4)] transition-all font-mono text-sm shadow-md"
                        >
                            VIEW_RESUME_&_DOSSIER
                        </button>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-[#767F9E]/15 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-[#767F9E] text-xs font-mono text-center md:text-left leading-relaxed">
                        © {currentYear} Harivadan Thakker. Built with precision, performance & safety. <br />
                        <span className="opacity-70">Location: Ahmedabad, India / UTC+5:30</span>
                    </p>
                    <div className="flex items-center gap-6">
                        <a href="mailto:harithakker@creatorsshub.in" className="flex items-center gap-2 text-xs font-mono font-bold text-[#DAA464] hover:underline">
                            <Mail className="w-3.5 h-3.5" /> harithakker@creatorsshub.in
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
