import { motion } from 'motion/react';

const BOOTS_IMAGE = '/images/boots.png';
const SHIRT_IMAGE = '/images/10shirt.png';
const DRIBBLE_IMAGE = '/images/dribble.png';
const PASS_IMAGE = '/images/pass.png';
const VICTORY_IMAGE = '/images/victory.png';
const LEGACY_IMAGE = '/images/legacy.png';

const galleryItems = [
  {
    id: "01",
    caption: 'THE FIRST TOUCH',
    tag: 'ORIGINS',
    visual: BOOTS_IMAGE,
  },
  {
    id: "02",
    caption: 'THE NUMBER 10',
    tag: 'IDENTITY',
    visual: SHIRT_IMAGE,
  },
  {
    id: "03",
    caption: 'THE DRIBBLE',
    tag: 'KINETIC',
    visual: DRIBBLE_IMAGE,
  },
  {
    id: "04",
    caption: 'THE PASS',
    tag: 'VISION',
    visual: PASS_IMAGE,
  },
  {
    id: "05",
    caption: 'THE CROWN',
    tag: 'GLORY',
    visual: VICTORY_IMAGE,
  },
  {
    id: "06",
    caption: 'THE LEGACY',
    tag: 'ETERNAL',
    visual: LEGACY_IMAGE,
  }
];

export const Gallery = () => {
  return (
    <section id="moments" className="section-padding bg-navy relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-32 gap-12 border-b border-white/5 pb-20">
          <div className="space-y-6">
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="flex items-center gap-4"
            >
               <span className="text-[10px] uppercase font-mono tracking-[0.5em] text-gold">Visual Exhibit</span>
               <div className="w-12 h-px bg-gold/30" />
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-display text-softwhite leading-none uppercase tracking-tighter italic"
            >
              Moments into <br /><span className="text-gold not-italic font-normal">Mythology</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-smoke max-w-sm font-light font-sans text-right"
          >
            A curated gallery of movement, pressure, and celebration. The instances that defined an era.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.caption}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <div className="aspect-[3/4] overflow-hidden bg-white/5 relative">
                <img 
                  src={item.visual} 
                  alt={item.caption}
                  className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-60" />
                
                {/* Floating ID Tag */}
                <div className="absolute top-6 left-6 z-10 flex items-center gap-3">
                   <div className="w-1 h-1 bg-gold rounded-full" />
                   <span className="text-[10px] font-mono text-white/30 tracking-widest">{item.id}</span>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex justify-between items-center">
                   <span className="text-[8px] font-mono tracking-[0.5em] text-gold uppercase">{item.tag}</span>
                   <div className="w-8 h-px bg-white/10" />
                </div>
                <h3 className="text-3xl font-display text-softwhite italic tracking-tight group-hover:text-gold transition-colors">
                  {item.caption}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

