import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const navItems = ['Accueil', 'Histoire', 'Univers', 'Les Membres', 'Événement'];

  // Fonction utilitaire pour générer un hash propre et identique à ceux attendus par App.jsx
  const getCleanHash = (item) => {
    let hash = item.toLowerCase().replace(' ', '');
    if (hash === 'événement') return 'evenement';
    return hash;
  };

  return (
    <>
      <header 
        className={`fixed w-full z-[60] transition-all duration-500 px-4 md:px-12 ${
          isScrolled || isMenuOpen
            ? 'py-3 md:py-4 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800' 
            : 'py-6 md:py-8 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* BLOC LOGO ET NOM */}
          <div className="flex items-center gap-3 z-[70]">
            <img 
              src="/images/logo.png" 
              alt="Logo AKO" 
              className="h-8 md:h-10 w-auto object-contain transition-all duration-300"
            />
            <div className="flex flex-col border-l border-zinc-700 pl-3"> 
              <h1 className="text-lg md:text-2xl font-serif tracking-[0.3em] text-white font-light leading-none">
                Ny AKO
              </h1>
              <span className="text-[7px] md:text-[9px] tracking-[0.4em] text-zinc-300 uppercase mt-1">
                Musique
              </span>
            </div>
          </div>

          {/* NAVIGATION DESKTOP */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item}
                // Utilisation du helper pour garantir que le lien pointe vers #evenement et non #événement
                href={`#${getCleanHash(item)}`}
                className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-300 hover:text-white transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* BOUTON ACTION DESKTOP */}
          <div className="hidden lg:block">
            <a 
              href="#contact" 
              className="inline-block px-5 py-2 border border-white/30 text-[9px] uppercase tracking-widest text-white hover:bg-white hover:text-zinc-950 hover:border-white transition-all duration-300 text-center"
            >
              Collaborer
            </a>
          </div>

          {/* BURGER MENU MOBILE */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden z-[70] text-white p-2 focus:outline-none transition-transform active:scale-90"
            aria-label="Toggle Menu"
          >
            <div className="w-6 h-4 relative flex flex-col justify-between">
              <span className={`w-full h-[1px] bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-[7.5px]' : ''}`} />
              <span className={`w-full h-[1px] bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`w-full h-[1px] bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-[7.5px]' : ''}`} />
            </div>
          </button>
        </div>
      </header>

      {/* OVERLAY MENU MOBILE */}
      <div 
        className={`fixed inset-0 z-[55] bg-zinc-950 transition-all duration-500 ease-in-out flex flex-col items-center justify-center lg:hidden ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none translate-y-4'
        }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {navItems.map((item, index) => (
            <a
              key={item}
              href={`#${getCleanHash(item)}`}
              onClick={() => setIsMenuOpen(false)}
              style={{ transitionDelay: `${index * 50}ms` }}
              className={`text-xl uppercase tracking-[0.5em] text-zinc-100 font-light hover:text-white transition-all ${
                isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              {item}
            </a>
          ))}
          <div className={`mt-8 transition-all duration-700 delay-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}>
            <a 
              href="#contact" 
              onClick={() => setIsMenuOpen(false)}
              className="inline-block px-12 py-4 border border-white text-[11px] uppercase tracking-[0.3em] text-white active:bg-white active:text-zinc-950 transition-all text-center"
            >
              Collaborer
            </a>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Header;