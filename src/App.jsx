import React, { useState, useEffect } from "react";
import Header from "./assets/composant/Header";
import Acceuil from "./assets/composant/Acceuil";
import Footer from "./assets/composant/Footer";
import About from "./assets/composant/About";
import Team from "./assets/composant/Team";
import FeaturedEvent from "./assets/composant/FeaturedEvent";
import EventsTimeline from "./assets/composant/EventsTimeline";
import Gallery from "./assets/composant/Gallery";
import HistoryPage from "./assets/composant/HistoryPage";
import MembersList from "./assets/composant/MembersList";
import Contact from "./assets/composant/Contact";
import MemberProfile from "./assets/composant/MemberProfile"; 
import BookingPage from "./assets/composant/BookingPage"; 
import TeaserPage from "./assets/composant/TeaserPage"; 
// AJOUT : Importation de la nouvelle page de communauté
import JoinAdventurePage from "./assets/composant/JoinAdventurePage"; 

const App = () => {
  const [currentPage, setCurrentPage] = useState("accueil");
  const [activeMember, setActiveMember] = useState(null);
  
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch('/db.json')
      .then((response) => response.json())
      .then((data) => {
        if (data && data.events) {
          setEvents(data.events);
        }
      })
      .catch((error) => console.error("Erreur de chargement db.json depuis App.jsx:", error));
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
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

  const navigateToProfile = (member) => {
    setActiveMember(member);
    setCurrentPage("profil");
    window.location.hash = "#profil";
  };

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
              onNavigateToTimeline={() => { setCurrentPage("evenement"); window.location.hash = "#evenement"; }}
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

        {/* PAGE ÉVÉNEMENT */}
        {currentPage === "evenement" && (
          <EventsTimeline 
            eventsData={events}
            onNavigateToBooking={() => { setCurrentPage("reservation"); window.location.hash = "#reservation"; }}
          />
        )}

        {/* AJOUT - PAGE REJOINDRE L'AVENTURE */}
        {currentPage === "rejoindre" && (
          <JoinAdventurePage 
            onNavigateToContact={() => { setCurrentPage("contact"); window.location.hash = "#contact"; }} 
          />
        )}

        {/* PAGE CONTACT */}
        {currentPage === "contact" && <Contact />}

        {/* PAGE DE PROFIL UNIQUE */}
        {currentPage === "profil" && (
          <MemberProfile member={activeMember} onBack={handleBack} />
        )}

        {/* PAGE DE RÉSERVATION */}
        {currentPage === "reservation" && (
          <BookingPage onBack={handleBack} />
        )}

        {/* PAGE DU TEASER VIDÉO */}
        {currentPage === "teaser" && (
          <TeaserPage onBack={handleBack} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;