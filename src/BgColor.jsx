import React, { useState } from "react";
import { IoIosHeartEmpty, IoIosHeart } from "react-icons/io";
import receipeImage1 from "./assets/Fattoush salad.png";
const BgColor = () => {
  const [like, setLike] = useState(false);

  const handleClickLove = () => {
    setLike((prev) => !prev);
  };

  return (
    <div className="p-4 flex justify-center items-center min-h-screen bg-black">
      <div className="bg-white rounded-tr-[40px] w-[446px] h-[523px px-[46px] py-12 rounded-4xl relative">
        <div className="absolute right-0 top-0">
          <button
            onClick={handleClickLove}
            className="text-4xl p-5 rounded-bl-[40px] rounded-tr-[40px] bg-green-400 text-white transition-all duration-300 "
          >
            {like ? (
              <IoIosHeart />
            ) : (
              <IoIosHeartEmpty className="font-extrabold" />
            )}
          </button>
        </div>

        <div>
          <div>
            {/* flex flex-col justify-center items-center */}
            <div>
              <img src={receipeImage1} alt="" className="mx-auto" />
            </div>
            <h1 className="mt-[25px] text-3xl font-semibold">
              Vegetable salad
            </h1>
            <p className="mt-[19px] text-[22px] font-semibold">
              Description of the item
            </p>
          </div>
          <div className="mt-[28px] text-xl font-semibold flex justify-between">
            <p>
              <span className="text-red-500">$</span>
              <span className="text-3xl">26.00</span>
            </p>

            <div className="flex items-center gap-1">
              <div>
                <img src="src/assets/fi-sr-star.png" alt="" />
              </div>
              <p>4.6</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BgColor;

// Framer motion for slider
// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import RecipeCard from "../components/RecipeCard";
// import { motion, AnimatePresence } from "framer-motion";

// const Recipes = () => {
//   const [recipes, setRecipes] = useState([]);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [direction, setDirection] = useState(1); // 1 for next, -1 for prev
//   const itemsPerPage = 3;

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/v1/recipes")
//       .then((res) => {
//         setRecipes(res.data.data);
//       })
//       .catch((err) => console.error("Error fetching recipes:", err));
//   }, []);

//   const handleNext = () => {
//     setDirection(1);
//     setCurrentIndex((prev) =>
//       prev + itemsPerPage >= recipes.length ? 0 : prev + itemsPerPage
//     );
//   };

//   const handlePrev = () => {
//     setDirection(-1);
//     setCurrentIndex((prev) => {
//       const newIndex = prev - itemsPerPage;
//       if (newIndex < 0) {
//         const remainder = recipes.length % itemsPerPage;
//         return remainder === 0
//           ? recipes.length - itemsPerPage
//           : recipes.length - remainder;
//       }
//       return newIndex;
//     });
//   };

//   const visibleRecipes = recipes.slice(
//     currentIndex,
//     currentIndex + itemsPerPage
//   );

//   const variants = {
//     enter: (direction) => ({
//       x: direction > 0 ? 300 : -300,
//       opacity: 0,
//     }),
//     center: {
//       x: 0,
//       opacity: 1,
//     },
//     exit: (direction) => ({
//       x: direction > 0 ? -300 : 300,
//       opacity: 0,
//     }),
//   };

//   return (
//     <div className="p-4">
//       {/* Navigation Buttons */}
//       <div className="flex justify-center mb-4 gap-4">
//         <button
//           onClick={handlePrev}
//           className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
//         >
//           Prev
//         </button>
//         <button
//           onClick={handleNext}
//           className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
//         >
//           Next
//         </button>
//       </div>

//       {/* Slider with Framer Motion */}
//       <div className="relative w-full min-h-[450px] overflow-hidden">
//         <AnimatePresence mode="wait" custom={direction}>
//           <motion.div
//             key={currentIndex}
//             custom={direction}
//             variants={variants}
//             initial="enter"
//             animate="center"
//             exit="exit"
//             transition={{ duration: 0.5 }}
//             className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 absolute w-full"
//           >
//             {visibleRecipes.map((recipe) => (
//               <RecipeCard key={recipe._id} recipe={recipe} />
//             ))}
//           </motion.div>
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// };

// export default Recipes;
