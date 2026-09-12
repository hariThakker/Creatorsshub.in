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

import ResumeModal from './components/ui/ResumeModal';

function App() {
  const [loading, setLoading] = useState(true);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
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

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#resume') {
        setIsResumeOpen(true);
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenResume = () => {
    window.location.hash = '#resume';
    setIsResumeOpen(true);
  };

  const handleCloseResume = () => {
    if (window.location.hash === '#resume') {
      window.history.pushState("", document.title, window.location.pathname + window.location.search);
    }
    setIsResumeOpen(false);
  };

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} />

      <div className={`min-h-screen bg-transparent relative overflow-x-hidden ${loading ? 'h-screen overflow-hidden' : ''}`}>
        {/* Background ambient light spots */}
        <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="absolute top-[-10%] left-[-10%] w-[55%] h-[55%] bg-[#DAA464]/8 blur-[140px] rounded-full animate-float"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="absolute bottom-[-10%] right-[-10%] w-[55%] h-[55%] bg-[#767F9E]/10 blur-[140px] rounded-full animate-float"
            style={{ animationDelay: '3s' }}
          />
          <div className="absolute top-[35%] right-[15%] w-[35%] h-[35%] bg-[#DEC384]/5 blur-[130px] rounded-full animate-pulse-slow" />
        </div>

        <CursorGlow />

        {/* Scroll Progress Indicator */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#DAA464] via-[#DEC384] to-[#E8DDB4] origin-left z-[100] shadow-[0_1px_8px_rgba(218,164,100,0.5)]"
          style={{ scaleX }}
        />

        <Navbar onOpenResume={handleOpenResume} />

        <main>
          <Hero onOpenResume={handleOpenResume} />
          <About />
          <Skills />
          <Services />
          <Portfolio />
          <Stats />
          <Testimonials />
          <JoinCTA />
          <Contact />
        </main>

        <Footer onOpenResume={handleOpenResume} />
        <BackToTop />
      </div>
    </>
  );
}

export default App;
