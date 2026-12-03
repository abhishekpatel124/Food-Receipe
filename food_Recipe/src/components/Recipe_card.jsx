import React from "react";

const Recipe_card = ({ meal }) => {
  return (
    <article className="group mx-auto flex w-full max-w-56 flex-col overflow-hidden rounded-xl bg-blue-950/70 shadow-md transition-colors duration-700 ease-in-out hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/20">
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="block h-full w-full object-cover"
        />
      </div>
      <div className="flex h-14 shrink-0 items-center justify-center px-2 py-1 text-center">
        <h3 className="line-clamp-2 text-sm font-bold text-gray-100 transition-colors duration-700 group-hover:text-white">
          {meal.strMeal}
        </h3>
      </div>
    </article>
  );
};

export default Recipe_card;
