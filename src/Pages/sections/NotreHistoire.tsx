import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { basename } from "../../constant";
export const NotreHistoire: React.FC = () => {
  return (
    <div className="p-6 bg-gray-100 flex justify-center items-center min-h-screen">
      <div
        data-aos="fade-right"
        data-aos-offset="200"
        data-aos-delay="50"
        data-aos-duration="1000"
        data-aos-easing="ease-in-out"
        data-aos-mirror="true"
        data-aos-once="false"
        data-aos-anchor-placement="top-center"
        className="max-w-4xl w-full lg:flex bg-white shadow-lg rounded-lg overflow-hidden"
      >
        <div
          className="w-full lg:w-1/2 flex-none"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={`/${basename}/presentation.png`}
            alt="Woman holding a mug"
            className="object-contain w-full h-full"
          />
        </div>
        <div className="p-8 flex-1 flex flex-col justify-between">
          <div className="mb-6">
            <div className="text-gray-900 font-bold text-5xl mb-4 flex items-center">
              <i className="fas fa-eye mr-2 text-4xl text-blue-500"></i>Notre
              Vision
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              Fondée par <span className="font-bold">Dr Lawal ASSANI</span>,
              OMNEE Fx est née d'une passion profonde pour le trading et d'un
              désir de partager cette passion avec le monde. Depuis 2023, date à
              laquelle ce dernier a commencé à naviguer les marchés boursiers
              après l'obtention de son diplôme, notre académie s'est engagée à
              fournir une formation de haute qualité. Avec une approche axée sur
              la pratique et l'apprentissage continu, nous avons déjà aidé de
              nombreux traders à atteindre leurs objectifs et à dépasser leurs
              attentes.
            </p>
          </div>
          <div className="mb-6">
            <div className="text-gray-900 font-bold text-5xl mb-4 flex items-center">
              <i className="fas fa-history mr-2 text-4xl text-green-500"></i>
              Notre Histoire
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              Chez OMNEE Fx, notre mission est de transformer des novices en
              traders compétents et confiants. Nous croyons fermement que le
              succès en trading ne repose pas uniquement sur les stratégies et
              les outils, mais aussi sur une solide compréhension psychologique
              et une formation continue. Nous nous engageons à offrir une
              éducation complète, pertinente et adaptée à chaque étape de votre
              parcours de trader.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
AOS.init();
export default NotreHistoire;
