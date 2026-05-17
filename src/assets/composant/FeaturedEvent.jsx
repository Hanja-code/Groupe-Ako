import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import affiche from '../../../public/images/Affiche SOUVENIR.jpg';

const FeaturedEvent = ({ onNavigateToBooking, onNavigateToTeaser }) => {
  // Date du concert adaptée pour éviter le décompte négatif en 2026
  const eventDate = new Date('2026-12-20T21:00:00').getTime();
  
  const [timeLeft, setTimeLeft] = useState({
    jours: 0, heures: 0, minutes: 0, secondes: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = eventDate - now;

      if (distance < 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          jours: Math.floor(distance / (1000 * 60 * 60 * 24)),
          heures: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          secondes: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    });
    return () => clearInterval(timer);
  }, [eventDate]);

  return (
    <section id="live" className="bg-zinc-950 py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0339A6]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* CÔTÉ AFFICHE */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative group"
          >
            <div className="aspect-[3/4] bg-zinc-900 border border-zinc-800 overflow-hidden shadow-2xl shadow-black/50">
              <img 
                src={affiche}
                alt="Affiche Concert AKO" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <div className="absolute top-6 left-6 bg-white text-zinc-950 px-4 py-1 text-[10px] font-bold uppercase tracking-widest">
              Événement Principal
            </div>
          </motion.div>

          {/* CÔTÉ INFOS & COMPTE À REBOURS */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-zinc-500 text-xs uppercase tracking-[0.6em]">
                Le Retour sur Scène
              </motion.span>
              <h2 className="text-5xl md:text-7xl font-serif text-white font-light">
                Live au <span className="italic">Zénith</span>
              </h2>
              <div className="flex flex-wrap gap-8 text-white text-lg font-light tracking-wide">
                <div className="flex items-center gap-3">
                  <i className="fa-regular fa-calendar text-zinc-500"></i>
                  <span>20 Décembre 2026</span>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fa-solid fa-location-dot text-zinc-500"></i>
                  <span>Paris, FR</span>
                </div>
              </div>
            </div>

            {/* COMPTE À REBOURS */}
            <div className="grid grid-cols-4 gap-4 max-w-md">
              {Object.entries(timeLeft).map(([label, value]) => (
                <div key={label} className="flex flex-col items-center p-4 bg-zinc-900/50 border border-zinc-800">
                  <span className="text-3xl text-white font-light leading-none mb-2">{value}</span>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest">{label}</span>
                </div>
              ))}
            </div>

            <div className="space-y-8">
              <p className="text-zinc-400 text-lg leading-relaxed max-w-xl">
                Un teaser sonore, une immersion totale dans l'univers de AKO. Préparez-vous pour une expérience acoustique inédite.
              </p>
              
              {/* BOUTONS CONNECTÉS AU ROUTAGE */}
              <div className="flex flex-wrap gap-6">
                <button 
                  onClick={onNavigateToBooking}
                  className="px-10 py-4 bg-white text-zinc-950 text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
                >
                  Réserver ma place
                </button>
                <button 
                  onClick={onNavigateToTeaser}
                  className="px-10 py-4 border border-zinc-700 text-white text-xs font-bold uppercase tracking-widest hover:border-white transition-all flex items-center gap-3"
                >
                  <i className="fa-solid fa-play text-[8px]"></i>
                  Voir le teaser
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturedEvent;