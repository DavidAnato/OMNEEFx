import React from "react";
import backgroundImage from "../../assets/images/prefooter-bg.png";

const Prefooter: React.FC = () => {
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
        <div className="relative z-10 text-center text-white xl:px-80 lg:px-40">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Transformez Vos Ambitions en Succès Trading
          </h1>
          <p className="text-lg md:text-xl mb-8 px-8">
            Pour toute question ou assistance, n'hésitez pas à nous contacter dès aujourd'hui.
          </p>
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

export default Prefooter;
