import React from 'react';
import { motion } from 'framer-motion';

const EventsTimeline = ({ eventsData = [], onNavigateToBooking }) => {
  const now = new Date().getTime();

  const parseEventDate = (dateString) => {
    if (!dateString) return 0;
    const timestamp = new Date(dateString.replace('T', ' ')).getTime();
    return isNaN(timestamp) ? new Date(dateString).getTime() : timestamp;
  };

  const upcomingEvents = eventsData
    .filter(e => {
      const time = parseEventDate(e.date);
      return time > 0 && time > now;
    })
    .sort((a, b) => parseEventDate(a.date) - parseEventDate(b.date));

  const pastEvents = eventsData
    .filter(e => {
      const time = parseEventDate(e.date);
      return time > 0 && time <= now;
    })
    .sort((a, b) => parseEventDate(b.date) - parseEventDate(a.date));

  const featuredEvent = upcomingEvents[0];
  const remainingUpcoming = upcomingEvents.slice(1);

  const formatDate = (dateString) => {
    if (!dateString) return "DATE INCONNUE";
    const normalizedDate = new Date(dateString.replace('T', ' '));
    if (isNaN(normalizedDate.getTime())) return dateString.split('T')[0];
    
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return normalizedDate.toLocaleDateString('fr-FR', options).toUpperCase();
  };

  return (
    <section id="evenement" className="bg-zinc-950 py-32 px-6 md:px-12 relative overflow-hidden text-white">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* TITRE DE LA SECTION */}
        <div className="max-w-2xl mb-24">
          <span className="text-amber-500 text-[10px] uppercase tracking-[0.5em] font-bold block mb-2">Agenda</span>
          <h1 className="text-5xl md:text-6xl font-serif font-light uppercase tracking-tight">
            Dates & <span className="italic">Chronologie</span>
          </h1>
        </div>

        {/* ================= SECTION 1 : À LA UNE ================= */}
        {featuredEvent ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-32 bg-zinc-900/10 border border-zinc-900 p-8 md:p-12 rounded-sm relative group"
          >
            <div className="absolute top-0 left-6 -translate-y-1/2 bg-amber-500 text-zinc-950 text-[9px] uppercase tracking-[0.3em] font-bold px-4 py-1">
              {featuredEvent.tag || "À la une — Prochain Événement"}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
              <div className="space-y-6 md:col-span-7 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-zinc-400 text-xs tracking-widest font-light">
                    <span>{formatDate(featuredEvent.date)}</span>
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    <span>{featuredEvent.location}</span>
                  </div>
                  <h2 className="text-3xl md:text-5xl font-serif font-light tracking-tight leading-none">
                    {featuredEvent.title} 
                    {featuredEvent.subtitle && (
                      <span className="text-zinc-500 italic block text-xl md:text-2xl mt-2">{featuredEvent.subtitle}</span>
                    )}
                  </h2>
                  <p className="text-zinc-400 font-light text-sm leading-relaxed max-w-xl pt-2">{featuredEvent.description}</p>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={onNavigateToBooking}
                    className="whitespace-nowrap px-8 py-4 bg-white text-zinc-950 text-xs font-bold uppercase tracking-widest hover:bg-amber-500 hover:text-zinc-950 transition-all duration-300 w-full md:w-auto text-center"
                  >
                    Réserver ma place
                  </button>
                </div>
              </div>

              <div className="md:col-span-5 w-full h-full min-h-[250px] md:min-h-[350px]">
                {featuredEvent.image ? (
                  <div className="w-full h-full overflow-hidden rounded-sm border border-zinc-800 grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl">
                    <img src={featuredEvent.image} alt={featuredEvent.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                ) : (
                  <div className="w-full h-full bg-zinc-900/50 border border-zinc-800 border-dashed flex items-center justify-center text-zinc-700 text-xs uppercase tracking-widest">
                    Aucun Visuel
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="mb-32 text-center py-12 border border-zinc-900 bg-zinc-900/10 text-zinc-500 font-light text-sm italic">
            Aucun événement majeur planifié à court terme. Restez à l'écoute des échos d'AKO.
          </div>
        )}

        {/* ================= GRILLE DEUX COLONNES TEMPORELLES ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* ================= COLONNE GAUCHE : FUTUR / À VENIR ================= */}
          <div className="space-y-12">
            <div className="border-b border-zinc-800 pb-4 flex items-center justify-between">
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-400 font-bold">
                Prochaines escales (Planifiées)
              </h3>
              <span className="text-[9px] uppercase tracking-widest bg-emerald-950/50 text-emerald-400 border border-emerald-800/50 px-2 py-0.5 font-mono font-bold rounded-sm">
                Futur
              </span>
            </div>
            
            {remainingUpcoming.length > 0 ? (
              <div className="space-y-16">
                {remainingUpcoming.map((event, index) => {
                  const isEven = index % 2 === 0;
                  return (
                    <motion.div 
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      className={`flex flex-col ${isEven ? '' : 'sm:flex-col-reverse'} gap-4 border-b border-zinc-900 pb-8 last:border-0 group`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-4 text-[11px] font-light text-zinc-400 tracking-wider">
                          <span>{formatDate(event.date)}</span>
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                          <span className="text-zinc-500">{event.location}</span>
                        </div>
                        <h4 className="text-xl md:text-2xl font-serif font-light text-zinc-100 group-hover:text-amber-500 transition-colors duration-300">
                          {event.title}
                        </h4>
                        <p className="text-zinc-400 font-light text-sm leading-relaxed">{event.description}</p>
                      </div>

                      {event.image && (
                        <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-zinc-900 group-hover:border-zinc-700 transition-colors">
                          <img 
                            src={event.image} 
                            alt={event.title} 
                            className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-102" 
                          />
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <p className="text-zinc-600 text-sm italic font-light">Aucune autre date annoncée pour le moment.</p>
            )}
          </div>

          {/* ================= COLONNE DROITE : PASSÉ / HISTORIQUE (REHAUSSÉ) ================= */}
          <div className="space-y-12">
            <div className="border-b border-zinc-800 pb-4 flex items-center justify-between">
              <h3 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold">
                Mémoires de scène (Historique)
              </h3>
              <span className="text-[9px] uppercase tracking-widest bg-zinc-900 text-zinc-400 border border-zinc-800 px-2 py-0.5 font-mono font-bold rounded-sm">
                Passé
              </span>
            </div>
            
            {pastEvents.length > 0 ? (
              // CORRECTION : Opacité de base remontée à 65% (passe à 100% au survol) pour un confort de lecture optimal
              <div className="grid grid-cols-1 gap-6 opacity-65 hover:opacity-100 transition-opacity duration-300">
                {pastEvents.map((event) => (
                  <div key={event.id} className="p-6 bg-zinc-900/20 border border-zinc-800 border-dashed rounded-sm space-y-3 relative overflow-hidden">
                    <div className="flex justify-between items-center text-[10px] font-light text-zinc-500 tracking-widest uppercase">
                      <span>{formatDate(event.date)}</span>
                      <span className="text-[9px] border border-zinc-800 px-2 py-0.5 rounded-sm tracking-widest text-zinc-400 bg-zinc-900/40 font-mono">
                        ARCHIVE
                      </span>
                    </div>
                    <div className="space-y-1">
                      {/* CORRECTION : Suppression du line-through et passage à un gris clair zinc-300 très lisible */}
                      <h4 className="text-lg font-serif font-light text-zinc-300 tracking-wide">
                        {event.title}
                      </h4>
                      <p className="text-zinc-400 font-light text-xs leading-relaxed">
                        {event.location} — {event.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-zinc-700 text-sm italic font-light">L'histoire est en marche.</p>
            )}
          </div>

        </div>

        {/* LOG DIAGNOSTIC */}
        {eventsData.length === 0 && (
          <div className="mt-12 text-xs text-zinc-700 text-center">
            Vérification : Aucun événement reçu par le composant global.
          </div>
        )}

      </div>
    </section>
  );
};

export default EventsTimeline;