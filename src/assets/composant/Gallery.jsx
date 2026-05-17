import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  // État pour stocker les photos du JSON
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetch('/db.json')
      .then((response) => response.json())
      .then((data) => {
        setPhotos(data.gallery); // On récupère la table gallery
      })
      .catch((error) => console.error("Erreur galerie:", error));
  }, []);

  // Fonction magique pour donner la bonne taille visible par Tailwind
  const getGridSize = (id) => {
    switch (id) {
      case 1: return "md:col-span-2 md:row-span-2";
      case 2: return "md:col-span-1 md:row-span-1";
      case 3: return "md:col-span-1 md:row-span-1";
      case 4: return "md:col-span-1 md:row-span-2";
      case 5: return "md:col-span-2 md:row-span-1";
      default: return "md:col-span-1 md:row-span-1";
    }
  };

  return (
    <section id="souvenirs" className="bg-zinc-950 py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* EN-TÊTE DE SECTION - Identique */}
        <div className="mb-16 text-center space-y-4">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-zinc-500 text-[10px] uppercase tracking-[0.8em]"
          >
            Chroniques Visuelles
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-serif text-white font-light">
            Moments <span className="italic font-normal">&</span> Souvenirs
          </h2>
        </div>

        {/* GRILLE ASYMÉTRIQUE - Identique */}
        <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-none md:grid-rows-3 gap-4 h-auto md:h-[1000px]">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              // Ici, on utilise getGridSize(photo.id) pour forcer l'attribution des styles
              className={`relative group overflow-hidden bg-zinc-900 border border-zinc-800 ${getGridSize(photo.id)}`}
            >
              <img 
                src={photo.url} 
                alt={photo.title}
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-40"
              />

              <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                <span className="text-amber-500 text-[10px] uppercase tracking-widest mb-2">
                  {photo.category}
                </span>
                <h3 className="text-white text-2xl font-serif tracking-wide">
                  {photo.title}
                </h3>
              </div>

              <div className="absolute inset-4 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            </motion.div>
          ))}
        </div>

        {/* PIED DE SECTION - Identique */}
        <div className="mt-12 text-center">
          <p className="text-zinc-600 text-sm font-light italic">
            "Chaque image capture une note que nous ne jouerons jamais deux fois."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Gallery;