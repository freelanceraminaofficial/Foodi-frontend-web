import React from "react";
import { FaPlay } from "react-icons/fa6";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import SectionTitle from "../shared/sectionTitle";

const Header = () => {
  return (
    <div className="flex flex-col-reverse lg:flex-row items-center justify-between py-8 lg:py-0">
      <div className="mt-8 lg:mt-0">
        <SectionTitle
          heading="Dive into Delights Of Delectable"
          highlight="Food"
          description="Where Each Plate Weaves a Story of Culinary Mastery and Passionate Craftsmanship"
          headingWidth="w-full md:w-[80%] lg:w-[70%]"
          descriptionWidth="w-full md:w-[85%] lg:w-[65%]"
          align="items-center lg:items-start text-center lg:text-left"
        />

        {/* Responsive Button Group */}
        <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 sm:gap-6 mt-6">
          <button className="text-white bg-green-400 font-semibold px-6 py-3 text-md sm:text-lg lg:text-xl shadow-xl shadow-green-200 rounded-full w-full sm:w-auto text-center">
            Order Now
          </button>

          <div className="flex items-center gap-4 w-full sm:w-auto justify-center">
            <button className="font-semibold text-gray-600 text-md sm:text-lg lg:text-xl">
              Watch Video
            </button>
            <button className="rounded-full p-3 sm:p-4 shadow-xl shadow-gray-300 bg-white">
              <FaPlay className="text-lg sm:text-xl lg:text-2xl text-green-500" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-6">
        {/* Main image section */}
        <div className="relative w-full">
          {/* Green Circle Background */}
          <div className="w-[288px] h-[300px] lg:w-[618px] lg:h-[600px] bg-green-400 rounded-full absolute z-0 top-6 lg:top-auto lg:-bottom-3 right-0.5 lg:-right-7 shadow-2xl" />

          {/* Main Woman Image (Replace with your own image) */}
          <img
            src="src/assets/Intersect.png" // 👉 Replace with your real image path
            alt="woman"
            className="relative z-10 w-80 h-80 lg:w-[600px] lg:h-[775px] mx-auto lg:mx-0 -top-2 lg:top-3 object-cover right-1 lg:right-4"
          />

          {/* Hot spicy Food badge */}
          <div className="absolute font-medium top-20 lg:top-70 -left-8 lg:-left-14 bg-white text-red-500 text-lg px-4 py-2 rounded-full rounded-br-[10%] shadow-xl z-20">
            {/* Hot spicy Food 🌶️ */}
            <img
              src="src/assets/Hot spicy Food 🌶.png"
              alt="Hot Spicy Food"
              className="w-24 sm:w-40 lg:w-44 "
            />
          </div>
        </div>

        {/* Food Cards */}
        <div className="flex flex-col md:flex-row gap-6 mt-6 lg:mt-0 lg:gap-10 relative bottom-10">
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-2xl p-2 flex items-center gap-6 z-10">
            {/* Image Section */}
            <div className="w-18 h-18 ml-1">
              <img
                src="src/assets/spicy-noodles.png" // 👉 Replace with actual image or import it
                alt="Vegetarian Salad"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Text Content Section */}
            <div className="text-left space-y-1">
              <h3 className="text-lg font-semibold text-gray-800 w-40">
                Spicy Noodles
              </h3>

              <div className="flex text-yellow-300">
                <FaStar />
                <FaStar />
                <FaStarHalfAlt />
                <FaRegStar />
                <FaRegStar />
              </div>

              <p className="text-sm text-gray-600">
                <span className="text-red-500 font-semibold">$</span>
                <span className="text-lg font-bold text-gray-900">23.00</span>
              </p>
            </div>
          </div>
          {/* Card 2 */}

          <div className="bg-white rounded-xl shadow-2xl p-2 flex items-center gap-6 z-10">
            {/* Image Section */}
            <div className="w-18 h-18 ml-1">
              <img
                src="src/assets/vegetarian-salad.png" // 👉 Replace with actual image or import it
                alt="Vegetarian Salad"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Text Content Section */}
            <div className="text-left space-y-1">
              <h3 className="text-lg font-semibold text-gray-800 w-40">
                Vegetarian Salad
              </h3>

              <div className="flex text-yellow-300">
                <FaStar />
                <FaStar />
                <FaStarHalfAlt />
                <FaRegStar />
                <FaRegStar />
              </div>

              <p className="text-sm text-gray-600">
                <span className="text-red-500 font-semibold">$</span>
                <span className="text-lg font-bold text-gray-900">23.00</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
