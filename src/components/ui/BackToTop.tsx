import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 500) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    onClick={scrollToTop}
                    className="fixed bottom-10 right-10 z-[100] w-14 h-14 rounded-2xl bg-gradient-to-br from-[#DAA464] to-[#DEC384] text-[#0D0F14] shadow-2xl flex items-center justify-center hover:shadow-[0_0_25px_rgba(218,164,100,0.5)] transition-all group border border-[#E8DDB4]/30"
                >
                    <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <ChevronUp className="w-7 h-7 font-bold group-hover:-translate-y-1 transition-transform stroke-[2.5]" />
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default BackToTop;
