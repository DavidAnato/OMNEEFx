import React from "react";
import silverIcon from "../../../assets/images/icones/silver-icon.png";
import bulletPoint from "../../../assets/images/icones/puce2.png";

export const Silver: React.FC = () => {
  return (
    <div className="bg-white p-5 rounded-r-lg h-full flex flex-col">
      <div className="mb-6 flex justify-between items-end">
        <img src={silverIcon} alt="Silver Icon" className="w-14 h-14" />
      </div>
      <ul className="mb-3">
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 pr-1 w-6 h-6 mt-1"
          />
          <span>
            <strong className="text-primary">Publique cible:</strong> Débutants
            en trading.
          </span>
        </li>
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-6 h-6 mt-1"
          />
          <span>
            <strong className="text-primary">Objectif:</strong> Fournir une base
            solide pour commencer à trader de manière autonome.
          </span>
        </li>
      </ul>
      <p className="text-center text-6xl font-bold text-secondary mt-3 mb-5">
        {" "}
        <span className="text-xl align-top">$</span>150
      </p>
      <h3
        className="text-4xl font-bold text-center mb-3 bg-red-200 p-2 rounded-lg text-primary"
        style={{ backgroundColor: "rgba(255, 0, 0, 0.05)" }}
      >
        OMNEE SILVER
      </h3>
      <ul className="mb-3 bg-gray-50 p-3 rounded-lg flex-grow">
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-4 h-4 mt-1"
          />
          <span>
            <strong className="text-primary">Introduction Exclusive:</strong>{" "}
            Présentation personnalisée, objectifs spécifiques.
          </span>
        </li>
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-4 h-4 mt-1"
          />
          <span>
            <strong className="text-primary">
              Analyse Technique Complète:
            </strong>{" "}
            De la base à l'avancée, logiciels d'analyse premium.
          </span>
        </li>
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-4 h-4 mt-1"
          />
          <span>
            <strong className="text-primary">
              Analyse Fondamentale Approfondie:
            </strong>{" "}
            Rapports financiers et économiques, indicateurs macroéconomiques.
          </span>
        </li>
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-4 h-4 mt-1"
          />
          <span>
            <strong className="text-primary">Gestion des Risques:</strong>{" "}
            Introduction à la gestion des risques et utilisation des ordres
            stop-loss et take-profit.
          </span>
        </li>
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-4 h-4 mt-1"
          />
          <span>
            <strong className="text-primary">Psychologie du Trading:</strong>{" "}
            Techniques pour gérer le stress et maintenir la discipline.
          </span>
        </li>
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-4 h-4 mt-1"
          />
          <span>
            <strong className="text-primary">Plateformes de Trading:</strong>{" "}
            Utilisation des plateformes de trading et exécution des ordres de
            base.
          </span>
        </li>
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-4 h-4 mt-1"
          />
          <span>
            <strong className="text-primary">
              Développement d’un Plan de Trading:
            </strong>{" "}
            Élaboration d'un plan de trading de base et suivi d’un journal de
            trading.
          </span>
        </li>
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-4 h-4 mt-1"
          />
          <span>
            <strong className="text-primary">Exercices Pratiques:</strong>{" "}
            Simulations de trading et études de cas simples.
          </span>
        </li>
        <div className="text-center mt-3">
          <button className="btn btn-sm btn-outline btn-primary rounded-lg px-12">
            Lire plus
          </button>
        </div>
      </ul>
      <a href="/contactus" className="btn btn-primary rounded-full w-full">
        Ça m’intéresse
      </a>
    </div>
  );
};

export default Silver;
