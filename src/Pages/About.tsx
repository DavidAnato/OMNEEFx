import React from "react";
import Navbar from "../Components/navbar";
import Footer from "../Components/footer";
import NotreHistoire from "./sections/NotreHistoire";
import Offre from "./sections/Offre";
import PourquoiChoisir from "./sections/PourquoiChoisir";
import Join from "./sections/Join";
export const About: React.FC = () => {
  return (
    <>
      <Navbar />
      <NotreHistoire />
      <Offre />
      <PourquoiChoisir />
      <Join />
      <Footer />
    </>
  );
};
