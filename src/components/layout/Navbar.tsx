import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Menu, X, Code2, ShieldCheck } from 'lucide-react';

interface NavbarProps {
    onOpenResume?: () => void;
}

const Navbar = ({ onOpenResume }: NavbarProps) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Expertise', href: '#services' },
        { name: 'Projects', href: '#portfolio' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'
                }`}
        >
            <div className="container mx-auto px-6">
                <div className={`relative flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500 ${isScrolled ? 'glass-morphism bg-[#12151E]/80' : 'bg-transparent'
                    }`}>
                    {/* Logo */}
                    <a href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#DAA464] to-[#DEC384] flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(218,164,100,0.4)] transition-all duration-300">
                            <Terminal className="text-[#0D0F14] w-5 h-5 font-bold stroke-[2.5]" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-base font-bold tracking-tight text-[#F7F6F2] leading-none font-mono">
                                HARIVADAN.<span className="text-[#DAA464]">THAKKER</span>
                            </span>
                            <span className="text-[10px] font-semibold tracking-[0.2em] text-[#767F9E] leading-none mt-1 font-mono uppercase">
                                &lt;Dev & Sec /&gt;
                            </span>
                        </div>
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-[#F7F6F2]/70 hover:text-[#F7F6F2] transition-colors relative group font-mono"
                            >
                                <span className="text-[#DAA464] mr-1 opacity-0 group-hover:opacity-100 transition-opacity">./</span>
                                {link.name}
                                <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-[#DAA464] transition-all duration-300 group-hover:w-full" />
                            </a>
                        ))}

                        <motion.button
                            onClick={onOpenResume}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="px-5 py-2 rounded-xl bg-[#DAA464]/10 border border-[#DAA464]/30 text-sm font-semibold text-[#E8DDB4] flex items-center gap-2 hover:bg-[#DAA464]/20 transition-all font-mono shadow-sm"
                        >
                            <Code2 className="w-4 h-4 text-[#DAA464]" /> Resume & Profile
                        </motion.button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-[#F7F6F2] p-1"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="text-[#DAA464]" /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass-morphism mx-6 mt-2 rounded-2xl overflow-hidden border border-[#767F9E]/20"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-base font-mono text-[#F7F6F2]/80 hover:text-[#DAA464] transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <span className="text-[#DAA464] mr-2">./</span>{link.name}
                                </a>
                            ))}
                            <div className="flex flex-col gap-3 mt-2">
                                <button
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        if (onOpenResume) onOpenResume();
                                    }}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#DAA464] to-[#DEC384] text-[#0D0F14] font-mono font-bold flex items-center justify-center gap-2"
                                >
                                    <ShieldCheck className="w-4 h-4" /> View Resume & Profile
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
