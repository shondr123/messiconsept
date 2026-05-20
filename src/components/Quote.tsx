import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote as QuoteIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Quote = () => {
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = quoteRef.current?.querySelectorAll('.char');
      if (chars) {
        gsap.from(chars, {
          opacity: 0.1,
          stagger: 0.05,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            end: "bottom 80%",
            scrub: true,
          }
        });
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const text = "The game did not get louder when he arrived. It got slower.";
  const words = text.split(" ");

  return (
    <section ref={containerRef} className="section-padding bg-navy relative overflow-hidden flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.03)_0%,_transparent_70%)]" />
      
      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <div className="mb-20 flex justify-center opacity-20">
          <QuoteIcon className="w-20 h-20 text-gold" />
        </div>

        <blockquote
          ref={quoteRef}
          className="text-5xl md:text-8xl font-display text-softwhite leading-tight mb-20 uppercase italic tracking-tighter"
        >
          {words.map((word, i) => (
            <span key={i} className="inline-block mr-[0.2em]">
              {word.split("").map((char, j) => (
                <span key={j} className="char inline-block">{char}</span>
              ))}
            </span>
          ))}
        </blockquote>

        <div className="flex flex-col items-center gap-6">
          <div className="w-20 h-px bg-gold/30" />
          <p className="text-[10px] uppercase font-mono tracking-[0.6em] text-gold/60">
            A TRRIBUTE TO THE SILENT ARCHITECT
          </p>
        </div>
      </div>
      
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-[15vw] font-display text-white/[0.01] uppercase select-none pointer-events-none italic">
        GENIUS
      </div>
    </section>
  );
};
