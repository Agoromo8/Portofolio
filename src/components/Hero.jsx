
// Composant Hero : section d'accueil avec présentation et animation
const Hero = () => {
  return (
    // Section principale du Hero, fond image et dégradé
    <section
      className="bg-cover bg-center pt-20 lg:pt-32 -z-1 animate-fade-in-up"
      id="home"
      style={{
        backgroundImage: 'linear-gradient(90deg, rgba(29,78,216,0.7) 0%, rgba(139,92,246,0.7) 50%, rgba(236,72,153,0.7) 100%), url(/images/dark.jpg)',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Conteneur principal, grille responsive */}
      <div className="container section items-center lg:grid lg:grid-cols-2 lg:gap-10 z-1">
        {/* Bloc texte de présentation */}
        <div className="animate-fade-in-left duration-700">
          {/* Nom */}
          <p className="text-pink-200 text-lg font-semibold mb-4 drop-shadow-lg">Phileon Kiyana</p>
          {/* Titre */}
          <h1 className="text-5xl font-extrabold text-white mb-6 drop-shadow-lg">DEVELOPPEUR INFORMATIQUE</h1>
          {/* Liste des domaines */}
          <ul className="mt-6 space-y-2">
            <li>
              <a href="#" className="flex items-center text-lg font-bold text-blue-200 hover:text-pink-300 transition-colors duration-200">
                Web
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center text-lg font-bold text-purple-200 hover:text-pink-300 transition-colors duration-200">
                Mobile
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center text-lg font-bold text-pink-200 hover:text-blue-300 transition-colors duration-200">
                Software
              </a>
            </li>
          </ul>
          {/* Expérience */}
          <ul className="mt-6 -ml-1">
            <li className="flex items-center space-x-2">
              <strong className="strong text-white text-3xl font-extrabold animate-bounce">3+</strong>
              <strong className="span text-white text-lg font-semibold">
                Ans<br />
                d&apos;expérience
              </strong>
            </li>
          </ul>
        </div>
        {/* Bloc image */}
        {/* Bloc image, fond dégradé et ombre */}
        <figure className="w-full lg:max-w-[320px] lg:ml-auto mx-auto rounded-full bg-gradient-to-b from-blue-100 to-pink-200 dark:from-gray-800 dark:to-gray-900 items-center shadow-xl animate-fade-in-right duration-700 p-4 flex justify-center">
          {/* Image de profil circulaire */}
          <img
            src="/images/MOON.JPG"
            width={500}
            height={500}
            alt="MOON"
            className="w-64 h-64 object-cover rounded-full shadow-lg border-4 border-pink-300 dark:border-blue-700 hover:scale-105 transition-transform duration-300"
            style={{}}
          />
        </figure>
      </div>
    </section>
  );
};

// Export du composant Hero
export default Hero;
