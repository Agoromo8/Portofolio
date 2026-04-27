
// Importation des hooks et icônes
import { useState } from "react";
import { Menu, X } from "lucide-react";


// Définition du composant Header
const Header = () => {
  // État pour le menu mobile
  const [isOpen, setisOpen] = useState(false);

  // Rendu du composant
  return (
    // Header principal, fixe en haut de la page
    <header className="fixed w-full bg-gradient-to-r from-blue-700 via-purple-700 to-pink-700 dark:bg-gray-900 shadow-lg z-20 animate-fade-in-down">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Nom du site */}
        <a href="#" className="text-3xl font-extrabold text-white dark:text-blue-300 tracking-wide drop-shadow-lg transition-colors duration-300 hover:text-pink-300">Phileon</a>
        {/* Menu desktop */}
        <nav className="hidden lg:flex md:items-center">
          <ul className="flex space-x-6">
            {/* Lien Accueil */}
            <li><a href="#" className="text-white dark:text-blue-200 font-semibold px-3 py-2 rounded-lg hover:bg-pink-500 hover:text-white transition-colors duration-200">Acceuil</a></li>
            {/* Lien Portfolio */}
            <li><a href="#portfolio" className="text-white dark:text-blue-200 font-semibold px-3 py-2 rounded-lg hover:bg-purple-500 hover:text-white transition-colors duration-200">Portfolio</a></li>
            {/* Lien Compétence */}
            <li><a href="#skills" className="text-white dark:text-blue-200 font-semibold px-3 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition-colors duration-200">Compétence</a></li>
            {/* Lien Blog */}
            <li><a href="#timeline" className="text-white dark:text-blue-200 font-semibold px-3 py-2 rounded-lg hover:bg-pink-500 hover:text-white transition-colors duration-200">Blog</a></li>
            {/* Lien Contact */}
            <li><a href="#contact" className="text-white dark:text-blue-200 font-semibold px-3 py-2 rounded-lg hover:bg-purple-500 hover:text-white transition-colors duration-200">Contact</a></li>
          </ul>
        </nav>
        {/* Bouton menu mobile (hamburger) */}
        <button
          className="lg:hidden block text-white dark:text-blue-200 p-2 rounded-full hover:bg-purple-600 transition-colors duration-200"
          onClick={() => setisOpen(!isOpen)}
          aria-label="Ouvrir le menu"
        >
          {/* Icône menu ou croix selon l'état */}
          {!isOpen ? <Menu color="white" size={32} /> : <X color="white" size={32} />}
        </button>
      </div>
      {/* Menu mobile déroulant */}
      {isOpen && (
        <nav className="lg:hidden bg-gradient-to-r from-blue-700 via-purple-700 to-pink-700 dark:bg-gray-900 shadow-lg animate-fade-in-down">
          <ul className="flex flex-col items-center space-y-4 py-6">
            {/* Lien Accueil mobile */}
            <li><a href="#" className="text-white dark:text-blue-200 font-semibold px-4 py-2 rounded-lg hover:bg-pink-500 hover:text-white transition-colors duration-200" onClick={() => setisOpen(false)}>Acceuil</a></li>
            {/* Lien Portfolio mobile */}
            <li><a href="#portfolio" className="text-white dark:text-blue-200 font-semibold px-4 py-2 rounded-lg hover:bg-purple-500 hover:text-white transition-colors duration-200" onClick={() => setisOpen(false)}>Portfolio</a></li>
            {/* Lien Compétence mobile */}
            <li><a href="#skills" className="text-white dark:text-blue-200 font-semibold px-4 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition-colors duration-200" onClick={() => setisOpen(false)}>Compétence</a></li>
            {/* Lien Blog mobile */}
            <li><a href="#timeline" className="text-white dark:text-blue-200 font-semibold px-4 py-2 rounded-lg hover:bg-pink-500 hover:text-white transition-colors duration-200" onClick={() => setisOpen(false)}>Blog</a></li>
            {/* Lien Contact mobile */}
            <li><a href="#contact" className="text-white dark:text-blue-200 font-semibold px-4 py-2 rounded-lg hover:bg-purple-500 hover:text-white transition-colors duration-200" onClick={() => setisOpen(false)}>Contact</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
};

// Export du composant Header
export default Header;
