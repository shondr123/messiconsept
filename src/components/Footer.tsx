export const Footer = () => {
  return (
    <footer className="bg-navy border-t border-white/5 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <span className="text-3xl font-display tracking-widest text-softwhite">
              MESSI
            </span>
            <p className="text-[10px] uppercase font-mono tracking-[0.2em] text-smoke">
              THE QUIET GENIUS
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {['Story', 'Journey', 'Language', 'Legacy', 'Moments'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-[10px] uppercase font-mono tracking-[0.2em] text-smoke hover:text-gold transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <div className="text-center md:text-right">
            <p className="text-[10px] uppercase font-mono tracking-[0.2em] text-smoke/50 italic mb-2">
              A cinematic concept website designed as a visual tribute.
            </p>

            <div className="flex justify-center md:justify-end gap-4 mb-3">
              <div className="w-8 h-px bg-white/10" />
              <span className="text-[8px] font-mono text-smoke/30 uppercase tracking-[0.3em]">
                © 2026 LEGACY ARCHIVE
              </span>
            </div>

            <p className="text-[9px] uppercase font-mono tracking-[0.25em] text-smoke/40">
              Built by{' '}
              <a
                href="https://www.shondevs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold/80 hover:text-gold transition-colors"
              >
                Shon Devs
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};