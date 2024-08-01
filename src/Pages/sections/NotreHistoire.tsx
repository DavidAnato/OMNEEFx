import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { basename } from "../../constant";
export const NotreHistoire: React.FC = () => {
  return (
    <div className="">
      <div
        data-aos="fade-right"
        data-aos-offset="200"
        data-aos-delay="50"
        data-aos-duration="1000"
        data-aos-easing="ease-in-out"
        data-aos-mirror="true"
        data-aos-once="false"
        data-aos-anchor-placement="top-center"
        className="max-w-sm w-full lg:max-w-full lg:flex"
      >
        <div
          className="h-48 lg:h-auto lg:w-1/2 flex-none bg-cover rounded-t lg:rounded-t-none lg:rounded-l text-center overflow-hidden"
          style={{ backgroundImage: `url(/${basename}/presentation.png)` }}
          title="Woman holding a mug"
        ></div>
        <div className="bg-white rounded-b lg:rounded-b-none lg:rounded-r p-4 flex flex-col justify-between leading-normal">
          <div className="mb-8">
            <div className="text-gray-900 font-bold text-5xl font-bold mb-4">
              Notre Vision
            </div>
            <p className="text-gray-700 text-base">
              Fondée par <span className="font-bold">Dr Lawal ASSANI</span> ,
              OMNEE Fx est née d'une passion profonde pour le trading et d'un
              désir de partager cette passion avec le monde. Depuis le 2023,
              date à laquelle ce dernier a commencé à naviguer les marchés
              boursiers après l'obtention de son diplôme, notre académie s'est
              engagée à fournir une formation de haute qualité. Avec une
              approche axée sur la pratique et l'apprentissage continu, nous
              avons déjà aidé de nombreux traders à atteindre leurs objectifs et
              à dépasser leurs attentes.
            </p>
          </div>
          <div className="mb-8">
            <div className="text-gray-900 font-bold text-5xl font-bold mb-4">
              Notre Histoire
            </div>
            <p className="text-gray-700 text-base">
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
