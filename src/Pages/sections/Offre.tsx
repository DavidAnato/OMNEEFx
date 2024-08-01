import React from "react";

export const Offre: React.FC = () => {
  return (
    <div className="bg-red-700 text-white relative p-5 lg:px-48">
      <h1 className="text-5xl text-center">Ce que Nous Offrons</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 ">
        <div></div>
        <div>
          <p>
            Formation pour Débutants : Un programme conçu pour vous initier aux
            bases du trading avec des cours clairs, accessibles et pratiques.
          </p>
          <p>
            - Formation Avancée : Approfondissez vos connaissances et développez
            des compétences de trading avancées avec notre formation
            spécialisée, suivie d'une certification reconnue.
          </p>
          <p>
            Accès VIP : Pour les traders expérimentés cherchant à rejoindre une
            communauté exclusive, avec des setups de haute probabilité et un
            accès à des opportunités uniques.
          </p>
          <p>
            Coaching Personnalisé : Recevez un accompagnement sur mesure avec un
            suivi régulier et une évaluation continue de votre performance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Offre;
