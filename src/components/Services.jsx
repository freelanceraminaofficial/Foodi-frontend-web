import React from "react";
import SectionTitle from "../shared/sectionTitle";

const Services = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between py-8 md:py-24 items-center gap-8 md:gap-0">
      <div className="flex flex-col items-center md:items-start text-center md:text-left">
        <SectionTitle
          subHeading="Our STORY & SERVICES"
          heading="Our Culinary Journey And Services"
          description="Rooted in passion, we curate unforgettable dining experiences and offer exceptional services, blending culinary artistry with warm hospitality."
          headingWidth="w-[85%] md:w-[58%]"
          descriptionWidth="w-[102%] md:w-[52%]"
          align="items-center md:items-start text-center md:text-left"
        />

        <button className="text-white bg-green-400 font-semibold px-8 py-3 text-lg rounded-full mt-4">
          Explore
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        <div>
          <div className="w-[227px] h-[250px] py-10 rounded-xl shadow-lg bg-white text-center space-y-1 mb-10">
            <img src="src/assets/fi-rr-salad.png" alt="" className="mx-auto" />
            <h1 className="text-xl text-green-400 font-bold">Catering</h1>
            <p className="text-md text-green-500 w-[65%] font-medium mx-auto mt-2">
              Delight your guests with our flavors and presentation
            </p>
          </div>
          <div className="w-[227px] h-[250px] py-10 rounded-xl shadow-lg bg-white text-center space-y-1">
            <img
              src="src/assets/fi-rr-shopping-cart-check.png"
              alt=""
              className="mx-auto"
            />
            <h1 className="text-xl text-green-400 font-bold">
              Online Ordering
            </h1>
            <p className="text-md text-green-500 w-[75%] font-medium mx-auto mt-2">
              Explore menu & order with ease using our Online Ordering
            </p>
          </div>
        </div>
        <div>
          <div className="w-[227px] h-[250px] py-10 rounded-2xl shadow-lg bg-white text-center space-y-1 mb-10">
            <img
              src="src/assets/fi-rr-time-fast.png"
              alt=""
              className="mx-auto"
            />
            <h1 className="text-xl text-green-400 font-bold">Fast delivery</h1>
            <p className="text-md text-green-500 w-[75%] font-medium mx-auto mt-2">
              We deliver your order promptly to your door
            </p>
          </div>
          <div className="w-[227px] h-[250px] py-10 rounded-2xl shadow-lg bg-white text-center space-y-1">
            <img src="src/assets/fi-rr-gift.png" alt="" className="mx-auto" />
            <h1 className="text-xl text-green-400 font-bold">Gift Cards</h1>
            <p className="text-md text-green-500 w-[80%] font-medium mx-auto mt-2">
              Give the gift of exceptional dining with Foodi Gift Cards
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
