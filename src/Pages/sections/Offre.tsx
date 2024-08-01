import React from "react";

export const Offre: React.FC = () => {
  return (
    <div className="bg-red-700 text-white relative p-5 lg:px-48">
      <h1 className="text-5xl text-center my-5">Ce que Nous Offrons</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 ">
        <div></div>
        <div className="space-y-5">
          <p>
            <h2 className="flex text-2xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                className="bi bi-check-all text-success mr-2 "
                viewBox="0 0 16 16"
              >
                <path d="M8.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L2.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093L8.95 4.992zm-.92 5.14.92.92a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 1 0-1.091-1.028L9.477 9.417l-.485-.486z" />
              </svg>
              Formation pour Débutants :
            </h2>
            Un programme conçu pour vous initier aux bases du trading avec des
            cours clairs, accessibles et pratiques.
          </p>
          <p>
            <h2 className="flex text-2xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                className="bi bi-check-all text-success mr-2 "
                viewBox="0 0 16 16"
              >
                <path d="M8.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L2.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093L8.95 4.992zm-.92 5.14.92.92a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 1 0-1.091-1.028L9.477 9.417l-.485-.486z" />
              </svg>
              Formation Avancée :
            </h2>
            Approfondissez vos connaissances et développez des compétences de
            trading avancées avec notre formation spécialisée, suivie d'une
            certification reconnue.
          </p>
          <p>
            <h2 className="flex text-2xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                className="bi bi-check-all text-success mr-2 "
                viewBox="0 0 16 16"
              >
                <path d="M8.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L2.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093L8.95 4.992zm-.92 5.14.92.92a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 1 0-1.091-1.028L9.477 9.417l-.485-.486z" />
              </svg>
              Accès VIP :
            </h2>
            Pour les traders expérimentés cherchant à rejoindre une communauté
            exclusive, avec des setups de haute probabilité et un accès à des
            opportunités uniques.
          </p>
          <p>
            <h2 className="flex text-2xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                fill="currentColor"
                className="bi bi-check-all text-success mr-2 "
                viewBox="0 0 16 16"
              >
                <path d="M8.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L2.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093L8.95 4.992zm-.92 5.14.92.92a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 1 0-1.091-1.028L9.477 9.417l-.485-.486z" />
              </svg>
              Coaching Personnalisé :
            </h2>
            Recevez un accompagnement sur mesure avec un suivi régulier et une
            évaluation continue de votre performance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Offre;
