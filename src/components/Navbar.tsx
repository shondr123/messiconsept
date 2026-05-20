import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Magnetic } from './Magnetic';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'Story', 'Journey', 'Language', 'Legacy', 'Moments'];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1.5 }}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${
          isScrolled ? 'bg-navy/90 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="text-2xl md:text-3xl font-display tracking-[0.2em] text-softwhite">MESSI</span>
            <div className="w-px h-6 bg-white/10 hidden md:block" />
            <span className="text-[10px] hidden md:block uppercase tracking-[0.5em] font-mono text-gold/60">
              Official Tribute
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-14">
            {navLinks.map((link) => (
              <div key={link}>
                <Magnetic strength={0.15}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="group relative text-[10px] uppercase tracking-[0.3em] font-mono text-smoke hover:text-softwhite transition-colors py-2 px-4"
                  >
                    {link}
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full" />
                  </a>
                </Magnetic>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 md:gap-8">
            <Magnetic>
              <button className="hidden sm:block group text-[9px] uppercase font-mono tracking-[0.3em] text-gold border border-gold/20 px-6 py-2 hover:bg-gold hover:text-navy transition-all duration-500">
                LATEST
              </button>
            </Magnetic>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-softwhite hover:text-gold transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[90] bg-navy flex flex-col justify-center items-center gap-12 lg:hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.05)_0%,_transparent_70%)]" />
            
            {navLinks.map((link, i) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.3 }}
                onClick={() => setIsMenuOpen(false)}
                className="text-4xl font-display text-softwhite uppercase italic tracking-tighter hover:text-gold transition-colors"
              >
                {link}
              </motion.a>
            ))}

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 flex flex-col items-center gap-4"
            >
              <div className="w-12 h-px bg-gold/50" />
              <span className="text-[10px] font-mono tracking-widest text-gold/60 uppercase">The Archive 2024</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

