import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Menu, X, Code2, ShieldCheck } from 'lucide-react';

const Navbar = () => {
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
                <div className={`relative flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500 ${isScrolled ? 'glass-morphism bg-black/40' : 'bg-transparent'
                    }`}>
                    {/* Logo */}
                    <a href="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center group-hover:shadow-[0_0_20px_rgba(147,51,234,0.5)] transition-all duration-300">
                            <Terminal className="text-white w-6 h-6" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-bold tracking-tight text-white leading-none font-mono">
                                HARIVADAN.<span className="text-accent-purple">THAKKER</span>
                            </span>
                            <span className="text-[10px] font-medium tracking-[0.2em] text-white/50 leading-none mt-0.5 font-mono uppercase">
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
                                className="text-sm font-medium text-white/70 hover:text-white transition-colors relative group font-mono"
                            >
                                <span className="text-accent-purple mr-1 opacity-0 group-hover:opacity-100 transition-opacity">./</span>
                                {link.name}
                                <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-accent-purple transition-all duration-300 group-hover:w-full" />
                            </a>
                        ))}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-white flex items-center gap-2 hover:bg-white/10 transition-all font-mono"
                        >
                            <Code2 className="w-4 h-4 text-accent-cyan" /> Resume
                        </motion.button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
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
                        className="md:hidden glass-morphism mx-6 mt-2 rounded-2xl overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-lg font-mono text-white/70 hover:text-white"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    <span className="text-accent-purple mr-2">./</span>{link.name}
                                </a>
                            ))}
                            <div className="flex gap-4 mt-4">
                                <button className="flex-1 py-3 rounded-xl bg-accent-purple text-white font-mono font-bold flex items-center justify-center gap-2">
                                    <ShieldCheck className="w-4 h-4" /> Secure Hire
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
