
// Composant Toggle Mode Sombre
import React, { useEffect, useState } from "react";


const DarkModeToggle = () => {
  // État pour le mode sombre, initialisé depuis localStorage si présent
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme-dark');
    return saved === 'true';
  });

  // Appliquer la classe 'dark' sur <html> selon l'état et sauvegarder dans localStorage
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem('theme-dark', 'true');
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem('theme-dark', 'false');
    }
  }, [dark]);

  // Rendu du bouton toggle, positionné en bas à droite
  return (
    // Bouton pour activer/désactiver le mode sombre
    <button
      onClick={() => setDark(!dark)} // Inverse l'état du mode sombre
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-gray-700 dark:to-gray-900 text-white px-4 py-2 rounded-full shadow-lg hover:scale-105 transition-transform duration-200"
      aria-label="Toggle dark mode"
    >
      {/* Affiche l'icône et le texte selon l'état */}
      {dark ? "☾ Mode clair" : "☀ Mode sombre"}
    </button>
  );
};

// Export du composant
export default DarkModeToggle;
