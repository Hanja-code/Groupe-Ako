import React from 'react'
import image_3 from '../../../public/images/image_5.jpg'

function Acceuil() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-zinc-950">
      {/* Image de fond avec effet blur léger */}
      <img 
        src={image_3}
        alt="AKO - Ambiance guitare en studio"
        className="absolute inset-0 w-full h-full object-cover blur-[2px] scale-105" 
      />
      {/* Note: scale-105 évite les bords blancs causés par le blur */}

      {/* Overlay : Une couche de noir transparent */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent"></div>

      {/* Conteneur de texte centré verticalement */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex flex-col justify-center px-6 md:px-12">
        
        <div className="w-full md:w-2/3">
          <h2 className="text-[10px] md:text-sm uppercase tracking-[0.4em] text-zinc-300 mb-2">
            Le Son Authentique
          </h2>
          
          <h1 className="text-4xl md:text-7xl font-serif tracking-[0.2em] text-white font-light leading-tight mb-6">
            Découvrez <span className="font-bold">AKO</span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-100 max-w-xl leading-relaxed mb-10">
            Entre résonance acoustique et rythmes modernes, explorez notre univers musical unique.
          </p>
          
          {/* Bouton d'action responsive */}
          <div className="flex flex-col sm:flex-row">
            <button className="w-full sm:w-auto px-10 py-4 border border-white text-[10px] md:text-xs uppercase tracking-[0.3em] text-white hover:bg-white hover:text-zinc-950 transition-all duration-300">
              Écouter le Dernier Single
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Acceuil;