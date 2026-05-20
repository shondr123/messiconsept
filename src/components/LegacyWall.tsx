import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CountUp = ({ end, duration = 2 }: { end: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const target = parseInt(end.replace(/[^0-9]/g, '')) || 0;
  const suffix = end.replace(/[0-9]/g, '');

  useEffect(() => {
    let start = 0;
    const increment = target / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [target, duration]);

  return <span>{count}{suffix}</span>;
}

const stats = [
  { label: 'Iconic Number', value: '10' },
  { label: 'World Champion', value: '2022' },
  { label: 'Ballon d’Or Legacy', value: '8' },
  { label: 'Barcelona Goals', value: '672+' },
  { label: 'Goals in a Calendar Year', value: '91' },
  { label: 'Legacy', value: '∞' },
];

export const LegacyWall = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP could be used for other elements if needed, but for now we rely on framer-motion for the stats
    ScrollTrigger.refresh();
  }, []);

  return (
    <section id="legacy" ref={containerRef} className="section-padding bg-navy relative overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-32 flex flex-col md:flex-row items-end justify-between gap-12 border-b border-white/5 pb-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-6"
          >
            <span className="text-[10px] uppercase font-mono tracking-[0.6em] text-gold">The Statistics</span>
            <h2 className="text-6xl md:text-9xl font-display text-softwhite leading-none uppercase tracking-tighter italic">
              Legacy in <br /><span className="text-gold not-italic font-normal">Data</span>
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-smoke text-base font-light font-sans max-w-xs text-right"
          >
            Some numbers measure achievement. Others become eternal symbols of excellence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px border border-white/10 overflow-hidden">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="stat-box bg-navy p-20 flex flex-col items-center justify-center text-center group hover:bg-white/[0.03] transition-all duration-700 relative overflow-hidden"
            >
              <div className="text-[12vw] md:text-[8vw] font-display text-softwhite/10 leading-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:text-gold/[0.05] transition-colors duration-1000 italic">
                {stat.value === '∞' ? '∞' : stat.value}
              </div>
              
              <div className="relative z-10 space-y-6">
                <div className="text-5xl md:text-7xl font-display text-gold tracking-tighter italic">
                  {stat.value === '∞' ? '∞' : <CountUp end={stat.value} />}
                </div>
                <div className="space-y-2">
                   <p className="text-[9px] uppercase font-mono tracking-[0.4em] text-smoke group-hover:text-softwhite transition-colors duration-500">
                    {stat.label}
                  </p>
                  <div className="w-12 h-px bg-gold/20 mx-auto group-hover:w-full group-hover:bg-gold/50 transition-all duration-1000" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
