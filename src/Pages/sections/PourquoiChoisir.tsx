import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export const PourquoiChoisir: React.FC = () => {
  return (
    <div className="lg:px-48">
      <h1 className="text-5xl text-center">Pourquoi choisir OMNEEFx ?</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3">
        <div
          data-aos="fade-up"
          data-aos-offset="200"
          data-aos-delay="50"
          data-aos-duration="1000"
          data-aos-easing="ease-in-out"
          className="max-w-sm rounded overflow-hidden shadow-lg"
        >
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2">Expertise</div>
            <p className="text-gray-700 text-base">
              Nos formateurs sont des professionnels expérimentés qui apportent
              une expertise approfondie du marché et des techniques de trading.
            </p>
          </div>
        </div>
        <div
          data-aos="fade-up"
          data-aos-offset="400"
          data-aos-delay="50"
          data-aos-duration="1000"
          data-aos-easing="ease-in-out"
          className="max-w-sm rounded overflow-hidden shadow-lg"
        >
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2">Communauté</div>
            <p className="text-gray-700 text-base">
              Rejoignez une communauté dynamique de traders, échangez des idées
              et bénéficiez du soutien d'un réseau engagé.
            </p>
          </div>
        </div>
        <div
          data-aos="fade-up"
          data-aos-offset="600"
          data-aos-delay="50"
          data-aos-duration="1000"
          data-aos-easing="ease-in-out"
          className="max-w-sm rounded overflow-hidden shadow-lg"
        >
          <div className="px-6 py-4">
            <div className="font-bold text-xl mb-2">Innovation</div>
            <p className="text-gray-700 text-base">
              Nous utilisons les dernières technologies et méthodes pédagogiques
              pour garantir une expérience d'apprentissage optimale.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
AOS.init();
export default PourquoiChoisir;
