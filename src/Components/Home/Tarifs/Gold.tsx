import React from "react";
import goldIcon from "../../../assets/images/icones/gold-icon.png";
import bulletPoint from "../../../assets/images/icones/puce2.png";

export const Gold: React.FC = () => {
  return (
    <div className="bg-white p-5 rounded-l-lg h-full flex flex-col">
      <div className="mb-6 flex justify-between items-end">
        <img src={goldIcon} alt="Gold Icon" className="w-14 h-14" />
      </div>
      <ul className="mb-3">
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-6 h-6 mt-1"
          />
          <span>
            <strong className="text-primary">Publique cible:</strong> Traders
            intermédiaires cherchant à approfondir leurs connaissances.
          </span>
        </li>
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-6 h-6 mt-1"
          />
          <span>
            <strong className="text-primary">Objectif:</strong> Améliorer les
            compétences de trading et préparer les participants à une
            certification.
          </span>
        </li>
      </ul>
      <p className="text-center text-6xl font-bold text-secondary mt-3 mb-5">
        {" "}
        <span className="text-xl align-top">$</span>250
      </p>
      <h3
        className="text-4xl font-bold text-center mb-3 bg-red-200 p-2 rounded-lg text-primary"
        style={{ backgroundColor: "rgba(255, 0, 0, 0.05)" }}
      >
        OMNEE GOLD
      </h3>
      <ul
        className="mb-3 p-3 rounded-lg flex-grow"
        style={{ backgroundColor: "rgba(255, 255, 255, 0.02)" }}
      >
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
              Psychologie Avancée du Trader:
            </strong>{" "}
            Gestion des biais cognitifs, techniques avancées de maîtrise de soi.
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
            Analyse détaillée des rapports économiques et financiers, étude des
            politiques monétaires.
          </span>
        </li>
        <li className="mb-1 flex items-start">
          <img
            src={bulletPoint}
            alt="Bullet point"
            className="mr-2 w-4 h-4 mt-1"
          />
          <span>
            <strong className="text-primary">Risk Management Avancé:</strong>{" "}
            Calcul avancé du ratio risque/rendement, gestion du risque de
            marché.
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
              Simulations et Études de Cas:
            </strong>{" "}
            Études de cas réels, simulations de scénarios complexes.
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
              Utilisation d’Outils Avancés:
            </strong>{" "}
            Logiciels de trading avancés, plateformes multi-actifs.
          </span>
        </li>
      </ul>

      <a href="/contactus" className="btn btn-primary rounded-full w-full">
        Ça m’intéresse
      </a>
    </div>
  );
};

export default Gold;
