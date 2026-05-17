import React, { useState } from 'react';
import { motion } from 'framer-motion';

const BookingPage = ({ onBack }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', tickets: '1', notes: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section className="bg-zinc-950 pt-32 pb-20 px-6 min-h-screen text-white relative overflow-hidden">
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="text-zinc-500 hover:text-amber-500 text-[10px] uppercase tracking-[0.3em] mb-12 flex items-center gap-2 transition-colors group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Retour au live
        </motion.button>

        {!isSubmitted ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
            <div className="space-y-3">
              <span className="text-amber-500 text-[10px] uppercase tracking-[0.5em] font-bold block">Accès Privé</span>
              <h1 className="text-4xl md:text-5xl font-serif font-light tracking-tight uppercase">Réserver vos <span className="italic">Places</span></h1>
              <p className="text-zinc-400 font-light max-w-xl text-sm leading-relaxed">
                Remplissez les informations ci-dessous. Un ticket numérique d'accès vous sera transmis par retour de mail.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-zinc-900/30 border border-zinc-900 p-8 md:p-10 rounded-sm">
              {/* NOM COMPLET */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold block">Nom Complet</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  placeholder="Ex: Mihaja Razafy" 
                  className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder-zinc-500 p-4 text-sm font-light focus:outline-none focus:border-amber-500 transition-colors" 
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* ADRESSE EMAIL */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold block">Adresse Email</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})} 
                    placeholder="nom@domaine.com" 
                    className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder-zinc-500 p-4 text-sm font-light focus:outline-none focus:border-amber-500 transition-colors" 
                  />
                </div>
                {/* TÉLÉPHONE */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold block">Téléphone</label>
                  <input 
                    type="tel" 
                    required 
                    value={formData.phone} 
                    onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                    placeholder="Ex: 034 56 789 10" 
                    className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder-zinc-500 p-4 text-sm font-light focus:outline-none focus:border-amber-500 transition-colors" 
                  />
                </div>
              </div>

              {/* NOMBRE DE PERSONNES (INPUT NUMBER MODIFIÉ) */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold block">Nombre de personnes</label>
                <input 
                  type="number" 
                  min="1" 
                  required 
                  value={formData.tickets} 
                  onChange={(e) => setFormData({...formData, tickets: e.target.value})} 
                  placeholder="Ex: 2" 
                  className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder-zinc-500 p-4 text-sm font-light focus:outline-none focus:border-amber-500 transition-colors" 
                />
              </div>

              {/* NOTES COMPLÉMENTAIRES */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold block">Notes complémentaires</label>
                <textarea 
                  rows="3" 
                  value={formData.notes} 
                  onChange={(e) => setFormData({...formData, notes: e.target.value})} 
                  placeholder="Précisez ici vos questions ou requêtes spécifiques..." 
                  className="w-full bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder-zinc-500 p-4 text-sm font-light resize-none focus:outline-none focus:border-amber-500 transition-colors" 
                />
              </div>

              <button type="submit" className="w-full bg-zinc-100 text-zinc-950 text-[10px] uppercase tracking-[0.3em] font-bold py-4 hover:bg-amber-500 transition-colors duration-300">
                Valider ma réservation
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-20 bg-zinc-900/20 border border-zinc-900 rounded-sm space-y-6">
            <div className="text-4xl text-amber-500">✓</div>
            <h3 className="text-2xl font-serif font-light">Demande Enregistrée</h3>
            <p className="text-zinc-400 font-light text-sm max-w-sm mx-auto leading-relaxed">
              Misaotra ! Votre demande pour {formData.tickets} place(s) est validée. L'équipage d'AKO vous contactera très vite.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default BookingPage;