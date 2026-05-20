import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Story = () => {
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={containerRef} className="section-padding bg-navy relative overflow-hidden">
      {/* Decorative vertical line */}
      <div className="absolute left-[50%] top-0 bottom-0 w-px bg-white/5 z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-40 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "circOut" }}
            className="pt-20"
          >
            <div className="inline-block mb-8">
               <span className="text-[10px] uppercase font-mono tracking-[0.5em] text-gold/80 block border-b border-gold/20 pb-2">
                 THE ARCHIVE • 01
               </span>
            </div>
            
            <h2 className="text-6xl md:text-8xl font-display text-softwhite leading-[0.9] uppercase tracking-tighter mb-12 italic font-light">
              Movement <br />
              <span className="text-gold font-normal not-italic">Defined</span>
            </h2>
            
            <div className="space-y-10 max-w-lg">
              <p className="text-xl md:text-2xl text-softwhite/90 font-display italic leading-relaxed font-light">
                "Some players are remembered for power. Some for speed. Messi is remembered for the way time seemed to slow down around him."
              </p>
              <div className="w-12 h-px bg-white/20" />
              <p className="text-smoke text-base md:text-lg leading-relaxed font-light tracking-wide">
                His game was never about noise. It was about balance, timing, vision, and moments that looked impossible until they became normal. A masterclass in efficiency and quiet dominance.
              </p>
            </div>

            <div className="mt-20 flex items-center gap-6">
               <div className="w-16 h-16 rounded-full border border-gold/30 flex items-center justify-center p-4">
                  <div className="w-full h-full rounded-full bg-gold/5 animate-pulse" />
               </div>
               <div className="space-y-1">
                  <span className="block text-[10px] uppercase font-mono tracking-widest text-gold">The Philosophy</span>
                  <span className="block text-xs text-smoke uppercase font-mono tracking-widest">Minimalist Brilliance</span>
               </div>
            </div>
          </motion.div>

          <div className="relative">
             <motion.div 
                initial={{ opacity: 0, scale: 1.1 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="aspect-[3/4] w-full relative overflow-hidden rounded-sm"
              >
                <div className="absolute inset-0 bg-navy/40 z-10 mix-blend-multiply" />
                <img 
                  ref={imageRef}
                  src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=2000" 
                  alt="Messi silhouette" 
                  className="w-full h-full object-cover grayscale brightness-75 scale-125"
                />
                
                {/* Floating Labels in the image */}
                <div className="absolute top-10 left-10 z-20">
                   <span className="text-[10px] font-mono tracking-[0.5em] text-white/50 uppercase">Visual Archive</span>
                </div>
                
                <div className="absolute bottom-10 right-10 z-20 text-right space-y-4">
                   <div className="h-[1px] w-20 bg-gold ml-auto" />
                   <p className="text-4xl font-display text-softwhite/90 italic">"Silence is Genius"</p>
                </div>
              </motion.div>

              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 border-t border-r border-gold/10 -z-10" />
              <div className="absolute -bottom-20 -left-10 text-[180px] font-display text-white/[0.02] leading-none -z-10 select-none">
                VISION
              </div>
          </div>
        </div>
      </div>
    </section>
  );
};

