import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(".preloader", {
          yPercent: -100,
          duration: 1.2,
          ease: "expo.inOut",
          onComplete
        });
      }
    });

    tl.to({}, {
      duration: 2.5,
      onUpdate: function() {
        setPercent(Math.floor(this.progress() * 100));
      }
    })
    .to(".preloader-text", {
      opacity: 0,
      y: -20,
      duration: 0.5
    });

  }, [onComplete]);

  return (
    <div className="preloader fixed inset-0 z-[10000] bg-navy flex flex-col items-center justify-center">
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute -top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35vw] max-w-[200px]"
        >
          <img 
            src="/images/loader.png" 
            alt="Messi Silhouette"
            className="w-full h-auto object-contain opacity-20 brightness-0 invert"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-60" />
        </motion.div>
        
        <div className="preloader-text flex flex-col items-center gap-4 relative z-10">
          <span className="text-sm font-mono tracking-[1em] text-gold uppercase animate-pulse">
            Initializing Archive
          </span>
          <div className="w-64 h-px bg-white/10 relative overflow-hidden">
            <div 
              className="absolute left-0 top-0 h-full bg-gold transition-all duration-100 ease-out" 
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="text-[10px] font-mono text-smoke uppercase tracking-widest">
            {percent}% Completed
          </span>
        </div>
      </div>
    </div>
  );
};
