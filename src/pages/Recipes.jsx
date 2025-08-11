import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import RecipeCard from "../components/RecipeCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import SectionTitle from "../shared/sectionTitle";

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [clicked, setClicked] = useState("next"); // optional: used for button highlight
  const swiperRef = useRef(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/v1/recipes")
      .then((res) => {
        setRecipes(res.data.data);
      })
      .catch((err) => console.error("Error fetching recipes:", err));
  }, []);

  const handleSwiperInit = (swiper) => {
    swiperRef.current = swiper;
  };

  const handlePrevClick = () => {
    setClicked("prev");
    swiperRef.current?.slidePrev();
  };

  const handleNextClick = () => {
    setClicked("next");
    swiperRef.current?.slideNext();
  };

  const getBtnClass = (btnType) =>
    `p-4 rounded-full transition-colors duration-300 cursor-pointer ${
      clicked === btnType
        ? "bg-green-400 text-white"
        : "bg-gray-200 hover:bg-gray-300 text-gray-700"
    }`;

  return (
    <div className="py-10 lg:py-24">
      <SectionTitle
        subHeading="Special Dishes"
        heading="Standout Dishes From Our Menu"
        highlight="Food"
        headingWidth="w-full md:w-[80%] lg:w-[40%]"
        align="items-center lg:items-start text-center lg:text-left"
      />

      {/* Navigation buttons */}
      <div className="flex justify-end mb-10 gap-4 text-xl px-4 mt-10 md:mt-0 lg:px-0">
        <button onClick={handlePrevClick} className={getBtnClass("prev")}>
          <FaAngleLeft />
        </button>
        <button onClick={handleNextClick} className={getBtnClass("next")}>
          <FaAngleRight />
        </button>
      </div>

      {/* Swiper Slider */}
      <Swiper
        modules={[Navigation]}
        onSwiper={handleSwiperInit}
        spaceBetween={32}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="mySwiper"
      >
        {recipes.map((recipe) => (
          <SwiperSlide key={recipe._id} className="!h-auto">
            <div className="py-6 px-4 lg:px-0">
              <RecipeCard recipe={recipe} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Recipes;
