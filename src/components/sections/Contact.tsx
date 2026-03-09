import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Send, Zap, Terminal, CheckCircle2, AlertCircle } from 'lucide-react';

const Contact = () => {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Replace 'YOUR_FORMSPREE_ID' with your actual Formspree ID to receive emails
    const FORMSPREE_ENDPOINT = "https://formspree.io/f/xlgpgblk";

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
    };

    const contactInfo = [
        {
            icon: <Mail className="w-5 h-5 text-accent-purple" />,
            label: "Direct Email",
            value: "harithakker@creatorsshub.in"
        },
        {
            icon: <Phone className="w-5 h-5 text-accent-blue" />,
            label: "Mobile Number",
            value: "+91 94848 79368"
        },
        {
            icon: <MapPin className="w-5 h-5 text-accent-cyan" />,
            label: "Current Base",
            value: "Ahmedabad, Gujarat, India"
        },
    ];

    const socialLinks = [
        { icon: <Github className="w-6 h-6" />, label: "Github", color: "hover:text-blue-400", href: "https://github.com/hariThakker/Creatorsshub.in" },
        { icon: <Mail className="w-6 h-6" />, label: "Email", color: "hover:text-accent-purple", href: "mailto:harithakker@creatorsshub.in" },
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            const response = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formState)
            });

            if (response.ok) {
                setIsSubmitted(true);
                setFormState({ name: '', email: '', subject: '', message: '' });
            } else {
                const data = await response.json();
                throw new Error(data.error || "Establishment failed. Please check network protocols.");
            }
        } catch (err: any) {
            setError(err.message || "An unexpected error occurred. Connection timed out.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 relative overflow-hidden bg-[#0a0a0b]">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="flex flex-col gap-10"
                    >
                        <div className="flex flex-col gap-6">
                            <span className="text-accent-purple font-bold tracking-[0.3em] text-sm uppercase font-mono">Initialization</span>
                            <h2 className="text-4xl md:text-6xl font-bold text-white">Let's <span className="text-gradient">Connect</span></h2>
                            <p className="text-white/60 text-lg max-w-sm font-medium">
                                I'm always open to discussing new projects, creative ideas or security consultations.
                            </p>
                        </div>

                        <div className="flex flex-col gap-8">
                            {contactInfo.map((info, idx) => (
                                <motion.div key={idx} variants={itemVariants} className="flex items-center gap-6 group cursor-pointer">
                                    <div className="w-12 h-12 rounded-2xl glass border border-white/10 flex items-center justify-center group-hover:bg-white/5 transition-colors">
                                        {info.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-2 font-mono">{info.label}</h4>
                                        <span className="text-xl font-bold text-white group-hover:text-accent-purple transition-colors">{info.value}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex flex-col gap-6">
                            <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest font-mono">Social Repository</h4>
                            <div className="flex gap-4">
                                {socialLinks.map((social, idx) => (
                                    <motion.a
                                        key={idx}
                                        variants={itemVariants}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.1, translateY: -5 }}
                                        className={`w-14 h-14 rounded-2xl glass border border-white/10 flex items-center justify-center text-white/60 transition-all ${social.color} hover:border-white/20`}
                                    >
                                        {social.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="p-10 lg:p-14 rounded-[3.5rem] glass-morphism border border-white/10 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-purple/5 blur-3xl pointer-events-none" />

                        <AnimatePresence mode="wait">
                            {!isSubmitted ? (
                                <motion.form
                                    key="contact-form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onSubmit={handleSubmit}
                                    className="relative z-10 flex flex-col gap-8"
                                >
                                    <div className="flex flex-col gap-3">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Terminal className="w-4 h-4 text-accent-purple" />
                                            <span className="text-xs font-mono font-bold text-white/40 uppercase tracking-widest">Post Request</span>
                                        </div>
                                    </div>

                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-mono"
                                        >
                                            <AlertCircle className="w-4 h-4 shrink-0" />
                                            {error}
                                        </motion.div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="flex flex-col gap-3">
                                            <label className="text-[10px] font-bold text-white/40 ml-2 uppercase tracking-widest font-mono">client_name</label>
                                            <input
                                                required
                                                type="text"
                                                name="name"
                                                value={formState.name}
                                                onChange={handleInputChange}
                                                placeholder="Enter your name"
                                                className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 outline-none text-white focus:border-accent-purple/50 transition-all font-mono text-sm"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-3">
                                            <label className="text-[10px] font-bold text-white/40 ml-2 uppercase tracking-widest font-mono">client_email</label>
                                            <input
                                                required
                                                type="email"
                                                name="email"
                                                value={formState.email}
                                                onChange={handleInputChange}
                                                placeholder="name@company.com"
                                                className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 outline-none text-white focus:border-accent-blue/50 transition-all font-mono text-sm"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        <label className="text-[10px] font-bold text-white/40 ml-2 uppercase tracking-widest font-mono">request_subject</label>
                                        <input
                                            required
                                            type="text"
                                            name="subject"
                                            value={formState.subject}
                                            onChange={handleInputChange}
                                            placeholder="Inquiry for development / security"
                                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-4 outline-none text-white focus:border-accent-cyan/50 transition-all font-mono text-sm"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        <label className="text-[10px] font-bold text-white/40 ml-2 uppercase tracking-widest font-mono">message_body</label>
                                        <textarea
                                            required
                                            rows={4}
                                            name="message"
                                            value={formState.message}
                                            onChange={handleInputChange}
                                            placeholder="Write your request here..."
                                            className="w-full bg-white/5 border border-white/5 rounded-3xl px-6 py-4 outline-none text-white focus:border-accent-purple/50 transition-all resize-none font-mono text-sm"
                                        />
                                    </div>

                                    <motion.button
                                        disabled={isSubmitting}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full py-5 rounded-2xl bg-gradient-to-r from-accent-purple to-accent-blue text-white text-lg font-bold flex items-center justify-center gap-3 relative group overflow-hidden disabled:opacity-50"
                                    >
                                        <span className="relative z-10 flex items-center gap-3 font-mono">
                                            {isSubmitting ? 'PROCESSING...' : 'EXECUTE_SEND'} <Send className={`w-4 h-4 ${isSubmitting ? 'animate-pulse' : ''}`} />
                                        </span>
                                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </motion.button>
                                </motion.form>
                            ) : (
                                <motion.div
                                    key="success-message"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center py-20 text-center"
                                >
                                    <div className="w-20 h-20 rounded-full bg-accent-emerald/20 flex items-center justify-center mb-6 border border-accent-emerald/30">
                                        <CheckCircle2 className="w-10 h-10 text-accent-emerald" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-4">Transmission Successful</h3>
                                    <p className="text-white/60 font-medium max-w-xs mx-auto">
                                        Your request has been securely dispatched via Formspree. I'll respond within 24 standard hours.
                                    </p>
                                    <motion.button
                                        onClick={() => setIsSubmitted(false)}
                                        className="mt-8 text-accent-purple font-mono font-bold text-sm uppercase tracking-widest hover:text-white transition-colors"
                                    >
                                        Send Another Request
                                    </motion.button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="mt-8 flex items-start gap-3 p-4 bg-accent-emerald/5 border border-accent-emerald/20 rounded-2xl">
                            <Zap className="w-5 h-5 text-accent-emerald mt-1 shrink-0" />
                            <p className="text-[10px] text-accent-emerald/60 font-mono font-bold tracking-tight uppercase">Security Protocol: Active HTTPS/TLS Form Data Protection.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
