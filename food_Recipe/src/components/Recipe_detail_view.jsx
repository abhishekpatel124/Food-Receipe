import React from "react";
import { useParams, Link } from "react-router-dom";
import useFetch, { API_URL } from "./useFetch";
import { Loader } from "lucide-react";
import { ChevronLeft, Utensils, ChefHat } from "lucide-react";
import { getLocalMealById } from "../data/localMeals";
const Recipe_detail_view = () => {
  const { id } = useParams();
  const localMeal = getLocalMealById(id);
  const { data, loading, error } = useFetch(
    localMeal ? null : `${API_URL}lookup.php?i=${id}`,
  );
  const meal = localMeal ?? data?.meals?.[0];

  if (loading)
    return (
      <div className="text-center text-gray-300 text-lg mt-4">
        <Loader className="animate-spin inline-block mr-2 text-blue-500" />
        Preparing your recipe card...
      </div>
    );

  if (error)
    return (
      <p role="alert" className="text-center text-red-400 text-lg mt-4">
        Unable to load recipe: {error.message}
      </p>
    );

  if (!meal)
    return (
      <p className="text-center text-gray-300 text-lg mt-4">
        Recipe not found.
      </p>
    );

  const ingredients = [];

  if (meal) {
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== "") {
        ingredients.push(`${measure} ${ingredient}`);
      }
    }
  }

  const instruction = meal?.strInstructions
    ?.split(".")
    .map((step) => step.replace(/^>\s*/, "").trim())
    .filter((step) => step.length > 0);

  return (
    <>
      <main className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/"
          className="text-yellow-400 hover:text-yellow-500 flex items-center mb-4 transition duration-300 ease-in-out"
        >
          <ChevronLeft className="w-6 h-6 mr-1 transition " />
          Back to Dashboard
        </Link>
        <div className="bg-gray-800 rounded-lg shadow-md p-12 rounded-3xl shadow-2xl bg-gradient-to-r from-gray-800 via-gray-900 to-black hover:from-gray-900 hover:via-gray-800 hover:to-black transition duration-500 ease-in-out">
          <div className="lg:flex lg:space-12">
            <div className="lg:w-1/2 mb-8 lg:mb-0">
              <h1 className="text-3xl font-bold text-gray-100 leading-tight">
                {meal?.strMeal}
              </h1>

              {meal?.strMealThumb ? (
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="mx-5 h-[400px] w-[400px] rounded-xl border-4 border-gray-800 object-cover shadow-2xl shadow-black/50 ring-2-blue-500/50"
                />
              ) : (
                <div
                  role="img"
                  aria-label={`${meal?.strMeal} image unavailable`}
                  className="mx-5 flex h-[400px] w-[400px] max-w-full flex-col items-center justify-center gap-3 rounded-xl border-4 border-gray-800 bg-gradient-to-br from-blue-950 to-gray-900 text-yellow-400 shadow-2xl shadow-black/50"
                >
                  <ChefHat className="h-16 w-16" />
                  <span className="px-4 text-center text-xl font-semibold">
                    {meal?.strMeal}
                  </span>
                </div>
              )}
            </div>
            <div className="lg:w-1/2 bg-gray-800 shadow-inner shadow-black/30 bordedr-2 border-gray-700 rounded-xl p-6">
              <h2 className="text-2xl font-semibold text-yellow-400 mb-4 flex items-center border-b border-gray-700 pb-2">
                <Utensils className="inline-block w-6 h-6 mr-2 text-yellow-500" />
                Key Ingredients:
              </h2>
              <ul className=" grid grid-cols-1 sm:grid-cols-2 gap-4  list-disc list-inside text-gray-300 text-lg space-y-2">
                {ingredients.map((ingredient, index) => (
                  <li
                    key={index}
                    className="hover:text-yellow-400 transition duration-300 ease-in-out"
                  >
                    <span className="text-blue-400 font_extrabold mr-2 flex-shrink-0">
                      &gt;
                    </span>{" "}
                    {ingredient}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-gray-700">
                <div className="text-lg text-gray-400 space-x-3 flex-wrap gap-y-2">
                  <span className="text-gray-400 space-x-3 px-4 py-1.5 ml-3  m-rounded-full font-semibold text-sm shadow-md bg-blue-600 text-white">
                    {meal?.strCategory}
                  </span>

                  <span className="text-gray-400 space-x-3 px-4 py-1.5 ml-3  m-rounded-full font-semibold text-sm shadow-md bg-green-600 text-white">
                    {meal?.strArea}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions Section */}
        <div className="bg-gray-800 rounded-lg shadow-md p-12 mt-8 rounded-3xl shadow-2xl bg-gradient-to-r from-gray-800 via-gray-900 to-black hover:from-gray-900 hover:via-gray-800 hover:to-black transition duration-500 ease-in-out">
          <h2 className="text-2xl font-semibold text-yellow-400 mb-4 flex items-center border-b border-gray-700 pb-2">
            <ChefHat className="inline-block w-6 h-6 mr-2 text-yellow-500" />
            Instructions:
          </h2>
          <ul className="list-disc list-inside text-gray-300 text-lg space-y-2">
            {instruction?.map((step, index) => (
              <li key={index} className="hover:text-yellow-400 transition duration-300 ease-in-out">
                {step}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
};

export default Recipe_detail_view;
