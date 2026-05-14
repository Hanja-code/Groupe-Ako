import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Formulaire envoyé :", formState);
    alert("Merci ! Votre message a été simulé dans la console.");
  };

  return (
    <section id="contact" className="bg-zinc-950 py-32 px-6 md:px-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* GAUCHE : INFOS DE CONTACT & RÉSEAUX */}
          <div className="space-y-12">
            <div className="space-y-6">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-zinc-500 text-[10px] uppercase tracking-[0.8em] block"
              >
                Collaborations
              </motion.span>
              <h2 className="text-5xl md:text-7xl font-serif text-white font-light">
                Restons en <span className="italic">contact</span>
              </h2>
              <p className="text-zinc-400 text-lg font-light max-w-md">
                Pour vos projets de concerts, vos propositions de collaborations ou simplement pour nous saluer.
              </p>
            </div>

            {/* LIENS DIRECTS */}
            <div className="space-y-8">
              <div className="group cursor-pointer">
                <p className="text-zinc-600 text-[11px] uppercase tracking-widest mb-2">Email</p>
                <a href="mailto:contact@ako-music.com" className="text-xl md:text-2xl text-white hover:text-amber-500 transition-colors duration-300">
                  contact@ako-music.com
                </a>
              </div>

              <div className="group cursor-pointer">
                <p className="text-zinc-600 text-[11px] uppercase tracking-widest mb-2">WhatsApp / Tel</p>
                <a href="https://wa.me/yourphonenumber" target="_blank" rel="noreferrer" className="text-xl md:text-2xl text-white hover:text-green-500 transition-colors duration-300">
                  +33 6 00 00 00 00
                </a>
              </div>
            </div>

            {/* RÉSEAUX SOCIAUX */}
            <div className="pt-8 flex gap-8">
              {['Instagram', 'Spotify', 'YouTube', 'Bandcamp'].map((social) => (
                <a key={social} href="#" className="text-xs uppercase tracking-widest text-zinc-500 hover:text-white transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* DROITE : FORMULAIRE */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 border border-zinc-800 p-8 md:p-12"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500">Nom</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-zinc-800 py-3 text-white focus:outline-none focus:border-white transition-colors"
                    placeholder="Votre nom"
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-transparent border-b border-zinc-800 py-3 text-white focus:outline-none focus:border-white transition-colors"
                    placeholder="votre@email.com"
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500">Message</label>
                <textarea 
                  rows="4"
                  className="w-full bg-transparent border-b border-zinc-800 py-3 text-white focus:outline-none focus:border-white transition-colors resize-none"
                  placeholder="Comment pouvons-nous collaborer ?"
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  required
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-white text-zinc-950 text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-zinc-200 transition-colors"
              >
                Envoyer le message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;