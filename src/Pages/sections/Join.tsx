import React from "react";

import backgroundImage from "../../assets/images/prefooter-bg.png";

export const Join: React.FC = () => {
  return (
    <div className="px-10 transform translate-y-[130px]" id="trading-success">
      <div
        className="relative flex items-center justify-center min-h-[500px] bg-cover bg-center rounded-lg"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          boxShadow: "20px 100px 0px 0px #333399",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50 rounded-lg"></div>
        <div className="relative z-10 text-center text-white xl:px-48 lg:px-40 space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Rejoignez-Nous
          </h1>

          <div className="text-lg md:text-xl mb-8 px-4">
            <p className="text-center">
              Que vous soyez un débutant enthousiaste ou un trader chevronné en
              quête de nouvelles opportunités, OMNEE Fx est votre partenaire
              idéal pour atteindre vos objectifs financiers. Explorez nos offres
              de formation et découvrez comment nous pouvons vous aider à
              réaliser votre potentiel.
            </p>
            <p className="text-center mt-3">
              Pour plus d'informations, n'hésitez pas à NOUS CONTACTER. Nous
              serons ravis de vous accueillir dans notre académie et de vous
              accompagner sur le chemin du succès en trading.
            </p>
          </div>
          <a
            href="/contactus"
            className="btn btn-primary btn-lg rounded-full px-16"
          >
            Nous contacter
          </a>
        </div>
      </div>
    </div>
  );
};
export default Join;
