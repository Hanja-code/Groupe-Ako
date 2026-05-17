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
import MemberProfile from "./assets/composant/MemberProfile"; 
import BookingPage from "./assets/composant/BookingPage"; 
import TeaserPage from "./assets/composant/TeaserPage"; 

const App = () => {
  const [currentPage, setCurrentPage] = useState("accueil");
  const [activeMember, setActiveMember] = useState(null);

  useEffect(() => {
    const handleHashChange = () => {
      // Nettoie le hash, convertit en minuscule et gère les variations d'accents du mot événement
      let hash = window.location.hash.replace("#", "").toLowerCase();
      
      if (hash === "événement" || hash === "evenement") {
        hash = "evenement";
      }

      if (hash) {
        if (hash !== "profil") {
          setActiveMember(null);
        }
        setCurrentPage(hash);
      } else {
        setCurrentPage("accueil");
        setActiveMember(null);
      }
      window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Fonction pour basculer sur la page profil d'un membre précis
  const navigateToProfile = (member) => {
    setActiveMember(member);
    setCurrentPage("profil");
    window.location.hash = "#profil";
  };

  // Fonctions génériques pour quitter une vue isolée
  const handleBack = () => {
    window.history.back(); 
  };

  return (
    <div className="bg-zinc-950 min-h-screen">
      <Header />

      <main>
        {/* PAGE ACCUEIL */}
        {currentPage === "accueil" && (
          <>
            <Acceuil />
            <About />
            <Team onSelectMember={navigateToProfile} />
            <FeaturedEvent 
              onNavigateToBooking={() => { setCurrentPage("reservation"); window.location.hash = "#reservation"; }}
              onNavigateToTeaser={() => { setCurrentPage("teaser"); window.location.hash = "#teaser"; }}
            />
            <Gallery />
          </>
        )}

        {/* PAGE HISTOIRE */}
        {currentPage === "histoire" && <HistoryPage />}

        {/* PAGE UNIVERS */}
        {currentPage === "univers" && (
          <>
            <About />
            <Gallery />
          </>
        )}

        {/* PAGE LES MEMBRES */}
        {currentPage === "lesmembres" && (
          <MembersList onSelectMember={navigateToProfile} />
        )}

        {/* VUE ISOLÉE : PAGE ÉVÉNEMENT (Appelée via l'onglet dédié du Header/Footer) */}
        {currentPage === "evenement" && (
          <FeaturedEvent 
            onNavigateToBooking={() => { setCurrentPage("reservation"); window.location.hash = "#reservation"; }}
            onNavigateToTeaser={() => { setCurrentPage("teaser"); window.location.hash = "#teaser"; }}
          />
        )}

        {/* PAGE CONTACT (Accessible via le bouton "Collaborer") */}
        {currentPage === "contact" && <Contact />}

        {/* VUE COMPLÈTE : PAGE DE PROFIL UNIQUE */}
        {currentPage === "profil" && (
          <MemberProfile member={activeMember} onBack={handleBack} />
        )}

        {/* VUE COMPLÈTE : PAGE DE RÉSERVATION */}
        {currentPage === "reservation" && (
          <BookingPage onBack={handleBack} />
        )}

        {/* VUE COMPLÈTE : PAGE DU TEASER VIDÉO */}
        {currentPage === "teaser" && (
          <TeaserPage onBack={handleBack} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;