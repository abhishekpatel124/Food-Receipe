import { Link, useSearchParams } from "react-router-dom";
import { ChevronLeft, Loader } from "lucide-react";
import Recipe_card from "./Recipe_card";
import useFetch, { API_URL } from "./useFetch";

const SearchView = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query")?.trim() ?? "";
  const { data, loading, error } = useFetch(
    query ? `${API_URL}search.php?s=${encodeURIComponent(query)}` : null,
  );

  if (!query) {
    return (
      <p className="mt-4 text-center text-lg text-gray-300">
        Enter a recipe name to search.
      </p>
    );
  }

  if (loading) {
    return (
      <div className="mt-4 text-center text-lg text-gray-300">
        <Loader className="mr-2 inline-block animate-spin text-blue-500" />
        Searching recipes...
      </div>
    );
  }

  if (error) {
    return (
      <p role="alert" className="mt-4 text-center text-lg text-red-400">
        Unable to search recipes: {error.message}
      </p>
    );
  }

  const meals = data?.meals ?? [];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/"
        className="mb-4 flex items-center text-yellow-400 transition duration-300 ease-in-out hover:text-yellow-500"
      >
        <ChevronLeft className="mr-1 h-6 w-6" />
        Back to Dashboard
      </Link>
      <h1 className="mb-6 text-2xl font-bold text-gray-100">
        Search results for “{query}”
      </h1>
      {meals.length === 0 ? (
        <p className="text-gray-300">No recipes found.</p>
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

export default SearchView;
