import React from 'react';
import { motion } from 'framer-motion';

const MemberCard = ({ member, variants }) => {
  return (
    <motion.div 
      variants={variants}
      whileHover={{ y: -10 }}
      className="group cursor-default"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900 border border-zinc-800 group-hover:border-zinc-700 transition-all">
        
        {/* Filtre de couleur au survol (Palette AKO) */}
        <div className="absolute inset-0 bg-[#0339A6]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
        
        <img 
          // Utilise le chemin du JSON (ex: /images/Lu.jpeg) qui pointe maintenant vers le dossier public
          src={member.image} 
          alt={member.name} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
          onError={(e) => { 
            // Fallback si l'image n'est pas trouvée
            e.target.src = "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=800"; 
          }}
        />
        
        {/* Overlay dégradé pour la lisibilité du texte */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80 z-20"></div>
        
        <div className="absolute bottom-6 left-6 z-30">
          <h3 className="text-2xl text-white font-light uppercase tracking-tighter">{member.name}</h3>
          <p className="text-amber-500 text-[10px] uppercase tracking-[0.3em] font-bold">{member.role}</p>
        </div>
      </div>
      
      {/* Détails sous la carte */}
      <div className="mt-6 space-y-2">
        {member.quote && <p className="text-zinc-500 text-xs italic">"{member.quote}"</p>}
        <div className="flex justify-between items-center pt-4 border-t border-zinc-900">
          <span className="text-zinc-600 text-[10px] uppercase tracking-widest">
            {member.guitarType || member.instrument}
          </span>
          <span className="text-zinc-600 text-[10px]">Depuis {member.since || '2022'}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default MemberCard;