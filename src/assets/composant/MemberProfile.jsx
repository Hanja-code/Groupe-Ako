import React from 'react';
import { motion } from 'framer-motion';

const MemberProfile = ({ member, onBack }) => {
  if (!member) return null;

  return (
    <section className="bg-zinc-950 pt-32 pb-20 px-6 min-h-screen text-white relative overflow-hidden">
      
      {/* EFFET DE COULEUR DIFFUS EN ARRIÈRE-PLAN (Glow effect) */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* BOUTON RETOUR */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="text-zinc-500 hover:text-amber-500 text-[10px] uppercase tracking-[0.3em] mb-12 flex items-center gap-2 transition-colors group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Retour à l'équipage
        </motion.button>

        {/* CONTENU PRINCIPAL */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20">
          
          {/* GRANDE IMAGE DÉTAILLÉE AVEC BORDURE EMERISÉE */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 relative aspect-[3/4] bg-zinc-900 border border-zinc-800/80 overflow-hidden group rounded-sm shadow-xl shadow-black/40"
          >
            <img 
              src={member.image} 
              alt={member.name} 
              className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:scale-105 group-hover:grayscale-0"
            />
            {/* Overlay dégradé coloré réactif au survol */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-30" />
            <div className="absolute inset-0 bg-blue-500/10 mix-blend-color opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            {/* Liseré lumineux au survol */}
            <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 transition-colors duration-500 pointer-events-none" />
          </motion.div>

          {/* INFORMATIONS DÉTAILLÉES */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-7 flex flex-col justify-between space-y-12"
          >
            <div className="space-y-8">
              {/* Entête */}
              <div className="space-y-2">
                <span className="text-amber-500 text-[10px] uppercase tracking-[0.5em] font-bold block">
                  {member.role}
                </span>
                <h1 className="text-5xl md:text-6xl font-serif font-light tracking-tight uppercase text-zinc-100">
                  {member.name}
                </h1>
                <p className="text-zinc-500 text-sm font-light italic">Nom complet : {member.fullName || member.name}</p>
              </div>

              {/* Citation */}
              {member.quote && (
                <p className="text-zinc-300 text-xl font-light italic border-l-2 border-amber-500/40 pl-6 leading-relaxed">
                  "{member.quote}"
                </p>
              )}

              {/* Description longue */}
              <div className="space-y-4 pt-4 border-t border-zinc-900">
                <h3 className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold">Parcours & Philosophie</h3>
                <p className="text-zinc-400 font-light leading-relaxed text-base">
                  {member.description || "Aucune description fournie pour le moment."}
                </p>
              </div>

              {/* Fiche Technique Complète */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                <div className="p-4 bg-zinc-900/30 border border-zinc-900 hover:border-zinc-800 transition-colors rounded">
                  <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Configuration / Instrument</h4>
                  <p className="text-zinc-200 font-light text-sm">{member.guitarType || member.instrument}</p>
                </div>
                <div className="p-4 bg-zinc-900/30 border border-zinc-900 hover:border-zinc-800 transition-colors rounded">
                  <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Morceau Préféré</h4>
                  <p className="text-amber-500/90 font-light text-sm italic">{member.favoriteSong || 'Non spécifié'}</p>
                </div>
                <div className="p-4 bg-zinc-900/30 border border-zinc-900 hover:border-zinc-800 transition-colors rounded">
                  <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Contact Professionnel</h4>
                  <p className="text-zinc-200 font-light text-sm break-all hover:text-blue-400 transition-colors cursor-pointer">{member.contact || 'Non spécifié'}</p>
                </div>
                <div className="p-4 bg-zinc-900/30 border border-zinc-900 hover:border-zinc-800 transition-colors rounded">
                  <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Membre depuis</h4>
                  <p className="text-zinc-200 font-light text-sm">L'année {member.since || '2022'}</p>
                </div>
              </div>
            </div>

            {/* Signature Bas de page */}
            <div className="text-[9px] uppercase tracking-[0.6em] text-zinc-700 font-serif border-t border-zinc-900 pt-6 flex justify-between items-center">
              <span>Projet AKO — Conçu à Madagascar</span>
              <span className="w-1.5 h-1.5 bg-blue-500/80 rounded-full animate-pulse"></span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default MemberProfile;