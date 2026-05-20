import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const timelineData = [
  {
    id: "01",
    tag: "ROSARIO",
    title: "The Genesis",
    year: "1987 — 2000",
    text: "Where the story began. A small boy, a small ball, and a dream that grew beyond the game.",
    color: "#75AADB",
  },
  {
    id: "02",
    tag: "BARCELONA",
    title: "Global Genius",
    year: "2000 — 2021",
    text: "Where genius became global. Records broken, trophies lifted, and a style that changed history.",
    color: "#D4AF37",
  },
  {
    id: "03",
    tag: "ARGENTINA",
    title: "The Heartbeat",
    year: "2005 — Present",
    text: "The shirt that carried the deepest emotion. Finally, the dream was fulfilled.",
    color: "#75AADB",
  },
  {
    id: "04",
    tag: "PARIS",
    title: "The New Stage",
    year: "2021 — 2023",
    text: "A new chapter, a different light, proving that legacy keeps moving.",
    color: "#F5F7FA",
  },
  {
    id: "05",
    tag: "MIAMI",
    title: "The Icon",
    year: "2023 — Present",
    text: "A cultural moment beyond football. The icon under the brightest lights.",
    color: "#F7A6C8",
  },
  {
    id: "06",
    tag: "IMMOTRALITY",
    title: "World Champion",
    year: "2022",
    text: "The story met its final image in Qatar. Everything became complete.",
    color: "#D4AF37",
  },
];

export const Timeline = () => {
  const horizontalRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const scrollWidth = horizontalRef.current!.offsetWidth;
        const windowWidth = window.innerWidth;

        const mainTl = gsap.to(horizontalRef.current, {
          x: () => -(scrollWidth - windowWidth),
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: () => `+=${scrollWidth}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                gsap.to(progressBarRef.current, { scaleX: self.progress, duration: 0.1 });
              }
            }
          }
        });

        // Individual item reveals (desktop only)
        gsap.utils.toArray(".timeline-item").forEach((item: any) => {
          gsap.from(item, {
            opacity: 0,
            scale: 0.9,
            y: 50,
            duration: 1,
            scrollTrigger: {
              trigger: item,
              containerAnimation: mainTl,
              start: "left 80%",
              toggleActions: "play none none reverse",
            }
          });
        });
      });

      mm.add("(max-width: 1023px)", () => {
        const el = scrollContainerRef.current;
        if (!el) return;

        const handleScroll = () => {
          const maxScroll = el.scrollWidth - el.clientWidth;
          const progress = maxScroll > 0 ? el.scrollLeft / maxScroll : 0;
          if (progressBarRef.current) {
            gsap.to(progressBarRef.current, { scaleX: progress, duration: 0.1 });
          }
        };

        el.addEventListener("scroll", handleScroll, { passive: true });
        
        // Clean reveal animation for mobile
        gsap.from(".timeline-item", {
          opacity: 0,
          y: 30,
          stagger: 0.1,
          duration: 0.8,
          ease: "power2.out",
        });

        // Initial progress calculation
        handleScroll();

        return () => {
          el.removeEventListener("scroll", handleScroll);
        };
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="journey" className="bg-navy overflow-hidden">
      <div className="h-screen flex flex-col justify-center">
        <div className="px-6 md:px-10 mb-10 flex items-end justify-between border-b border-white/5 pb-10 relative">
           <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono tracking-[0.6em] text-gold">SCROLL THE ARCHIVE</span>
              <h2 className="text-6xl md:text-9xl font-display text-softwhite leading-none uppercase tracking-tighter italic">
                The <span className="text-gold not-italic font-normal">Journey</span>
              </h2>
           </div>
           
           {/* Progress Tracker */}
           <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/5">
              <div 
                ref={progressBarRef}
                className="h-full bg-gold origin-left scale-x-0"
              />
           </div>

           <div className="text-right space-y-2">
              <div className="hidden lg:block opacity-30 text-[10px] font-mono tracking-widest uppercase">
                Rosario — Miami
              </div>
              <div className="lg:hidden">
                 <span className="text-[9px] font-mono tracking-[0.25em] text-gold uppercase animate-pulse flex items-center justify-end">
                   SWIPE SIDEWAYS ⟷
                 </span>
              </div>
           </div>
        </div>

        <div 
          ref={scrollContainerRef}
          className="w-full overflow-x-auto lg:overflow-x-visible scrollbar-none snap-x snap-mandatory lg:snap-none"
        >
          <div ref={horizontalRef} className="flex gap-12 sm:gap-24 lg:gap-40 px-[10vw] w-max items-center h-full min-h-[350px] lg:h-1/2 py-4">
            {timelineData.map((item) => (
              <div
                key={item.id}
                className="timeline-item flex-shrink-0 w-[80vw] sm:w-[450px] lg:w-[500px] snap-center h-full flex flex-col justify-center group"
              >
                <div className="space-y-10">
                  <div className="flex items-center gap-6">
                     <span className="text-[120px] font-display text-white/[0.03] leading-none select-none">{item.id}</span>
                     <div className="h-px w-20 bg-gold/20" />
                     <span className="text-[10px] font-mono tracking-[0.4em] text-gold uppercase">{item.tag}</span>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-4xl sm:text-5xl md:text-7xl font-display text-softwhite tracking-tighter uppercase italic leading-none group-hover:text-gold transition-colors duration-700">
                      {item.title}
                    </h3>
                    <p className="text-xs font-mono tracking-widest text-smoke uppercase">{item.year}</p>
                  </div>

                  <p className="text-smoke text-base sm:text-lg leading-relaxed font-light font-sans max-w-sm group-hover:text-softwhite transition-colors duration-500">
                    {item.text}
                  </p>
                  
                  {/* Decorative bar */}
                  <div className="h-1 lg:h-2 w-0 group-hover:w-full transition-all duration-1000" style={{ backgroundColor: item.color }} />
                </div>
              </div>
            ))}
            {/* Visual Buffer */}
            <div className="w-[15vw] lg:w-[40vw] flex-shrink-0" />
          </div>
        </div>
      </div>
    </section>
  );
};


