import React from "react";
import platinumIcon from "../../../assets/images/icones/platinum-icon.png";
import silverIcon from "../../../assets/images/icones/silver-icon.png";
import bulletPoint from "../../../assets/images/icones/puce2.png";

export const Platinum: React.FC = () => {
  return (
    <div className="bg-white p-5 rounded-l-lg h-full flex flex-col">
      <div className="mb-6 flex justify-between items-end">
        <img src={platinumIcon} alt="Platinum Icon" className="w-14 h-14" />
        <div>
          <span className="bg-secondary text-white py-1 px-2 rounded uppercase">
            Populaire
          </span>
        </div>
      </div>
      <ul className="mb-3">
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-6 h-6 mt-1"
          />
          <span>
            <strong className="text-primary">Publique cible:</strong> Traders de
            tous niveaux cherchant une formation complète et un accompagnement
            continu.
          </span>
        </li>
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-6 h-6 mt-1"
          />
          <span>
            <strong className="text-primary">Objectif:</strong> Offrir une
            expérience de formation exhaustive et un support continu pour
            exceller dans le trading.
          </span>
        </li>
      </ul>
      <p className="text-center text-6xl font-bold text-secondary mt-3 mb-5">
        {" "}
        <span className="text-xl align-top">$</span>500
      </p>
      <h3
        className="text-4xl font-bold text-center mb-3 bg-red-200 p-2 rounded-lg text-primary"
        style={{ backgroundColor: "rgba(255, 0, 0, 0.05)" }}
      >
        OMNEE PLATINUM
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
            <strong className="text-primary">
              Stratégies de Trading Avancées:
            </strong>{" "}
            Stratégies court et long terme, trading algorithmique.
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
              Gestion de Portefeuille et Risques:
            </strong>{" "}
            Théories et pratiques avancées.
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
              Psychologie et Discipline du Trader:
            </strong>{" "}
            Concepts psychologiques avancés.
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
              Mentorat et Coaching Personnalisé:
            </strong>{" "}
            Plan de développement personnalisé, suivi régulier.
          </span>
        </li>
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-4 h-4 mt-1"
          />
          <span>
            <strong className="text-primary">Accès au VIP à vie:</strong> Pour
            profiter des trades sur lesquels nous comptons potentiellement nous
            positionner si nous avons nos confirmations.
          </span>
        </li>
      </ul>
      <a href="/contactus" className="btn btn-primary rounded-full w-full">
        Ça m’intéresse
      </a>
    </div>
  );
};

export default Platinum;
