
// Composant Portfolio : affiche les projets réalisés
import React from "react";

const projects = [
  {
    title: "Site Vitrine React",
    description: "Un site vitrine moderne réalisé avec React et Tailwind CSS.",
    image: "/images/react.svg",
    link: "#"
  },
  {
    title: "Application Mobile Expo",
    description: "Application mobile cross-platform développée avec Expo.",
    image: "/images/expo-svgrepo-com.svg",
    link: "#"
  },
  {
    title: "Dashboard Node.js",
    description: "Dashboard interactif pour la gestion de données en temps réel.",
    image: "/images/node-js-svgrepo-com.svg",
    link: "#"
  }
];

const Portfolio = () => (
  // Section principale du portfolio
  <section id="portfolio" className="py-12 px-4 bg-white dark:bg-gray-900 transition-colors duration-300">
    {/* Titre de la section */}
    <h2 className="text-2xl font-bold mb-8 text-blue-700 dark:text-blue-400 text-center">Portfolio</h2>
    {/* Liste des projets */}
    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {projects.map((project, idx) => (
        // Carte projet
        <div key={idx} className="bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-lg p-6 flex flex-col items-center">
          {/* Image du projet */}
          <img src={project.image} alt={project.title} className="w-16 h-16 mb-4" />
          {/* Titre du projet */}
          <h3 className="text-lg font-bold mb-2 text-blue-700 dark:text-blue-400 text-center">{project.title}</h3>
          {/* Description du projet */}
          <p className="text-gray-700 dark:text-gray-200 mb-4 text-center">{project.description}</p>
          {/* Lien vers le projet */}
          <a href={project.link} className="text-purple-600 dark:text-purple-400 font-semibold hover:underline">Voir le projet</a>
        </div>
      ))}
    </div>
  </section>
);

// Export du composant Portfolio
export default Portfolio;
