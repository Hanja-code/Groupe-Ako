import React from 'react';
import { motion } from 'framer-motion';
// Importation directe du fichier JSON depuis le dossier public
import dbData from '../../../public/db.json';

const EventsTimeline = ({ onNavigateToBooking }) => {
  // Récupération sécurisée du tableau d'événements
  const events = dbData.events || [];
  const now = new Date().getTime();

  // 1. Séparer et trier les événements chronologiquement en se basant sur le timestamp actuel
  const upcomingEvents = events
    .filter(e => new Date(e.date).getTime() > now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const pastEvents = events
    .filter(e => new Date(e.date).getTime() <= now)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // 2. Extraire le concert le plus proche du présent (Priorité absolue)
  const featuredEvent = upcomingEvents[0];
  const remainingUpcoming = upcomingEvents.slice(1);

  // Formatage typographique élégant des dates
  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options).toUpperCase();
  };

  return (
    <section id="evenement" className="bg-zinc-950 py-32 px-6 md:px-12 relative overflow-hidden text-white">
      {/* Lueur diffuse */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* EN-TÊTE DE LA PAGE */}
        <div className="max-w-2xl mb-24">
          <span className="text-amber-500 text-[10px] uppercase tracking-[0.5em] font-bold block mb-2">Agenda</span>
          <h1 className="text-5xl md:text-6xl font-serif font-light uppercase tracking-tight">
            Dates & <span className="italic">Chronologie</span>
          </h1>
        </div>

        {/* ================= SECTION 1 : PRIORITÉ / PROCHAIN CONCERT À LA UNE ================= */}
        {featuredEvent ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24 bg-zinc-900/20 border border-amber-500/30 p-8 md:p-12 rounded-sm relative group"
          >
            <div className="absolute top-0 left-6 -translate-y-1/2 bg-amber-500 text-zinc-950 text-[9px] uppercase tracking-[0.3em] font-bold px-4 py-1">
              {featuredEvent.tag || "À la une — Prochain Événement"}
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div className="space-y-4 max-w-2xl">
                <div className="flex items-center gap-4 text-zinc-400 text-xs tracking-widest font-light">
                  <span>{formatDate(featuredEvent.date)}</span>
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
                  <span>{featuredEvent.location}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-light">
                  {featuredEvent.title} {featuredEvent.subtitle && <span className="text-zinc-500 italic block text-2xl mt-1">{featuredEvent.subtitle}</span>}
                </h2>
                <p className="text-zinc-400 font-light text-sm leading-relaxed">{featuredEvent.description}</p>
              </div>

              <button 
                onClick={onNavigateToBooking}
                className="whitespace-nowrap px-8 py-4 bg-white text-zinc-950 text-xs font-bold uppercase tracking-widest hover:bg-amber-500 hover:text-zinc-950 transition-all duration-300 w-full md:w-auto text-center"
              >
                Réserver ma place
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="mb-24 text-center py-12 border border-zinc-900 bg-zinc-900/10 text-zinc-500 font-light text-sm italic">
            Aucun événement majeur planifié à court terme. Restez à l'écoute des échos d'AKO.
          </div>
        )}

        {/* GRID POUR LE RESTE DES ÉVÉNEMENTS (À VENIR VS HISTORIQUE) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* ================= SECTION 2 : AUTRES DATES À VENIR ================= */}
          <div className="space-y-8">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-zinc-900 pb-4">
              Autres escales planifiées
            </h3>
            
            {remainingUpcoming.length > 0 ? (
              <div className="space-y-6">
                {remainingUpcoming.map((event) => (
                  <div key={event.id} className="p-6 bg-zinc-900/30 border border-zinc-900 hover:border-zinc-800 transition-colors rounded-sm space-y-3">
                    <div className="flex justify-between items-center text-[11px] font-light text-zinc-500 tracking-wider">
                      <span>{formatDate(event.date)}</span>
                      <span>{event.location}</span>
                    </div>
                    <h4 className="text-xl font-light text-zinc-200">{event.title}</h4>
                    <p className="text-zinc-400 font-light text-sm">{event.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-zinc-600 text-sm italic font-light pt-2">Aucune autre date annoncée pour le moment.</p>
            )}
          </div>

          {/* ================= SECTION 3 : HISTORIQUE (PASSÉS) ================= */}
          <div className="space-y-8">
            <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold border-b border-zinc-900 pb-4">
              Mémoires de scène (Historique)
            </h3>
            
            {pastEvents.length > 0 ? (
              <div className="space-y-6 opacity-60 hover:opacity-90 transition-opacity duration-500">
                {pastEvents.map((event) => (
                  <div key={event.id} className="p-6 bg-zinc-900/10 border border-zinc-900 border-dashed rounded-sm space-y-2 relative">
                    <div className="flex justify-between items-center text-[10px] font-light text-zinc-600 tracking-widest uppercase">
                      <span>{formatDate(event.date)}</span>
                      <span className="text-zinc-600">{event.tag || "Passé"}</span>
                    </div>
                    <h4 className="text-lg font-light text-zinc-400 line-through decoration-zinc-800">{event.title}</h4>
                    <p className="text-zinc-500 font-light text-xs">{event.location} — {event.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-zinc-600 text-sm italic font-light pt-2">L'histoire est en marche.</p>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

export default EventsTimeline;