import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { Timeline } from './components/Timeline';
import { LanguageCards } from './components/LanguageCards';
import { LegacyWall } from './components/LegacyWall';
import { Gallery } from './components/Gallery';
import { Quote } from './components/Quote';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { MarqueeText } from './components/MarqueeText';
import { Preloader } from './components/Preloader';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) return;
    
    // Recalculate scroll positions once all animations and layouts are set
    ScrollTrigger.refresh();
  }, [loading]);

  return (
    <div className="relative min-h-screen bg-navy text-softwhite font-sans selection:bg-gold selection:text-navy overflow-x-hidden">
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <CustomCursor />
      <div className="grain-overlay" />
      <div className="particles-overlay" />
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <MarqueeText />
        <Story />
        <Timeline />
        <LanguageCards />
        <LegacyWall />
        <Gallery />
        <Quote />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}


