import React from 'react'
import { useParams,Link } from 'react-router-dom'
import useFetch, { API_URL } from './useFetch'
import{Loader}from "lucide-react"
import CheveronLeft from 'lucide-react'
const Recipe_detail_view = () => {
  const {id} = useParams();

  const {data, loading, error} = useFetch(`${API_URL}lookup.php?i=${id}`);
  const meal = data?.meals?.[0];

  const ingredients = [];
  // if (meal) {
  //   for (let i = 1; i <= 20; i++) {
  //     const ingredient = meal[`strIngredient${i}`];
  //     const measure = meal[`strMeasure${i}`];
  //     if (ingredient && ingredient.trim() !== '') {
  //       ingredients.push(`${measure} ${ingredient}`);
  //     }
  //   }

<div className="text-center text-gray-300 text-lg mt-4">
      <Loader className="animate-spin inline-block mr-2 text-blue-500" />
      Preparing your recipe card...
    </div>;
  return (
    <>
    <main className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/" className="text-yellow-400 hover:text-yellow-500 flex items-center mb-4 transition duration-300 ease-in-out">
        <CheveronLeft className="w-6 h-6 mr-1 transition " />
        Back to Dashboard
      </Link>
      <div className="bg-gray-800 rounded-lg shadow-md p-12 rounded-3xl shadow-2xl bg-gradient-to-r from-gray-800 via-gray-900 to-black hover:from-gray-900 hover:via-gray-800 hover:to-black transition duration-500 ease-in-out">

        <div className="lg:flex lg:space-12">
          <div className="lg:w-1/2 mb-8 lg:mb-0">
            <h1 className="text-3xl font-bold text-gray-100 leading-tight">{meal?.strMeal}</h1>

            <img  src={meal?.strMealThumb} alt={meal?.strMeal} className="w-[400px] h-[400px] rounded-xl shadow-2xl shadow-black/50 object-cover border-4 border-gray-800 ring-2-blue-500/50 mx-5" />
          </div>

        </div>

      </div>

    </main>

      
    </>
  )
}

export default Recipe_detail_view

