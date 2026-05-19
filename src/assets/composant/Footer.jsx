import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Mapping pour faire correspondre le nom de la plateforme à l'icône Font Awesome
  const getIcon = (name) => {
    switch (name.toLowerCase()) {
      case 'instagram': return 'fa-brands fa-instagram';
      case 'spotify': return 'fa-brands fa-spotify';
      case 'youtube': return 'fa-brands fa-youtube';
      case 'bandcamp': return 'fa-brands fa-bandcamp';
      default: return 'fa-solid fa-link';
    }
  };

  // CORRECTION : Changement de #événement en #evenement (sans accent) pour correspondre au routeur App.jsx
  const navigationLinks = [
    { name: 'Accueil', hash: '#accueil' },
    { name: 'Les Membres', hash: '#lesmembres' },
    { name: 'Univers', hash: '#univers' },
    { name: 'Histoire', hash: '#histoire' },
    { name: 'Événement', hash: '#evenement' }
  ];

  return (
    <footer className="bg-zinc-950 text-white pt-20 pb-10 px-6 md:px-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* COLONNE 1 : LOGO & BIO COURTE */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-serif tracking-[0.3em] mb-4">AKO</h2>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              Une exploration sonore entre tradition et modernité. Fabriqué avec passion, joué avec âme.
            </p>
          </div>

          {/* COLONNE 2 : NAVIGATION RAPIDE INTERNE CORRIGÉE */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-zinc-300 mb-6 font-bold">Navigation</h3>
            <ul className="space-y-4">
              {navigationLinks.map((link) => (
                <li key={link.hash}>
                  <a 
                    href={link.hash} 
                    className="text-sm text-zinc-500 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLONNE 3 : RÉSEAUX SOCIAUX */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-zinc-300 mb-6 font-bold">Suivez-nous</h3>
            <ul className="space-y-4">
              {['Instagram', 'Spotify', 'YouTube', 'Bandcamp'].map((platform) => (
                <li key={platform}>
                  <a href="#" className="text-sm text-zinc-500 hover:text-white transition-colors duration-300 flex items-center gap-3 group">
                    <i className={`${getIcon(platform)} text-zinc-600 group-hover:text-white transition-colors`}></i>
                    {platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLONNE 4 : CONTACT */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-zinc-300 mb-6 font-bold">Contact</h3>
            <p className="text-sm text-zinc-500 mb-4">Pour toute demande de booking :</p>
            <a href="mailto:contact@ako-music.com" className="text-sm text-white border-b border-zinc-700 pb-1 hover:border-white transition-all flex items-center gap-2 w-fit">
              <i className="fa-regular fa-envelope text-xs text-zinc-500"></i>
              contact@ako-music.com
            </a>
          </div>
        </div>

        {/* BARRE DE COPYRIGHT FINALE */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-widest text-zinc-600">
            © {currentYear} AKO MUSIQUE. TOUS DROITS RÉSERVÉS.
          </p>
          <p className="text-[10px] uppercase tracking-widest text-zinc-600">
            Design & Dev par <a href="https://hanja-eli-dina.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">Hanja Eli Dina</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;