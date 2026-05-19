import React, { useState } from 'react';
import { motion } from 'framer-motion';

const JoinAdventurePage = ({ onNavigateToContact }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <main className="bg-zinc-950 pt-32 pb-20 relative overflow-hidden text-white min-h-screen flex flex-col justify-center">
      {/* Halo lumineux en arrière-plan */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-zinc-900/50 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full">
        
        {/* EN-TÊTE DE LA PAGE */}
        <div className="max-w-2xl mb-20">
          <span className="text-amber-500 text-[11px] uppercase tracking-[0.5em] font-bold block mb-2">
            Le Collectif
          </span>
          <h1 className="text-5xl md:text-6xl font-serif font-light uppercase tracking-tight leading-none text-white">
            Rejoindre <span className="italic block text-4xl md:text-5xl mt-2 text-zinc-300">l'Aventure Ny AKO</span>
          </h1>
          <p className="text-zinc-300 text-sm font-light leading-relaxed mt-6 max-w-lg">
            AKO est une dynamique en constante évolution. Plus qu'un groupe figé, c'est une vision de partage musical ouverte à de nouvelles énergies et de nouvelles rencontres.
          </p>
        </div>

        {/* DOUBLE COLONNE : COLLABORATIONS MUSICALES VS COMMUNAUTÉ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
          
          {/* BLOC 1 : POUR LES COLLABORATEURS MUSICALES */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 bg-zinc-900/20 border border-zinc-800 rounded-sm flex flex-col justify-between space-y-8"
          >
            <div className="space-y-4">
              <div className="text-amber-500 font-mono text-xs tracking-widest uppercase font-bold">
                [ 01 . Partager la scène & Créer ]
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-light text-white">
                De Nouvelles Aventures Ensemble
              </h2>
              <p className="text-zinc-200 font-light text-sm leading-relaxed">
                Notre univers s'enrichit de l'échange. Vous êtes compositeur et souhaitez mêler vos mélodies aux nôtres ? Vous êtes un artiste ou une formation musicale avec l'envie de partager la scène lors d'un prochain concert ou de construire un projet artistique commun ? Nous sommes entièrement ouverts à croiser nos chemins pour donner vie à de nouvelles expériences musicales.
              </p>
            </div>

            <button 
              onClick={onNavigateToContact}
              className="px-8 py-4 bg-white text-zinc-950 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-amber-500 hover:text-zinc-950 transition-all duration-300 w-full md:w-fit text-center"
            >
              Proposer une collaboration
            </button>
          </motion.div>

          {/* BLOC 2 : POUR LES FANS & LA COMMUNAUTÉ */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-12 bg-zinc-900/30 border border-zinc-800 rounded-sm flex flex-col justify-between space-y-12"
          >
            {/* Newsletter */}
            <div className="space-y-6">
              <div className="text-zinc-400 font-mono text-xs tracking-widest uppercase font-bold">
                [ 02 . Suivre le mouvement ]
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-serif font-light text-white">
                  Les Échos d'AKO
                </h3>
                <p className="text-zinc-300 font-light text-sm leading-relaxed">
                  Inscrivez-vous pour recevoir nos actualités, être informé en priorité de nos futurs concerts et suivre l'évolution de nos sessions en studio.
                </p>
              </div>

              {submitted ? (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-emerald-400 text-xs font-mono tracking-wider uppercase bg-emerald-950/40 border border-emerald-800 p-4 text-center rounded-sm"
                >
                  Merci. Vous faites désormais partie du voyage.
                </motion.p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                  <input 
                    type="email" 
                    required
                    placeholder="VOTRE ADRESSE EMAIL" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-zinc-950 border border-zinc-700 px-4 py-3 text-xs tracking-widest text-white focus:outline-none focus:border-zinc-500 transition-colors placeholder:text-zinc-600 rounded-sm"
                  />
                  <input type="submit" hidden />
                  <button 
                    type="submit"
                    className="px-6 py-3 bg-zinc-800 text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-zinc-700 hover:text-white transition-colors rounded-sm"
                  >
                    S'inscrire
                  </button>
                </form>
              )}
            </div>

            {/* Réseaux Sociaux */}
            <div className="pt-6 border-t border-zinc-800/80 space-y-4">
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 font-bold">
                Réseaux & Plateformes
              </h4>
              <div className="flex flex-wrap gap-6">
                {[
                  { name: 'Instagram', url: '#', icon: 'fa-brands fa-instagram' },
                  { name: 'Spotify', url: '#', icon: 'fa-brands fa-spotify' },
                  { name: 'YouTube', url: '#', icon: 'fa-brands fa-youtube' },
                  { name: 'Bandcamp', url: '#', icon: 'fa-brands fa-bandcamp' }
                ].map((social) => (
                  <a 
                    key={social.name}
                    href={social.url}
                    className="text-xs text-zinc-300 hover:text-amber-500 transition-colors flex items-center gap-2 group font-light"
                  >
                    <i className={`${social.icon} text-zinc-400 group-hover:text-amber-500 transition-colors`}></i>
                    {social.name}
                  </a>
                ))}
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </main>
  );
};

export default JoinAdventurePage;