import React from 'react'
import SlickSlider from 'react-slick'
import useFetch from './useFetch'
import Recipe_card from './Recipe_card'
import{Clock,Loader}from "lucide-react"

const Slider = SlickSlider.default ?? SlickSlider

const Recipe_slider = ({ title, fetchUrl }) => {
  const {data, loading, error} = useFetch(fetchUrl);
  const meals = data?.meals || [];

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 600,
    autoplaySpeed: 2000,
    cssEase: "linear"
  };

  if (loading) {
    return <div className="text-center text-gray-300 text-lg mt-4">
      <Loader className="animate-spin inline-block mr-2 text-blue-500" />
      Loading{title}...
    </div>;
  }

  if (error) {
    return <p role="alert">Unable to load recipes: {error.message}</p>;
  }

  return (
    <section className="mt-2 mx-auto">
      <h2 className="text-xl text-gray-300 tracking-tight border-l-4 border-yellow-400 flex items-center font-bold mb-4 pl-[5px]"><Clock className="w-6 h-6 mr-3 text-blue-500" />{title}</h2>
      <div style={{width:"90%", margin: 'auto', padding: '20px'}}>
        <Slider {...settings}>
          {meals.map((meal) => (
            <div key={meal.idMeal} className="h-full px-3 py-2">
              <Recipe_card meal={meal} />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  )
}

export default Recipe_slider
