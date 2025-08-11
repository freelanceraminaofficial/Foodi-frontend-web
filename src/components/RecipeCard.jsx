import { useState } from "react";
import { IoIosHeart, IoIosHeartEmpty } from "react-icons/io";

const RecipeCard = ({ recipe }) => {
  const [like, setLike] = useState(false);
  const handleClickLove = () => setLike((prev) => !prev);

  return (
    <div className="recipe-card">
      <button className="recipe-btn" onClick={handleClickLove}>
        {like ? <IoIosHeart /> : <IoIosHeartEmpty />}
      </button>
      <img
        src="src/assets/Fattoush salad.png"
        alt={recipe.title}
        className="mx-auto"
      />
      <h1 className="mt-[25px] text-3xl font-semibold">{recipe.title}</h1>
      <p className="mt-[19px] text-[22px] font-semibold">
        {recipe.description}
      </p>

      <div className="mt-[28px] text-xl font-semibold flex justify-between">
        <p>
          <span className="text-red-500 ">$</span>
          <span className="text-2xl ">{recipe.price.toFixed(2)}</span>
        </p>
        <div className="flex items-center gap-1">
          <img src="src/assets/fi-sr-star.png" alt="star" />
          <p>{recipe.rating}</p>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
