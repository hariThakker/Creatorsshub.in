import { useContent } from '../content/ContentProvider';
import { usePageMeta } from '../components/usePageMeta';
import { useSmoothScroll } from '../components/useSmoothScroll';
import Nav from '../home/Nav';
import Hero from '../home/Hero';
import Work from '../home/Work';
import SolidifyBand from '../home/SolidifyBand';
import Services from '../home/Services';
import About from '../home/About';
import Contact from '../home/Contact';
import Footer from '../home/Footer';

export default function Home() {
  const { seo } = useContent();
  usePageMeta(seo.title, seo.description);
  useSmoothScroll();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-silk">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <SolidifyBand />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
