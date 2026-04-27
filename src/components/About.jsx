// Composant À propos
import React from "react";

const About = () => (
  <section id="about" className="py-12 px-4 bg-white dark:bg-gray-900 transition-colors duration-300">
    {/* Titre */}
    <h2 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-400 text-center">À propos de moi</h2>
    {/* Description */}
    <div className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-200 text-center">
      <img src="/images/portrait.png" alt="Portrait" className="mx-auto mb-4 rounded-full w-32 h-32 object-cover border-4 border-blue-400 dark:border-blue-700" />
      <p>Développeur passionné, spécialisé en React, Node.js et design moderne. J'aime créer des applications web performantes et intuitives. Curieux, créatif et rigoureux, je suis toujours prêt à relever de nouveaux défis.</p>
    </div>
  </section>
);

export default About;
