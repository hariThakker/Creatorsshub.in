import { Terminal, Github, Mail, ArrowUpRight, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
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
                    <div className="flex flex-col gap-10">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center">
                                <Terminal className="text-white w-7 h-7" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold tracking-tight text-white leading-none font-mono">
                                    HARIVADAN.<span className="text-accent-purple">THAKKER</span>
                                </span>
                                <span className="text-[10px] font-medium tracking-[0.3em] text-white/40 leading-none mt-1 uppercase font-mono">
                                    Dev & Sec Specialist
                                </span>
                            </div>
                        </div>

                        <p className="text-lg text-white/50 max-w-md leading-relaxed">
                            Engineering secure digital experiences with a focus on Flutter development
                            and advanced Cybersecurity principles. Based in Ahmedabad, Gujarat, India.
                        </p>

                        <div className="flex gap-4">
                            {[
                                { Icon: Github, href: "https://github.com/hariThakker/Creatorsshub.in" },
                                { Icon: Mail, href: "mailto:harithakker@creatorsshub.in" }
                            ].map(({ Icon, href }, idx) => (
                                <motion.a
                                    key={idx}
                                    href={href}
                                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                                    className="w-12 h-12 rounded-xl glass border border-white/5 flex items-center justify-center text-white/50 hover:text-white transition-colors"
                                >
                                    <Icon className="w-5 h-5" />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
                        {footerLinks.map((column, idx) => (
                            <div key={idx} className="flex flex-col gap-6">
                                <h4 className="text-white font-bold tracking-[0.2em] text-xs uppercase font-mono opacity-60">{column.title}</h4>
                                <ul className="flex flex-col gap-4">
                                    {column.links.map((link, lIdx) => (
                                        <li key={lIdx}>
                                            <a href="#" className="text-sm font-medium text-white/40 hover:text-accent-purple transition-colors flex items-center gap-1 group font-sans">
                                                {link}
                                                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Newsletter / Status Bar */}
                <div className="flex flex-col lg:flex-row gap-8 items-center justify-between p-10 rounded-[3rem] glass-morphism border border-white/5 mb-20 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/5 to-accent-blue/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex items-center gap-6 relative z-10 w-full lg:w-auto">
                        <div className="w-14 h-14 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-blue shrink-0">
                            <Cpu className="w-6 h-6 animate-pulse" />
                        </div>
                        <div>
                            <h4 className="text-xl font-bold text-white font-mono">Availability Status</h4>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
                                <p className="text-white/40 font-mono text-sm">Active & Responding to inquiries</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 w-full lg:w-auto relative z-10">
                        <button className="w-full lg:w-auto px-10 py-4 rounded-2xl bg-white text-black font-bold whitespace-nowrap hover:bg-accent-purple hover:text-white transition-all font-mono">
                            DOWNLOAD_RESUME
                        </button>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-white/30 text-xs font-mono font-medium text-center md:text-left">
                        © {currentYear} Harivadan Thakker. Built with precision and safety. <br />
                        <span className="opacity-50">Local Deployment: India / UTC+5:30</span>
                    </p>
                    <div className="flex items-center gap-8">
                        <a href="mailto:harithakker@creatorsshub.in" className="flex items-center gap-2 text-xs font-mono font-bold text-accent-cyan hover:underline">
                            <Mail className="w-3 h-3" /> Connect
                        </a>
                        <div className="flex gap-6">
                            <a href="#" className="text-[10px] uppercase tracking-widest text-white/30 hover:text-white transition-colors font-mono">Security Check</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
