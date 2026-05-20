import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Magnetic } from './Magnetic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    title: "DRIBBLING",
    tag: "CONTROL",
    text: "Not just speed. Control, balance, rhythm, and the ability to move through spaces that did not seem to exist.",
  },
  {
    title: "VISION",
    tag: "FUTURE",
    text: "He does not just see the pass. He sees the future of the play. Anticipating movement before it even happens.",
  },
  {
    title: "BALANCE",
    tag: "SYMMETRY",
    text: "A body moving like it already knows where the defenders will fall. Low center of gravity, high-level genius.",
  },
  {
    title: "TIMING",
    tag: "PRECISION",
    text: "The pause before the pass. The touch before the run. The moment before history is made.",
  },
  {
    title: "LEFT FOOT",
    tag: "SIGNATURE",
    text: "The most recognizable signature in modern football — simple, silent, and devastating in its precision.",
  },
  {
    title: "SILENCE",
    tag: "LEGACY",
    text: "No need for noise when the game speaks for you. The loudest player on the pitch is often the quietest.",
  },
];

export const LanguageCards = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <section id="language" ref={containerRef} className="section-padding bg-navy relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-32">
          <div className="space-y-6">
            <span className="text-[10px] uppercase font-mono tracking-[0.5em] text-gold">THE ANATOMY OF GENIUS</span>
            <h2 className="text-6xl md:text-8xl font-display text-softwhite leading-none uppercase tracking-tighter italic">
              Mechanical <br /><span className="text-gold not-italic font-normal">Perfection</span>
            </h2>
            <div className="w-20 h-px bg-white/10" />
            <p className="text-smoke text-xl md:text-2xl font-display italic leading-relaxed max-w-2xl">
               Messi did not just play football. He created a language of movement — decisions made before anyone else understood the question.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {cards.map((card, i) => (
            <motion.div 
              key={card.title} 
              className="flex"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Magnetic strength={0.2}>
                <div
                  className="lang-card group relative p-12 border border-white/5 hover:border-gold/30 transition-all duration-700 h-[450px] flex flex-col justify-between overflow-hidden bg-navy w-full"
                >
                <div className="space-y-6 relative z-10">
                  <span className="text-[8px] font-mono tracking-[0.5em] text-gold uppercase opacity-50 group-hover:opacity-100 transition-opacity">CH. {String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-4xl font-display text-softwhite group-hover:text-gold transition-colors tracking-tighter uppercase italic leading-none">
                    {card.title}
                  </h3>
                </div>

                <div className="relative z-10">
                  <p className="text-smoke font-light leading-relaxed font-sans group-hover:text-softwhite transition-colors duration-500">
                    {card.text}
                  </p>
                  <div className="mt-8 flex items-center gap-4 opacity-30 group-hover:opacity-100 transition-all duration-700">
                     <div className="w-8 h-px bg-gold" />
                     <span className="text-[9px] font-mono tracking-widest text-softwhite uppercase">Detail Archive</span>
                  </div>
                </div>

                {/* Architectural numbering */}
                <div className="absolute -bottom-10 -right-4 text-[180px] font-display text-white/[0.02] uppercase leading-none italic pointer-events-none group-hover:text-gold/[0.05] group-hover:-translate-y-4 transition-all duration-1000">
                  {String(i + 1).padStart(2, '0')}
                </div>
              </div>
            </Magnetic>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
};

