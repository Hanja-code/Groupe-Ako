import React from 'react';
import { motion } from 'framer-motion';

const HistoryPage = () => {
  const storySections = [
    {
      title: "Les Débuts",
      subtitle: "L'ère de l'ANAC",
      content: "Tout a commencé à l'ANAC. Une période marquée par l'apprentissage en autodidacte et les premières difficultés techniques. C'est ici que le désir d'indépendance est né, menant à notre séparation avec l'orchestre principal.",
      image: "/images/ANAC.jpg", // CORRIGÉ
      align: "left"
    },
    {
      title: "La Naissance",
      subtitle: "L'Orchestre Guitare",
      content: "L'idée était audacieuse : créer une formation centrée uniquement sur la guitare. Mais les débuts furent rudes. Le manque de cohésion et les problèmes logistiques ont failli mettre fin au projet avant même qu'il ne commence.",
      image: "/images/fond_Accueil.png", // CORRIGÉ
      align: "right"
    },
    {
      title: "Le Grand Changement",
      subtitle: "L'Union fait la force",
      content: "Le projet du concert a tout changé. Les répétitions intensives et les efforts partagés ont soudé le groupe. Ce n'était plus seulement des musiciens, mais une entité unie par un objectif commun.",
      image: "/images/repetition.jpeg", // CORRIGÉ
      align: "left"
    },
    {
      title: "Le Succès",
      subtitle: "Une nuit inoubliable",
      content: "Le concert fut une révélation. Les souvenirs de cette scène et l'attachement créé entre nous et le public ont marqué l'apogée de notre première aventure.",
      image: "/images/fin_de_concert.jpg", // CORRIGÉ
      align: "right"
    },
    {
      title: "La Séparation",
      subtitle: "Le silence forcé",
      content: "Puis vint le temps des vacances et des contraintes financières. Le groupe s'est dispersé, laissant un vide immense et l'incertitude sur l'avenir de notre musique.",
      image: "/images/image_4.jpg", // CORRIGÉ
      align: "left"
    },
    {
      title: "La Renaissance",
      subtitle: "AKO : Le Nouveau Départ",
      content: "Aujourd'hui, nous nous réunissons. Plus qu'une réunion, c'est une renaissance. AKO devient un projet indépendant, porté by l'expérience et une passion intacte.",
      image: "/images/renaissance.jpeg", // CORRIGÉ ET SÉCURISÉ
      align: "right"
    }
  ];

  return (
    <main className="bg-zinc-950 pt-32 pb-20 relative overflow-hidden">
      {/* EFFET DE FOND : Halo lumineux diffus pour donner de la profondeur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1000px] bg-[radial-gradient(circle_at_50%_0%,_#18181b_0%,_transparent_70%)] pointer-events-none opacity-50"></div>

      {/* HEADER DE LA PAGE */}
      <section className="relative z-10 max-w-4xl mx-auto text-center px-6 mb-32">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif text-white font-light mb-8"
        >
          Notre <span className="italic">Histoire</span>
        </motion.h1>
        <p className="text-zinc-500 text-lg leading-relaxed uppercase tracking-widest text-sm">
          Du premier accord à la renaissance indépendante.
        </p>
      </section>

      {/* TIMELINE NARRATIVE */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-40">
        {storySections.map((section, index) => (
          <motion.section 
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            /* Alternance subtile de fond sur les sections impaires */
            className={`flex flex-col ${section.align === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24 p-4 md:p-8 rounded-2xl ${index % 2 !== 0 ? 'bg-zinc-900/20 backdrop-blur-sm border border-white/5' : ''}`}
          >
            {/* TEXTE */}
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-amber-500 font-mono text-sm tracking-tighter">0{index + 1}</span>
                <div className="h-[1px] w-12 bg-zinc-800"></div>
                <span className="text-zinc-500 text-xs uppercase tracking-[0.3em] font-bold">
                  {section.subtitle}
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-white font-light tracking-wide">
                {section.title}
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed font-light">
                {section.content}
              </p>
            </div>

            {/* IMAGE / VISUEL AVEC ANIMATION REHAUSSÉE */}
            <div className="flex-1 w-full aspect-video md:aspect-square bg-zinc-900 border border-zinc-800 overflow-hidden relative shadow-2xl group">
               <motion.img 
                src={section.image} 
                alt={section.title}
                initial={{ scale: 1.1, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 0.6 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                viewport={{ once: true }}
                className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent pointer-events-none"></div>
            </div>
          </motion.section>
        ))}
      </div>

      {/* SECTION FINALE : APPEL À L'ACTION */}
      <section className="relative z-10 mt-40 text-center px-6">
        <div className="h-20 w-[1px] bg-zinc-800 mx-auto mb-12"></div>
        <h3 className="text-2xl font-serif text-white mb-8 tracking-wide italic">L'aventure ne fait que commencer.</h3>
        
        <a 
          href="#rejoindre"
          className="inline-block px-12 py-4 border border-white text-white text-[10px] uppercase tracking-[0.4em] hover:bg-white hover:text-zinc-950 transition-all duration-500 text-center"
        >
          Rejoindre l'aventure
        </a>
      </section>
    </main>
  );
};

export default HistoryPage;