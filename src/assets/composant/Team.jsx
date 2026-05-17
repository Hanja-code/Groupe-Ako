import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import MemberCard from './MemberCard';

const Team = ({ onSelectMember }) => {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    // Récupération des données depuis le fichier situé dans /public/db.json
    fetch('/db.json')
      .then((response) => response.json())
      .then((data) => {
        // On mélange le tableau des membres de manière aléatoire
        const shuffled = [...data.members].sort(() => 0.5 - Math.random());
        // On n'en garde que les 3 premiers pour l'aperçu de l'accueil
        setMembers(shuffled.slice(0, 3));
      })
      .catch((error) => console.error("Erreur lors du chargement de l'équipe :", error));
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  return (
    <section id="legroupe" className="bg-zinc-950 py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-4">
            <span className="text-amber-500/80 text-[10px] uppercase tracking-[0.5em] font-bold block">L'Équipage</span>
            <h2 className="text-5xl font-serif text-white font-light tracking-tight">
              Ceux qui font vibrer <span className="italic font-normal">AKO</span>
            </h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <a href="#lesmembres" className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 hover:text-white border-b border-zinc-800 hover:border-white pb-2 transition-all duration-300">
              Voir plus
            </a>
          </motion.div>
        </div>

        {/* Le clic renvoie maintenant vers la fonction globale de navigation plein écran */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {members.map((member) => (
            <div 
              key={member.id} 
              onClick={() => onSelectMember && onSelectMember(member)} 
              className="cursor-pointer"
            >
              <MemberCard member={member} variants={itemVariants} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Team;