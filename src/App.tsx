import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Services from './components/sections/Services';
import Portfolio from './components/sections/Portfolio';
import Stats from './components/sections/Stats';
import Testimonials from './components/sections/Testimonials';
import JoinCTA from './components/sections/JoinCTA';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import LoadingScreen from './components/ui/LoadingScreen';
import BackToTop from './components/ui/BackToTop';
import CursorGlow from './components/ui/CursorGlow';

function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Simulate loading time for the animated screen
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <div className={`min-h-screen bg-transparent relative overflow-x-hidden ${loading ? 'h-screen overflow-hidden' : ''}`}>
        {/* Background blobs */}
        <div className="fixed inset-0 -z-50 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-purple/10 blur-[120px] rounded-full animate-float"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-blue/10 blur-[120px] rounded-full animate-float"
            style={{ animationDelay: '2s' }}
          />
          <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-accent-cyan/5 blur-[120px] rounded-full animate-pulse-slow" />
        </div>

        <CursorGlow />

        {/* Scroll Progress Indicator */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan origin-left z-[100]"
          style={{ scaleX }}
        />

        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Services />
          <Portfolio />
          <Stats />
          <Testimonials />
          <JoinCTA />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </>
  );
}

export default App;
