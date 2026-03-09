import { motion } from 'framer-motion';

const LoadingScreen = () => {
    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] bg-[#0a0a0b] flex flex-col items-center justify-center"
        >
            <div className="relative">
                {/* Outer Glow Ring */}
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="w-24 h-24 rounded-full border-2 border-accent-purple/30 border-t-accent-purple"
                />

                {/* Inner Glow Ring */}
                <motion.div
                    animate={{
                        rotate: -360,
                        scale: [1.1, 1, 1.1],
                    }}
                    transition={{
                        rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="absolute inset-2 rounded-full border-2 border-accent-blue/30 border-b-accent-blue"
                />

                {/* Center Point */}
                <motion.div
                    animate={{
                        opacity: [0.4, 1, 0.4],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute inset-8 rounded-full bg-accent-cyan shadow-[0_0_15px_rgba(6,182,212,0.6)]"
                />
            </div>

            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-8 flex flex-col items-center gap-2"
            >
                <span className="text-xl font-bold tracking-[0.2em] text-white">
                    CREATORS <span className="text-accent-purple">HUB</span>
                </span>
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="h-full bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan"
                    />
                </div>
            </motion.div>
        </motion.div>
    );
};

export default LoadingScreen;
