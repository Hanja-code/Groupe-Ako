import React from 'react';
import image_groupe from '../../../public/images/IMG_1335 (1).jpg'

const About = () => {
  return (
    <section id="univers" className="bg-zinc-950 py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* CÔTÉ TEXTE */}
          <div className="space-y-8">
            <div className="space-y-2">
              <span className="text-zinc-500 text-xs uppercase tracking-[0.4em] block">
                L'Essence du Groupe
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-white font-light tracking-wide">
                Derrière les guitares
              </h2>
            </div>

            <div className="space-y-6 text-zinc-400 leading-relaxed text-lg font-light">
              <p>
                Nous étions des élèves dispersés, chacun cherchant sa propre vibration. Aujourd’hui, nous avançons ensemble à travers la musique, unis par une vision commune.
              </p>
              <p>
                <span className="text-white font-medium">AKO</span> n’est pas seulement un groupe, c’est une résonance. Ce qui nous différencie ? Notre capacité à transformer le silence en une architecture sonore où chaque note a sa place, chaque rythme son histoire.
              </p>
              <p>
                Notre mission est simple : créer un pont entre l'émotion pure et la précision technique, pour offrir une expérience qui reste, bien après la dernière note.
              </p>
            </div>

            {/* PETIT DÉTAIL ÉLÉGANT : SIGNATURE OU DEVISE */}
            <div className="pt-4">
              <div className="h-[1px] w-12 bg-zinc-700 mb-4"></div>
              <p className="text-zinc-500 italic font-serif">
                "La musique commence là où s'arrête le pouvoir des mots."
              </p>
            </div>
          </div>

          {/* CÔTÉ IMAGE */}
          <div className="relative">
            {/* Décoration : Bordure fine derrière l'image pour le style */}
            <div className="absolute -inset-4 border border-zinc-800 translate-x-2 translate-y-2 -z-10"></div>
            
            <div className="aspect-[5/5] overflow-hidden bg-zinc-900 shadow-2xl">
              <img 
                src={image_groupe}
                alt="Ambiance AKO" 
                className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              />
            </div>

            {/* Badge flottant optionnel */}
            <div className="absolute -bottom-6 -left-6 bg-zinc-900 border border-zinc-800 p-6 hidden lg:block">
              <p className="text-white text-3xl font-serif">2024</p>
              <p className="text-zinc-500 text-[10px] uppercase tracking-widest">Fondation</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;