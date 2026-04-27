
// Composant Contact avec design amélioré, mode sombre et commentaires ligne par ligne
// Importation de React et du hook useState
import React, { useState } from "react";



// Importation d'EmailJS
import emailjs from 'emailjs-com';

// Définition du composant Contact
const Contact = () => {
  // États pour les champs du formulaire
  const [nom, setNom] = useState(""); // Champ nom
  const [email, setEmail] = useState(""); // Champ email
  const [message, setMessage] = useState(""); // Champ message
  const [error, setError] = useState(""); // Message d'erreur
  const [success, setSuccess] = useState(""); // Message de succès

  // Fonction de validation de l'email
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // Fonction de gestion de l'envoi du formulaire
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche le rechargement de la page
    setError(""); // Réinitialise l'erreur
    setSuccess(""); // Réinitialise le succès

    // Validation des champs
    if (!nom || !email || !message) {
      setError("Veuillez remplir tous les champs.");
      return;
    }
    if (!validateEmail(email)) {
      setError("Veuillez entrer un email valide.");
      return;
    }

    // Initialiser EmailJS (remplacer YOUR_PUBLIC_KEY par votre clé publique EmailJS)
    emailjs.init("YOUR_PUBLIC_KEY");

    // Paramètres de l'email
    const templateParams = {
      to_email: "phileonskiyana1@gmail.com",
      from_name: nom,
      from_email: email,
      message: message,
    };

    // Envoyer l'email via EmailJS
    // Remplacer YOUR_SERVICE_ID et YOUR_TEMPLATE_ID par vos identifiants EmailJS
    emailjs
      .send("service_xrx4i1i", "template_u2yfkmf", templateParams)
      .then(
        () => {
          setSuccess("Message envoyé avec succès!");
          setNom("");
          setEmail("");
          setMessage("");
        },
        (error) => {
          setError(
            "Erreur lors de l'envoi du message. Veuillez réessayer."
          );
          console.error("EmailJS error:", error);
        }
      );
  };

  // Rendu du composant
  return (
    // Section principale du formulaire de contact
    <section
      id="contact"
      className="py-12 px-4 transition-colors duration-300 bg-white dark:bg-gray-900"
    >
      {/* Titre de la section */}
      <h2 className="text-3xl font-extrabold mb-6 text-blue-700 dark:text-blue-400 text-center">
        Contact
      </h2>
      {/* Affichage des messages d'erreur ou de succès */}
      {error && (
        <div className="mb-4 text-red-600 dark:text-red-400 text-center font-semibold">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-4 text-green-600 dark:text-green-400 text-center font-semibold">
          {success}
        </div>
      )}
      {/* Formulaire de contact */}
      <form
        className="max-w-lg mx-auto flex flex-col gap-6 p-8 rounded-xl shadow-lg bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-800 dark:to-gray-900"
        style={{ boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.2)" }}
        onSubmit={handleSubmit}
      >
        {/* Champ Nom */}
        <input
          type="text"
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          className="border-2 border-blue-300 dark:border-blue-700 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        />
        {/* Champ Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border-2 border-purple-300 dark:border-purple-700 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        />
        {/* Champ Message */}
        <textarea
          placeholder="Message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border-2 border-pink-300 dark:border-pink-700 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 dark:focus:ring-pink-400 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        ></textarea>
        {/* Bouton d'envoi */}
        <button
          type="submit"
          className="bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 dark:from-blue-700 dark:via-purple-700 dark:to-pink-700 text-white py-3 rounded-lg font-bold shadow-md hover:scale-105 hover:from-blue-700 hover:via-purple-600 hover:to-pink-600 transition-transform duration-200"
        >
          Envoyer
        </button>
      </form>
      {/* Astuce pour activer le mode sombre : Ajoutez 'dark' à la balise <html> ou utilisez un toggle dans votre app */}
    </section>
  );
};

// Export du composant Contact
export default Contact;
