
// Composant Footer : affiche les liens sociaux et le copyright
import React from "react";

// Définition du composant Footer
const Footer = () => (
  // Footer principal, section en bas de page
  <footer className="py-6 px-4 bg-gradient-to-r from-blue-700 via-purple-700 to-pink-700 dark:bg-gray-900 text-white dark:text-gray-200 text-center mt-12">
    {/* Copyright dynamique, année actuelle et nom */}
    <p className="mb-2">&copy; {new Date().getFullYear()} Phileon. Tous droits réservés.</p>
    {/* Bloc des liens sociaux */}
    <div className="mt-2 flex justify-center gap-6">
      {/* Lien vers le profil GitHub */}
      <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-300 transition-colors duration-200">GitHub</a>
      {/* Lien vers le profil LinkedIn */}
      <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-300 transition-colors duration-200">LinkedIn</a>
      {/* Lien pour envoyer un email */}
      <a href="mailto:phileonskiyana1@gmail.com" className="hover:text-pink-300 transition-colors duration-200">Email</a>
    </div>
  </footer>
);

// Export du composant Footer
export default Footer;
