import React from "react";
import {Link} from "react-router-dom";
import { ChefHat } from "lucide-react";
const Recipe_card = ({ meal }) => {
  return (
    <Link to={`/recipe/${meal.idMeal}`} className="group mx-auto flex w-full max-w-72 flex-col overflow-hidden rounded-xl bg-blue-950/70 shadow-md transition-colors duration-700 ease-in-out hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/20">
    <article className="group mx-auto flex w-full max-w-72 flex-col overflow-hidden rounded-xl bg-blue-950/70 shadow-md transition-colors duration-700 ease-in-out hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/20">
      <div className="w-full overflow-hidden">
        {meal.strMealThumb ? (
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="block aspect-[4/3] w-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`${meal.strMeal} image unavailable`}
            className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-950 to-gray-900 text-yellow-400"
          >
            <ChefHat className="h-10 w-10" />
            <span className="px-3 text-center text-sm font-semibold">
              {meal.strMeal}
            </span>
          </div>
        )}
      </div>
      <div className="flex h-14 shrink-0 items-center justify-center px-2 py-1 text-center">
        <h3 className="line-clamp-2 text-sm font-bold text-gray-100 transition-colors duration-700 group-hover:text-white">
          {meal.strMeal}
        </h3>
      </div>
    </article>
    </Link>
  );
};

export default Recipe_card;
