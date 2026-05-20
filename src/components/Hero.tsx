import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Magnetic } from './Magnetic';
import gsap from 'gsap';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleLettersRef = useRef<HTMLSpanElement[]>([]);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Cinematic Title Reveal
      tl.from(".letter", {
        y: 150,
        opacity: 0,
        rotationX: -90,
        stagger: 0.08,
        duration: 1.8,
        ease: "expo.out",
        delay: 0.5
      })
      .from(".hero-sub", {
        y: 40,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out"
      }, "-=1.2")
      .from(".hero-line", {
        scaleX: 0,
        duration: 1.5,
        ease: "power4.inOut"
      }, "-=1");

      // Ambient Light Movement
      gsap.to(lightRef.current, {
        x: '30vw',
        y: '20vh',
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, containerRef);

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 20;
      const yPos = (clientY / window.innerHeight - 0.5) * 20;
      
      gsap.to(".hero-bg", {
        x: xPos,
        y: yPos,
        duration: 2,
        ease: "power2.out"
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-navy"
    >
      {/* Abstract Aura Light - Replaces the Ball */}
      <div 
        ref={lightRef}
        className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-gold/10 rounded-full blur-[150px] -z-0 pointer-events-none"
      />
      
      {/* Background with deeper cinematic parallax */}
      <motion.div 
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.4 }}
        transition={{ duration: 4 }}
        className="hero-bg absolute inset-0 z-0 bg-[url('/images/messi_hero_cinematic_1779182999446.png')] bg-cover bg-center"
      />
      
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-navy via-navy/50 to-navy/80" />

      {/* Content */}
      <div className="relative z-30 text-center px-6">
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1 }}
           className="mb-8"
        >
          <span className="text-[10px] md:text-sm uppercase tracking-[0.8em] font-mono text-gold/60 inline-block mb-4">
            LEGACY OF THE GOLDEN TOUCH
          </span>
          <div className="hero-line h-px w-40 bg-gold/30 mx-auto" />
        </motion.div>

        <h1 className="text-[24vw] md:text-[20vw] font-display leading-[0.7] mb-12 text-softwhite select-none tracking-tighter flex justify-center perspective-1000">
          {"MESSI".split("").map((char, i) => (
            <span 
              key={i} 
              className="letter inline-block origin-bottom"
              ref={el => { if (el) titleLettersRef.current[i] = el; }}
            >
              {char}
            </span>
          ))}
        </h1>

        <div className="hero-sub max-w-2xl mx-auto">
          <p className="text-3xl md:text-5xl font-display italic tracking-tight text-softwhite/90 mb-8 leading-tight font-light">
            Thinking <span className="text-gold italic font-medium">faster</span> than the game.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 mt-16">
            <Magnetic>
              <button className="group relative px-14 py-6 text-navy text-[10px] uppercase font-mono tracking-[0.4em] font-bold overflow-hidden">
                <div className="absolute inset-0 bg-gold translate-y-0 transition-transform duration-700 group-hover:-translate-y-full" />
                <div className="absolute inset-0 bg-softwhite translate-y-full transition-transform duration-700 group-hover:translate-y-0" />
                <span className="relative z-10">THE ARCHIVE</span>
              </button>
            </Magnetic>
            
            <Magnetic>
              <a href="#moments" className="group flex items-center gap-4 text-[10px] uppercase font-mono tracking-[0.4em] text-smoke hover:text-gold transition-colors">
                <div className="w-10 h-px bg-smoke group-hover:w-16 group-hover:bg-gold transition-all duration-500" />
                THE MOMENTS
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Floating Meta Data */}
      <div className="absolute top-1/2 left-12 -translate-y-1/2 hidden xl:flex flex-col gap-32">
        <div className="-rotate-90 origin-left opacity-20">
           <span className="text-sm font-mono tracking-[1em] uppercase text-softwhite whitespace-nowrap">AUTHENTIC GENIUS</span>
        </div>
        <div className="-rotate-90 origin-left opacity-20">
           <span className="text-sm font-mono tracking-[1em] uppercase text-gold whitespace-nowrap">8 BALLONS D'OR</span>
        </div>
      </div>

      {/* Scroll indicator - Refined */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 overflow-hidden h-24">
        <motion.div
           animate={{ y: [0, 40, 0] }}
           transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
           className="w-px h-full bg-gradient-to-b from-transparent via-gold to-transparent"
        />
      </div>
    </section>
  );
};


