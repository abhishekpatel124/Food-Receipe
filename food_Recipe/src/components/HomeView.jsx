import React from 'react'
import Recipe_slider from './Recipe_slider'
import Trending_Recipe from './Trending_Recipe'
import Category_selection from './Category_selection'
import { API_URL } from './useFetch'

const HomeView = () => {
  return (
    <>
      <header className="bg-gray-800 text-white p-4">
        <h1 className="text-2xl font-bold">Welcome to the Recipe App</h1>
      </header>
    <main className='max-w-8xl mx-auto px-4 sm:px-6 sm:px-6 lg:px-8 py-4'>
      <Recipe_slider title="Staff Curated Picks" fetchUrl={`${API_URL}search.php?f=c`}/>
      <Trending_Recipe title="Quisk & Easy Meal" fetchUrl={`${API_URL}filter.php?a=canadian`}/>
      <Category_selection/>
    </main>
      
    </>
  )
}


export default HomeView