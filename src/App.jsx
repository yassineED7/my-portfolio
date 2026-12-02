import { ToastProvider } from './components/Toast.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Work from './components/work/Work.jsx';
import Skills from './components/Skills.jsx';
import Intro from './components/Intro.jsx';
import { LanguageProvider } from './i18n/LanguageProvider.jsx';
import Experience from './components/Experience.jsx';
import Publication from './components/Publication.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { Analytics } from '@vercel/analytics/react';
import { useSmoothScroll } from './hooks/useSmoothScroll.js';

export default function App() {
  useSmoothScroll();

  return (
    <LanguageProvider>
    <ToastProvider>
      <Intro />
      <ScrollProgress />
      <Header />
      <main id="top" className="max-w-[840px] mx-auto px-5 sm:px-6 pt-8 pb-24 sm:pt-10 md:pt-12 sm:pb-32">
        <Hero />
        <About />
        <Work />
        <Skills />
        <Experience />
        <Publication />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </ToastProvider>
    </LanguageProvider>
  );
}
