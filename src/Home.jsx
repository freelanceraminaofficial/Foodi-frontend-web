import React from "react";
import Recipes from "./pages/Recipes";
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import Categories from "./components/Categories";
import Testimonial from "./components/Testimonial";
import Services from "./components/Services";
import Footer from "./components/Footer";

const Home = () => {
  return (
    <div className="bg-[#FCFCFC]">
      {/* Apply responsive padding and width */}
      <div className=" px-4 md:px-0 max-w-[1400px] mx-auto">
        <NavBar />
        <Header />
        <Categories />
        <Recipes />
        <Testimonial />
        <Services />
        <Footer />
      </div>
    </div>
  );
};

export default Home;
