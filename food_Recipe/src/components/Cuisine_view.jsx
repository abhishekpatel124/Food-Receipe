import { Loader } from "lucide-react";
import { useParams } from "react-router-dom";
import Recipe_card from "./Recipe_card";
import useFetch, { API_URL } from "./useFetch";
import { localIndianMeals } from "../data/localMeals";

const CuisineView = () => {
  const { area = "" } = useParams();
  const apiArea =
    area.toLowerCase() === "indian"
      ? "India"
      : area.toLowerCase() === "american"
        ? "United States"
        : area;
  const { data, loading, error } = useFetch(
    `${API_URL}filter.php?a=${encodeURIComponent(apiArea)}`,
  );
  const cuisineMeals = data?.meals ?? [];
  const meals = [
    ...cuisineMeals,
    ...(area.toLowerCase() === "indian" ? localIndianMeals : []),
  ]
    .filter(
      (meal, index, allMeals) =>
        allMeals.findIndex((candidate) => candidate.idMeal === meal.idMeal) ===
        index,
    )
    .slice(0, 30);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-100">
        {area} Recipes
      </h1>
      {loading ? (
        <div className="text-center text-lg text-gray-300" role="status">
          <Loader className="mr-2 inline-block animate-spin text-blue-500" />
          Loading {area} recipes...
        </div>
      ) : error ? (
        <p role="alert" className="text-red-400">
          Unable to load {area} recipes: {error.message}
        </p>
      ) : meals.length === 0 ? (
        <p className="text-gray-300">No recipes found for this cuisine.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {meals.map((meal) => (
            <Recipe_card key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </main>
  );
};

export default CuisineView;
