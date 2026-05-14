import React, { useState, useEffect } from "react";
import Header from "./assets/composant/Header";
import Acceuil from "./assets/composant/Acceuil";
import Footer from "./assets/composant/Footer";
import About from "./assets/composant/About";
import Team from "./assets/composant/Team";
import FeaturedEvent from "./assets/composant/FeaturedEvent";
import Gallery from "./assets/composant/Gallery";
import HistoryPage from "./assets/composant/HistoryPage";
import MembersList from "./assets/composant/MembersList";
import Contact from "./assets/composant/Contact";

const App = () => {
  // 1. On crée un état pour savoir quelle page afficher
  // Par défaut, on affiche l'accueil
  const [currentPage, setCurrentPage] = useState("accueil");

  // 2. On écoute les changements d'URL (quand on clique sur les liens du Header)
  useEffect(() => {
    const handleHashChange = () => {
      // On récupère le nom après le # (ex: #histoire -> histoire)
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (hash) {
        setCurrentPage(hash);
      } else {
        setCurrentPage("accueil");
      }
      // On remonte en haut de page lors du changement
      window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", handleHashChange);
    // On vérifie au chargement initial si un hash est présent
    handleHashChange();

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <div className="bg-zinc-950 min-h-screen">
      <Header />

      <main>
        {/* 3. Affichage conditionnel des pages */}
        
        {/* PAGE ACCUEIL (Regroupe plusieurs sections) */}
        {currentPage === "accueil" && (
          <>
            <Acceuil />
            <About />
            <Team />
            <FeaturedEvent />
            <Gallery />
          </>
        )}

        {/* PAGE HISTOIRE */}
        {currentPage === "histoire" && <HistoryPage />}

        {/* PAGE UNIVERS (On peut réutiliser About/Gallery ici) */}
        {currentPage === "univers" && (
          <>
            <About />
            <Gallery />
          </>
        )}

        {/* PAGE LES MEMBRES */}
        {currentPage === "lesmembres" && <MembersList />}

        {/* PAGE CONTACT */}
        {currentPage === "contact" && <Contact />}
      </main>

      <Footer />
    </div>
  );
};

export default App;