
import React from 'react';
import logo1 from '../assets/logo1.svg';
import logo2 from '../assets/logo2.svg';
import logo3 from '../assets/logo3.svg';
import logo4 from '../assets/logo4.svg';
import logo5 from '../assets/logo5.svg';
import logo6 from '../assets/logo6.svg';
import banner from '../assets/banner.webp';
import bg from '../assets/bg.svg';

const Header = () => {
  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center mr-3">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent font-bold text-xl">CR</span>
          </div>
          <span className="text-xl font-bold">CryptoRise</span>
        </div>

        {/* Liens de navigation */}
        <ul className="flex space-x-6 items-center">
          <li><a href="#" className="hover:text-blue-200 transition-colors">Accueil</a></li>
          <li><a href="#" className="hover:text-blue-200 transition-colors">Échange</a></li>
          <li><a href="#" className="hover:text-blue-200 transition-colors">Caractéristiques</a></li>
          <li><a href="#" className="hover:text-blue-200 transition-colors">FAQ</a></li>
          <li><a href="#" className="hover:text-blue-200 transition-colors">Contactez-nous</a></li>
          <li><a href="#" className="hover:text-blue-200 transition-colors">Documents</a></li>
          <li><a href="#" className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors">S'inscrire</a></li>
          <li><a href="#" className="border border-white px-4 py-2 rounded-lg hover:bg-white hover:text-blue-600 transition-colors">Connexion</a></li>
        </ul>
      </nav>

      {/* Section Hero */}
      <section className="bg-gradient-to-r from-blue-500 to-purple-800 text-white px-25 py-16 mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Contenu texte */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Achetez, Vendez & Acceptez<br />
                Cryptomonnaie en Toute Simplicité
              </h1>

              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Une plateforme rapide, sécurisée et conviviale pour trader Bitcoin, Ethereum et autres actifs numériques. Rejoignez des millions d'utilisateurs qui adoptent l'avenir de la finance.
              </p>

              {/* Boutons d'appel à l'action */}
              <div className="flex gap-6 mt-10">
                <button className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue transition-colors text-lg">
                  Commencer
                </button>
                <button className="border-2 border-black text-white px-8 py-3 rounded-lg font-semibold hover: hover:text-gray-900 transition-colors text-lg">
                  Comment ça Marche
                </button>
              </div>
            </div>

            {/* Image bannière */}
            <div className="flex justify-center">
              <img
                src={banner}
                alt="Plateforme de cryptomonnaie"

              />
            </div>
          </div>

          {/* Logos partenaires */}
          <div className="mt-16">

            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              {[logo1, logo2, logo3, logo4, logo5, logo6].map((logo, index) => (
                <img
                  key={index}
                  src={logo}
                  alt={`Partenaire ${index + 1}`}
                  className="h-12 md:h-16 opacity-80 hover:opacity-100 transition-opacity"
                />
              ))}
            </div>
          </div>
        </div>

<section> .</section>

        <div classname="bg-#8B5CF6 h-12 w-12 rounded-full flex items-center justify-center mb-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Contenu texte */}
              <div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-right">
                  COMMENT CA MARCHE </h1>
                 <p> Demarrez avec cryptomonnaie</p>
                  
                
              </div>
              <div className="flex justify-center grid md:grid-cols-2 gap-12 items-center">
            </div>
          </div>
        </div>
        </div>


    <div className="flex justify-center items-center gap-6 p-8">
      <div className="w-100 h-90 bg-purple-600 text-white flex items-center justify-center rounded-lg shadow-lg">
     <div classname= "font-bold mb-6 ">
                  Creer un compte </div>
                  <p> Inscrivez-vous avec votre adresse e-mail, définissez un mot de passe sécurisé et vérifiez votre identité pour accéder pleinement à la plateforme. La mise en route ne prend que quelques minutes.</p>
      </div>
      <div className="w-100 h-90 bg-indigo-600 text-white flex items-center justify-center rounded-lg shadow-lg">  <img
                src={bg}
                alt="Plateforme de cryptomonnaie"

              />
       <h5 className="text-5xl md:text-6xl font-bold mb-6 ">
          Ajouter des fonds       </h5>

Déposez de l'argent en utilisant votre mode de paiement préféré (virement bancaire, carte de débit ou portefeuille cryptographique) et préparez-vous à explorer le monde des actifs numériques.
      </div>
      <div className="w-100 h-90 bg-blue-600 text-white flex items-center justify-center rounded-lg shadow-lg">
        
         <h5 className="text-5xl md:text-6xl font-bold mb-6 ">
         Acheter, vendre et échanger        </h5>

Achetez ou vendez facilement des crypto-monnaies comme Bitcoin et Ethereum, ou convertissez-les entre elles, le tout avec des taux en temps réel et des frais de transaction faibles.
      </div>
    </div>
 

      </section>




    </>
  );
};

export default Header;