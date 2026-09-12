import { motion } from 'framer-motion';

const LoadingScreen = () => {
    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] bg-[#0D0F14] flex flex-col items-center justify-center"
        >
            <div className="relative">
                {/* Outer Glow Ring */}
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.08, 1],
                    }}
                    transition={{
                        rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="w-24 h-24 rounded-full border-2 border-[#767F9E]/30 border-t-[#DAA464]"
                />

                {/* Inner Glow Ring */}
                <motion.div
                    animate={{
                        rotate: -360,
                        scale: [1.08, 1, 1.08],
                    }}
                    transition={{
                        rotate: { duration: 2.2, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="absolute inset-2 rounded-full border-2 border-[#767F9E]/20 border-b-[#DEC384]"
                />

                {/* Center Point */}
                <motion.div
                    animate={{
                        opacity: [0.4, 1, 0.4],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute inset-8 rounded-full bg-[#DAA464] shadow-[0_0_20px_rgba(218,164,100,0.6)]"
                />
            </div>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mt-8 flex flex-col items-center gap-3"
            >
                <span className="text-xl font-bold tracking-[0.25em] text-[#F7F6F2] font-mono">
                    CREATORS <span className="text-gradient">HUB</span>
                </span>
                <div className="w-52 h-1 bg-[#767F9E]/20 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="h-full bg-gradient-to-r from-[#DAA464] via-[#DEC384] to-[#E8DDB4]"
                    />
                </div>
            </motion.div>
        </motion.div>
    );
};

export default LoadingScreen;
