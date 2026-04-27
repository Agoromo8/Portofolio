
// Composant Skills : affiche les compétences avec icônes et niveaux
import React from "react";

const skills = [
  {
    name: "React",
    icon: "/images/react.svg",
    level: "Avancé"
  },
  {
    name: "JavaScript",
    icon: "/images/javascript.svg",
    level: "Avancé"
  },
  {
    name: "Tailwind CSS",
    icon: "/images/logo.svg",
    level: "Intermédiaire"
  },
  {
    name: "Node.js",
    icon: "/images/node-js-svgrepo-com.svg",
    level: "Intermédiaire"
  }
];

const Skills = () => (
  // Section principale des compétences
  <section id="skills" className="py-12 px-4 bg-white dark:bg-gray-900 transition-colors duration-300">
    {/* Titre de la section */}
    <h2 className="text-2xl font-bold mb-8 text-blue-700 dark:text-blue-400 text-center">Compétences</h2>
    {/* Liste des compétences */}
    <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
      {skills.map((skill, idx) => (
        // Carte compétence
        <div key={idx} className="bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-lg p-6 flex flex-col items-center">
          {/* Icône de la compétence */}
          <img src={skill.icon} alt={skill.name} className="w-12 h-12 mb-4" />
          {/* Nom de la compétence */}
          <h3 className="text-lg font-bold mb-2 text-blue-700 dark:text-blue-400 text-center">{skill.name}</h3>
          {/* Niveau */}
          <span className="text-purple-600 dark:text-purple-400 font-semibold">{skill.level}</span>
        </div>
      ))}
    </div>
  </section>
);

// Export du composant Skills
export default Skills;
