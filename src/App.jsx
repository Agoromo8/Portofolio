// Import principal de React
import React from 'react';
// Importation des composants du projet
import Header from "./components/Header";
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import DarkModeToggle from './components/DarkModeToggle';


// Définition du composant principal App
const App = () => {
  return (
    // Conteneur principal de l'application
    <div className="relative min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Bouton toggle mode sombre, toujours visible en bas à droite */}
      <DarkModeToggle />
      {/* Header de navigation en haut de page */}
      <Header />
      {/* Main : contenu principal du site */}
      <main>
        {/* Section Hero avec animation fade-in */}
        <div className="animate-fade-in-up duration-700">
          <Hero />
        </div>
        {/* Section À propos avec animation fade-in */}
        <div className="animate-fade-in-up duration-700 delay-100">
          <About />
        </div>
        {/* Section Portfolio avec animation fade-in */}
        <div className="animate-fade-in-up duration-700 delay-200">
          <Portfolio />
        </div>
        {/* Section Compétences avec animation fade-in */}
        <div className="animate-fade-in-up duration-700 delay-300">
          <Skills />
        </div>
        {/* Section Témoignages avec animation fade-in */}
        <div className="animate-fade-in-up duration-700 delay-400">
          <Testimonials />
        </div>
        {/* Section Timeline/Blog avec animation fade-in */}
        <div className="animate-fade-in-up duration-700 delay-500">
          <Timeline />
        </div>
        {/* Section Contact avec animation fade-in */}
        <div className="animate-fade-in-up duration-700 delay-600">
          <Contact />
        </div>
      </main>
      {/* Footer en bas de page */}
      <Footer />
    </div>
  );
};

// Export du composant principal App
export default App;