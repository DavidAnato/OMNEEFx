import React from "react";
import Navbar from "../Components/navbar";
import Footer from "../Components/footer";
import Join from "./sections/Join";
import Symbol from "../assets/images/Symbol.svg";
import Symbol2 from "../assets/images/Symbol 2.svg";
import heroImg from "../assets/images/hero.png";
import aboutImg from "../assets/images/about.png";
import choisirImg from "../assets/images/black-woman-thumbs-up.png";
import offreImg from "../assets/images/offre.png";
import containerImg from "../assets/images/container.png";
export const About: React.FC = () => {
  return (
    <div className="bg-white">
      <Navbar />
      <div className="lg:px-12 grid grid-cols-1">
        <div className="lg:px-40 lg:py-28 bg-[#363795] w-full rounded-lg relative">
          <div className="space-y-5">
            <nav
              className="flex justify-between text-white"
              aria-label="Breadcrumb"
            >
              <ol className="inline-flex items-center mb-3 sm:mb-0">
                <li>
                  <div className="flex items-center">Accueil</div>
                </li>
                <span className="mx-2 text-gray-400">/</span>
                <li aria-current="page">
                  <div className="flex items-center">A propos</div>
                </li>
              </ol>
            </nav>
            <h1 className="text-5xl font-bold text-white">A propos</h1>
            <p className="lg:w-1/2 text-white">
              Transformez votre passion pour le trading en succès durable et
              significatif.
            </p>
            <button className="bg-white text-[#363795] px-5 py-2 rounded-full">
              Nous contacter
            </button>
          </div>
          <div className="absolute bottom-0 right-0 w-1/3 none lg:block">
            <img
              src={heroImg}
              alt="Woman holding a mug"
              className="object-contain w-full h-full"
            />
          </div>
        </div>
        <div className="lg:px-40 lg:py-28 w-full grid grid-cols-1 lg:grid-cols-2 space-x-16">
          <div className="space-y-5">
            <div className="mb-6">
              <div className="text-gray-900 font-bold text-4xl mb-4 flex items-center">
                Notre Vision
              </div>
              <p className="text-gray-700 text-lg leading-relaxed text-justify">
                Fondée par <span className="font-bold">Dr Lawal ASSANI</span>,
                OMNEE Fx est née d'une passion profonde pour le trading et d'un
                désir de partager cette passion avec le monde. Depuis 2023, date
                à laquelle ce dernier a commencé à naviguer les marchés
                boursiers après l'obtention de son diplôme, notre académie s'est
                engagée à fournir une formation de haute qualité. Avec une
                approche axée sur la pratique et l'apprentissage continu, nous
                avons déjà aidé de nombreux traders à atteindre leurs objectifs
                et à dépasser leurs attentes.
              </p>
            </div>
            <div className="mb-6">
              <div className="text-gray-900 font-bold text-4xl mb-4 flex items-center">
                Notre Histoire
              </div>
              <p className="text-gray-700 text-lg leading-relaxed text-justify">
                Chez OMNEE Fx, notre mission est de transformer des novices en
                traders compétents et confiants. Nous croyons fermement que le
                succès en trading ne repose pas uniquement sur les stratégies et
                les outils, mais aussi sur une solide compréhension
                psychologique et une formation continue. Nous nous engageons à
                offrir une éducation complète, pertinente et adaptée à chaque
                étape de votre parcours de trader.
              </p>
            </div>
          </div>
          <div>
            <img
              src={aboutImg}
              alt="Woman holding a mug"
              className="object-contain w-full h-full"
            />
          </div>
        </div>
        <div
          className="lg:px-40 py-28 w-full grid grid-cols-1 lg:grid-cols-2 bg-no-repeat bg-cover space-x-16 relative lg:mb-40"
          style={{ backgroundImage: `url('${containerImg}')` }}
        >
          <div className="space-y-8">
            <h1 className="text-5xl font-bold text-white">
              Ce que nous offrons
            </h1>
            <div className="space-y-3 text-white">
              <div className="flex items-center">
                <img
                  src={Symbol}
                  alt="OMNEE Fx Logo"
                  className="w-5 h-5 rounded-full mr-4"
                />
                <p>
                  <span className="font-bold">Formation pour Débutants :</span>{" "}
                  Un programme conçu pour vous initier aux bases du trading avec
                  des cours clairs, accessibles et pratiques.
                </p>
              </div>
              <div className="flex items-center">
                <img
                  src={Symbol}
                  alt="OMNEE Fx Logo"
                  className="w-5 h-5 rounded-full mr-4"
                />
                <p>
                  <span className="font-bold">Formation Avancée :</span>
                  Approfondissez vos connaissances et développez des compétences
                  de trading avancées avec notre formation spécialisée, suivie
                  d'une certification reconnue.
                </p>
              </div>
              <div className="flex items-center">
                <img
                  src={Symbol}
                  alt="OMNEE Fx Logo"
                  className="w-5 h-5 rounded-full mr-4"
                />
                <p>
                  <span className="font-bold">Accès VIP :</span>
                  Pour les traders expérimentés cherchant à rejoindre une
                  communauté exclusive, avec des setups de haute probabilité et
                  un accès à des opportunités uniques.
                </p>
              </div>
              <div className="flex items-center">
                <img
                  src={Symbol}
                  alt="OMNEE Fx Logo"
                  className="w-5 h-5 rounded-full mr-4"
                />
                <p>
                  <span className="font-bold">Coaching Personnalisé :</span>
                  Recevez un accompagnement sur mesure avec un suivi régulier et
                  une évaluation continue de votre performance.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:absolute lg:-bottom-40 lg:right-20">
            <img
              src={offreImg}
              alt="Woman holding a mug"
              className="object-contain w-full"
            />
          </div>
        </div>
        <div className="lg:px-40 lg:py-28 w-full grid grid-cols-1 lg:grid-cols-2 space-x-16">
          <div>
            <img
              src={choisirImg}
              alt="Woman holding a mug"
              className="object-contain w-full h-full rounded"
              style={{ boxShadow: "-30px -30px 0px 0px #363795" }}
            />
          </div>
          <div>
            <div className="space-y-8">
              <div className="text-gray-900 font-bold text-4xl mb-4 flex items-center">
                Pourquoi Choisir OMNEE Fx ?
              </div>
              <div className="space-y-5">
                <div className="flex items-center">
                  <img
                    src={Symbol2}
                    alt="OMNEE Fx Logo"
                    className="w-5 h-5 rounded-full mr-4"
                  />
                  <p>
                    <span className="font-bold">Expertise :</span>
                    Nos formateurs sont des professionnels expérimentés qui
                    apportent une expertise approfondie du marché et des
                    techniques de trading.
                  </p>
                </div>

                <div className="flex items-center">
                  <img
                    src={Symbol2}
                    alt="OMNEE Fx Logo"
                    className="w-5 h-5 rounded-full mr-4"
                  />
                  <p>
                    <span className="font-bold">Communauté :</span>
                    Rejoignez une communauté dynamique de traders, échangez des
                    idées et bénéficiez du soutien d'un réseau engagé.
                  </p>
                </div>
                <div className="flex items-center">
                  <img
                    src={Symbol2}
                    alt="OMNEE Fx Logo"
                    className="w-5 h-5 rounded-full mr-4"
                  />
                  <p>
                    <span className="font-bold">Innovation :</span>
                    Nous utilisons les dernières technologies et méthodes
                    pédagogiques pour garantir une expérience d'apprentissage
                    optimale.
                  </p>
                </div>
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
      </div>
      <Join />
      <Footer />
    </div>
  );
};
