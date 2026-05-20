import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const MarqueeText = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    gsap.to(marquee, {
      xPercent: -50,
      ease: 'none',
      duration: 30,
      repeat: -1,
    });
  }, []);

  return (
    <div className="w-full overflow-hidden bg-navy py-20 border-y border-white/5 whitespace-nowrap">
      <div 
        ref={marqueeRef}
        className="flex gap-40 text-[12vw] font-display text-white/[0.08] uppercase italic leading-none select-none"
      >
        <span>The Quiet Genius</span>
        <span>The Quiet Genius</span>
        <span>The Quiet Genius</span>
        <span>The Quiet Genius</span>
      </div>
    </div>
  );
};
