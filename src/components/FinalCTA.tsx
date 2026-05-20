import { motion } from 'motion/react';
import { Magnetic } from './Magnetic';

export const FinalCTA = () => {
  return (
    <section className="h-screen bg-navy relative overflow-hidden flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.3 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center grayscale"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/90 to-transparent" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.h2 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-5xl md:text-8xl font-display text-softwhite mb-8 tracking-tight uppercase"
        >
          THE GAME REMEMBERS
        </motion.h2>
        
        <motion.p
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.2 }}
           className="text-smoke text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto"
        >
          Not because he shouted the loudest. Because he made football feel impossible.
        </motion.p>

        <Magnetic>
          <motion.button 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.4 }}
             className="group relative px-12 py-5 bg-gold text-navy text-xs uppercase font-mono tracking-[0.3em] font-bold overflow-hidden"
          >
            <span className="relative z-10">REPLAY THE LEGACY</span>
            <div className="absolute inset-0 bg-softwhite translate-y-full transition-transform duration-300 group-hover:translate-y-0" />
          </motion.button>
        </Magnetic>
      </div>
    </section>
  );
};
