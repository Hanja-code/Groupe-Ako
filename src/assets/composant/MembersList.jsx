import React, { useState, useEffect } from 'react';
import MemberCard from './MemberCard';

const MembersList = ({ onSelectMember }) => {
  // On remplace la constante statique par un état (state)
  const [membersData, setMembersData] = useState([]);

  useEffect(() => {
    // Appel du fichier db.json situé dans le dossier public
    fetch('/db.json')
      .then((response) => response.json())
      .then((data) => {
        // On met à jour les données avec le tableau 'members' du JSON
        setMembersData(data.members);
      })
      .catch((error) => console.error("Erreur de chargement des membres:", error));
  }, []);

  return (
    <section className="bg-zinc-950 pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-20">
          <h1 className="text-5xl md:text-6xl font-serif text-white font-light mb-6">
            Les <span className="italic">Membres</span>
          </h1>
          <p className="text-zinc-400 text-xl font-light leading-relaxed border-l border-zinc-800 pl-6">
            “Derrière chaque guitare, il y a une histoire.” 
            Découvrez les visages et les parcours qui forgent l'identité sonore de AKO.
          </p>
        </div>

        {/* La grille reste identique, on ajoute simplement le déclencheur de clic sur chaque membre */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {membersData.map((member) => (
            <div 
              key={member.id} 
              onClick={() => onSelectMember && onSelectMember(member)} 
              className="cursor-pointer"
            >
              <MemberCard member={member} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembersList;