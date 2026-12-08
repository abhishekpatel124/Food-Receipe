import { Link, useSearchParams } from "react-router-dom";
import { ChevronLeft, Loader } from "lucide-react";
import Recipe_card from "./Recipe_card";
import useFetch, { API_URL } from "./useFetch";
import { localIndianMeals } from "../data/localMeals";

const normalize = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const editSimilarity = (left, right) => {
  const previous = Array.from({ length: right.length + 1 }, (_, index) => index);

  for (let row = 1; row <= left.length; row++) {
    let diagonal = previous[0];
    previous[0] = row;
    for (let column = 1; column <= right.length; column++) {
      const above = previous[column];
      previous[column] = Math.min(
        previous[column] + 1,
        previous[column - 1] + 1,
        diagonal + (left[row - 1] === right[column - 1] ? 0 : 1),
      );
      diagonal = above;
    }
  }

  return 1 - previous[right.length] / Math.max(left.length, right.length, 1);
};

const getSimilarity = (query, title) => {
  const normalizedQuery = normalize(query);
  const normalizedTitle = normalize(title);
  if (!normalizedQuery || !normalizedTitle) return 0;
  if (
    normalizedTitle.includes(normalizedQuery) ||
    normalizedQuery.includes(normalizedTitle)
  ) {
    return 1;
  }

  const queryWords = normalizedQuery.split(" ");
  const titleWords = normalizedTitle.split(" ");
  const wordSimilarity =
    queryWords.reduce(
      (total, word) =>
        total +
        Math.max(
          ...titleWords.map((titleWord) => editSimilarity(word, titleWord)),
        ),
      0,
    ) / queryWords.length;

  return Math.max(
    editSimilarity(normalizedQuery, normalizedTitle),
    wordSimilarity,
  );
};

const SearchSuggestions = ({ query }) => {
  const firstLetter = normalize(query).charAt(0) || "a";
  const { data: letterData, loading: letterLoading, error: letterError } =
    useFetch(`${API_URL}search.php?f=${encodeURIComponent(firstLetter)}`);
  const { data: indiaData, loading: indiaLoading, error: indiaError } =
    useFetch(`${API_URL}filter.php?a=India`);
  const { data: americanData, loading: americanLoading, error: americanError } =
    useFetch(`${API_URL}filter.php?a=United%20States`);

  const candidates = [
    ...(letterData?.meals ?? []),
    ...(indiaData?.meals ?? []),
    ...(americanData?.meals ?? []),
    ...localIndianMeals,
  ].filter(
    (meal, index, allMeals) =>
      allMeals.findIndex((candidate) => candidate.idMeal === meal.idMeal) ===
      index,
  );
  const suggestions = candidates
    .map((meal) => ({ meal, score: getSimilarity(query, meal.strMeal) }))
    .filter(({ score }) => score >= 0.3)
    .sort((first, second) => second.score - first.score)
    .slice(0, 8)
    .map(({ meal }) => meal);
  const loading = letterLoading || indiaLoading || americanLoading;
  const errors = [letterError, indiaError, americanError].filter(Boolean);

  if (loading) {
    return (
      <p className="text-gray-300" role="status">
        Looking for the closest matching dishes...
      </p>
    );
  }

  return (
    <section>
      {errors.map((error, index) => (
        <p key={index} role="alert" className="mb-2 text-red-400">
          Could not load one set of similar recipes: {error.message}
        </p>
      ))}
      {suggestions.length > 0 ? (
        <>
          <p className="mb-4 text-gray-300">
            No exact matches. Here are the closest dishes we found:
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {suggestions.map((meal) => (
              <Recipe_card key={meal.idMeal} meal={meal} />
            ))}
          </div>
        </>
      ) : (
        <p className="text-gray-300">
          No recipes or close matches were found. Try a shorter dish name.
        </p>
      )}
    </section>
  );
};

const SearchView = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query")?.trim() ?? "";
  const { data, loading, error } = useFetch(
    query ? `${API_URL}search.php?s=${encodeURIComponent(query)}` : null,
  );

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
        {query ? `Search results for “${query}”` : "Search recipes"}
      </h1>
      {!query ? (
        <p className="text-gray-300">Enter a recipe name to search.</p>
      ) : loading ? (
        <div className="text-lg text-gray-300" role="status">
          <Loader className="mr-2 inline-block animate-spin text-blue-500" />
          Searching recipes...
        </div>
      ) : error ? (
        <p role="alert" className="text-lg text-red-400">
          Unable to search recipes: {error.message}
        </p>
      ) : meals.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {meals.map((meal) => (
            <Recipe_card key={meal.idMeal} meal={meal} />
          ))}
        </div>
      ) : (
        <SearchSuggestions query={query} />
      )}
    </main>
  );
};

export default SearchView;
