// Composant Témoignages
import React from "react";

const Testimonials = () => (
  <section id="testimonials" className="py-12 px-4 bg-gradient-to-br from-purple-50 to-blue-100 dark:from-gray-800 dark:to-gray-900 transition-colors duration-300">
    {/* Titre */}
    <h2 className="text-2xl font-bold mb-4 text-purple-700 dark:text-purple-400 text-center">Témoignages</h2>
    {/* Témoignages */}
    <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-8">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <p className="text-gray-700 dark:text-gray-200 italic">“Un développeur très professionnel, à l’écoute et force de proposition.”</p>
        <span className="block mt-4 font-bold text-blue-600 dark:text-blue-400">— Client A</span>
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <p className="text-gray-700 dark:text-gray-200 italic">“Livraison rapide et qualité au rendez-vous. Je recommande !”</p>
        <span className="block mt-4 font-bold text-blue-600 dark:text-blue-400">— Client B</span>
      </div>
    </div>
  </section>
);

export default Testimonials;
