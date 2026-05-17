import React from 'react';
import { motion } from 'framer-motion';

const TeaserPage = ({ onBack }) => {
  return (
    <section className="bg-zinc-950 pt-32 pb-20 px-6 min-h-screen text-white relative overflow-hidden flex flex-col justify-between">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10 flex-1">
        {/* RETOUR */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="text-zinc-500 hover:text-amber-500 text-[10px] uppercase tracking-[0.3em] mb-12 flex items-center gap-2 transition-colors group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Retour au live
        </motion.button>

        {/* LECTEUR VIDÉO */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full aspect-video bg-zinc-900 border border-zinc-800 shadow-2xl rounded-sm overflow-hidden group relative"
        >
          <video 
            src="/video/teaser.mp4" 
            controls 
            autoPlay
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
          <div className="absolute inset-0 border border-white/0 group-hover:border-white/5 pointer-events-none transition-colors duration-500" />
        </motion.div>

        {/* DETAILS BAS DE VIDÉO */}
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <span className="text-amber-500 text-[9px] uppercase tracking-[0.4em] font-bold">Aperçu Exclusif</span>
            <h2 className="text-2xl font-serif font-light tracking-wide mt-1">AKO — Immersion Acoustique</h2>
          </div>
          <p className="text-zinc-500 text-sm font-light max-w-sm sm:text-right">
            Fragments de lutherie, vibrations primitives et captations de l'équipage. Conçu à Madagascar.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TeaserPage;