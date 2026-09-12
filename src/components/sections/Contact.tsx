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
            icon: <Mail className="w-5 h-5 text-[#DAA464]" />,
            label: "Direct Email",
            value: "harithakker@creatorsshub.in"
        },
        {
            icon: <Phone className="w-5 h-5 text-[#DEC384]" />,
            label: "Mobile Number",
            value: "+91 94848 79368"
        },
        {
            icon: <MapPin className="w-5 h-5 text-[#767F9E]" />,
            label: "Current Base",
            value: "Ahmedabad, Gujarat, India"
        },
    ];

    const socialLinks = [
        { icon: <Github className="w-5 h-5" />, label: "Github", href: "https://github.com/hariThakker/Creatorsshub.in" },
        { icon: <Mail className="w-5 h-5" />, label: "Email", href: "mailto:harithakker@creatorsshub.in" },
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
        <section id="contact" className="py-24 relative overflow-hidden bg-[#0D0F14]">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="flex flex-col gap-10"
                    >
                        <div className="flex flex-col gap-4">
                            <span className="text-[#DAA464] font-bold tracking-[0.25em] text-xs uppercase font-mono">Initialization</span>
                            <h2 className="text-4xl md:text-6xl font-extrabold text-[#F7F6F2]">
                                Let's <span className="text-gradient">Connect</span>
                            </h2>
                            <p className="text-[#767F9E] text-lg max-w-md font-normal leading-relaxed">
                                Open to discussing new projects, technical consultations, application architecture, or security audits.
                            </p>
                        </div>

                        <div className="flex flex-col gap-6">
                            {contactInfo.map((info, idx) => (
                                <motion.div key={idx} variants={itemVariants} className="flex items-center gap-5 group cursor-pointer">
                                    <div className="w-12 h-12 rounded-2xl glass border border-[#767F9E]/20 flex items-center justify-center group-hover:border-[#DAA464]/40 group-hover:bg-[#DAA464]/10 transition-all shadow-sm">
                                        {info.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-[10px] font-bold text-[#767F9E] uppercase tracking-[0.2em] mb-1 font-mono">{info.label}</h4>
                                        <span className="text-lg font-bold text-[#F7F6F2] group-hover:text-[#DAA464] transition-colors">{info.value}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex flex-col gap-4">
                            <h4 className="text-xs font-bold text-[#767F9E] uppercase tracking-widest font-mono">Social Repositories</h4>
                            <div className="flex gap-4">
                                {socialLinks.map((social, idx) => (
                                    <motion.a
                                        key={idx}
                                        variants={itemVariants}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.08, translateY: -3 }}
                                        className="w-12 h-12 rounded-2xl glass border border-[#767F9E]/20 flex items-center justify-center text-[#767F9E] hover:text-[#DAA464] hover:border-[#DAA464]/30 transition-all shadow-sm"
                                    >
                                        {social.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="p-8 md:p-12 rounded-3xl glass-morphism border border-[#767F9E]/20 relative overflow-hidden shadow-2xl"
                    >
                        <AnimatePresence mode="wait">
                            {!isSubmitted ? (
                                <motion.form
                                    key="contact-form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onSubmit={handleSubmit}
                                    className="relative z-10 flex flex-col gap-6"
                                >
                                    <div className="flex items-center gap-2 mb-2 pb-3 border-b border-[#767F9E]/15">
                                        <Terminal className="w-4 h-4 text-[#DAA464]" />
                                        <span className="text-xs font-mono font-bold text-[#767F9E] uppercase tracking-widest">SEND_MESSAGE_PROTOCOL</span>
                                    </div>

                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs font-mono"
                                        >
                                            <AlertCircle className="w-4 h-4 shrink-0" />
                                            {error}
                                        </motion.div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="flex flex-col gap-2">
                                            <label className="text-[10px] font-bold text-[#767F9E] uppercase tracking-widest font-mono">CLIENT_NAME</label>
                                            <input
                                                required
                                                type="text"
                                                name="name"
                                                value={formState.name}
                                                onChange={handleInputChange}
                                                placeholder="Your full name"
                                                className="w-full bg-[#12151E]/80 border border-[#767F9E]/20 rounded-xl px-5 py-3.5 outline-none text-[#F7F6F2] transition-all font-mono text-sm"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-[10px] font-bold text-[#767F9E] uppercase tracking-widest font-mono">CLIENT_EMAIL</label>
                                            <input
                                                required
                                                type="email"
                                                name="email"
                                                value={formState.email}
                                                onChange={handleInputChange}
                                                placeholder="name@company.com"
                                                className="w-full bg-[#12151E]/80 border border-[#767F9E]/20 rounded-xl px-5 py-3.5 outline-none text-[#F7F6F2] transition-all font-mono text-sm"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] font-bold text-[#767F9E] uppercase tracking-widest font-mono">REQUEST_SUBJECT</label>
                                        <input
                                            required
                                            type="text"
                                            name="subject"
                                            value={formState.subject}
                                            onChange={handleInputChange}
                                            placeholder="Inquiry regarding App Dev / Security Audit"
                                            className="w-full bg-[#12151E]/80 border border-[#767F9E]/20 rounded-xl px-5 py-3.5 outline-none text-[#F7F6F2] transition-all font-mono text-sm"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-[10px] font-bold text-[#767F9E] uppercase tracking-widest font-mono">MESSAGE_BODY</label>
                                        <textarea
                                            required
                                            rows={4}
                                            name="message"
                                            value={formState.message}
                                            onChange={handleInputChange}
                                            placeholder="Describe project specifications or security inquiry..."
                                            className="w-full bg-[#12151E]/80 border border-[#767F9E]/20 rounded-2xl px-5 py-3.5 outline-none text-[#F7F6F2] transition-all resize-none font-mono text-sm"
                                        />
                                    </div>

                                    <motion.button
                                        disabled={isSubmitting}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full py-4.5 rounded-xl bg-gradient-to-r from-[#DAA464] to-[#DEC384] text-[#0D0F14] text-base font-bold flex items-center justify-center gap-3 relative group overflow-hidden shadow-lg disabled:opacity-50"
                                    >
                                        <span className="relative z-10 flex items-center gap-2.5 font-mono">
                                            {isSubmitting ? 'PROCESSING...' : 'DISPATCH_MESSAGE'} <Send className={`w-4 h-4 ${isSubmitting ? 'animate-pulse' : ''}`} />
                                        </span>
                                    </motion.button>
                                </motion.form>
                            ) : (
                                <motion.div
                                    key="success-message"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center py-16 text-center"
                                >
                                    <div className="w-16 h-16 rounded-full bg-[#DAA464]/15 flex items-center justify-center mb-5 border border-[#DAA464]/30 shadow-md">
                                        <CheckCircle2 className="w-8 h-8 text-[#DAA464]" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-[#F7F6F2] mb-3">Transmission Successful</h3>
                                    <p className="text-[#767F9E] font-normal max-w-xs mx-auto text-sm leading-relaxed">
                                        Your request has been dispatched. I will respond within 24 business hours.
                                    </p>
                                    <motion.button
                                        onClick={() => setIsSubmitted(false)}
                                        className="mt-8 text-[#DAA464] font-mono font-bold text-xs uppercase tracking-widest hover:underline"
                                    >
                                        Send Another Inquiry
                                    </motion.button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="mt-6 flex items-center gap-3 p-3.5 bg-[#DAA464]/5 border border-[#DAA464]/20 rounded-xl">
                            <Zap className="w-4 h-4 text-[#DAA464] shrink-0" />
                            <p className="text-[10px] text-[#DAA464] font-mono font-semibold tracking-tight uppercase">Security Protocol: Active HTTPS / TLS Encrypted Transmission.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
