// src/components/Footer.tsx
import React from "react";

const Footer: React.FC = () => {
  return (
    <footer>
      <div className="bg-primary text-white p-10 lg:px-64 pt-64">
        <div className="container mx-100 flex flex-col md:flex-row justify-between">
          <div className="w-full md:w-1/3 mb-8 md:mb-0 mr-10">
            <h2 className="text-2xl font-bold">OMNEEFx</h2>
            <p className="mt-2">
              OMNEEFx offre des formations de trading pour tous les niveaux.
              Rejoignez-nous pour maîtriser la bourse.
            </p>
            <div className="flex space-x-4 mt-4">
              <a
                href="https://www.facebook.com/share/RakE6HGxvQkDFa22/?mibextid=LQQJ4d"
                className="bg-yellow-400 rounded-full p-2 w-8 h-8 flex items-center justify-center transform transition-transform duration-300 hover:scale-105"
              >
                <i className="fab fa-facebook-f fa-lg text-black"></i>
              </a>
              <a
                href="https://www.instagram.com/omneefx?igsh=MWVtcGsybHgybzNtZQ%3D%3D&utm_source=qr"
                className="bg-yellow-400 rounded-full p-2 w-8 h-8 flex items-center justify-center transform transition-transform duration-300 hover:scale-105"
              >
                <i className="fab fa-instagram fa-lg text-black"></i>
              </a>
              <a
                href="https://www.tiktok.com/@omneefx?_r=1&_d=dkggb0c0525k5m&sec_uid=MS4wLjABAAAAIysl7JDwBdKRCr2YAJj2Mf-m4_zfKPdEK8QFnk_cki6MNTV3W-wHbEva0D3eDoQc&share_author_id=7377238878422107179&sharer_language=fr&source=h5_m&u_code=eeee34d3dal5ah&ug_btm=b8727,b0&social_share_type=4&utm_source=copy&sec_user_id=MS4wLjABAAAAIysl7JDwBdKRCr2YAJj2Mf-m4_zfKPdEK8QFnk_cki6MNTV3W-wHbEva0D3eDoQc&tt_from=copy&utm_medium=ios&utm_campaign=client_share&enable_checksum=1&user_id=7377238878422107179&share_link_id=34CD8C3A-1078-4E67-BEF2-5FCC4FE74F0E&share_app_id=1233"
                className="bg-yellow-400 rounded-full p-2 w-8 h-8 flex items-center justify-center transform transition-transform duration-300 hover:scale-105"
              >
                <i className="fab fa-tiktok fa-lg text-black"></i>
              </a>
              <a
                href="https://t.me/blaazofficiel"
                className="bg-black rounded-full p-2 w-8 h-8 flex items-center justify-center transform transition-transform duration-300 hover:scale-105"
              >
                <i className="fab fa-telegram fa-2xl text-yellow-400"></i>
              </a>
            </div>
          </div>
          <div className="w-full md:w-1/4 mb-8 md:mb-0">
            <h3 className="font-bold mb-2">Explorer</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-white">
                  <i className="fas fa-caret-right text-yellow-400"></i> Page
                  d'accueil
                </a>
              </li>
              <li>
                <a href="#tarifs" className="text-white">
                  <i className="fas fa-caret-right text-yellow-400"></i> Nos
                  Tarifs
                </a>
              </li>
            </ul>
          </div>
          {/* <div className="w-full md:w-1/4 mb-8 md:mb-0">
            <h3 className="font-bold mb-2">Entrer en contact</h3>
            <p>omneefx@gmail.com</p>
            <p>+1 (650) 555-0111</p>
          </div> */}
          <div className="w-full md:w-1/4 mb-8 md:mb-0">
            <h3 className="font-bold mb-2">Localisation</h3>
            <p>OMNEE Fx</p>
            <p>444 Alaska Avenue, Suite #BWS445</p>
            <p>Torrance, CA 90503</p>
            <p>USA</p>
          </div>
        </div>
      </div>
      <div className="text-center bg-[#991B1E] py-4 text-white">
        <p>Copyright 2024 © OMNEEFx</p>
      </div>
    </footer>
  );
};

export default Footer;
