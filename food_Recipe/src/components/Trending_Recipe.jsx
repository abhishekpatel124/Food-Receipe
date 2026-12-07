import React from "react";
import SlickSlider from "react-slick";
import useFetch from "./useFetch";
import { Clock, Loader } from "lucide-react";
import { Link } from "react-router-dom";

const Slider = SlickSlider.default ?? SlickSlider;

const Trending_Recipe = ({ title, fetchUrl }) => {
  const { data, loading, error } = useFetch(fetchUrl);
  const meals = data?.meals || [];

  const settings = {
    arrows:false,
    dots: false,
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    speed: 6000,
    autoplaySpeed: 2000,
    cssEase: "linear",
    appendDots: () => null,
    customPaging:()=>null,
  };

  if (loading) {
    return (
      <div className="text-center text-gray-300 text-lg mt-4">
        <Loader className="animate-spin inline-block mr-2 text-blue-500" />
        Loading{title}...
      </div>
    );
  }

  if (error) {
    return <p role="alert">Unable to load recipes: {error.message}</p>;
  }

  return (
    <section className="mt-2 mx-auto">
      <h2 className="text-xl text-gray-300 tracking-tight border-l-4 border-yellow-400 flex items-center font-bold mb-4 pl-[5px]">
        <Clock className="w-6 h-6 mr-3 text-blue-500" />
        {title}
      </h2>
      <div style={{ width: "90%", margin: "auto", padding: "20px" }}>
        <div className="px-10 flex-justify-center">
          <Slider {...settings}>
            {meals.map((meal) => (
              <div key={meal.idMeal} className="h-full px-3 py-2">
                <Link
                  to={`/recipe/${meal.idMeal}`}
                  className="group mx-auto flex w-full max-w-56 flex-col overflow-hidden rounded-xl bg-blue-950/70 shadow-md transition-colors duration-700 ease-in-out hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={meal.strMealThumb}
                      alt={meal.strMeal}
                      className="block h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                    />
                  </div>
                  <div className="flex h-14 shrink-0 items-center justify-center px-2 py-1 text-center">
                    <h3 className="line-clamp-2 text-sm font-bold text-gray-100 transition-colors duration-700 group-hover:text-white">
                      {meal.strMeal}
                    </h3>
                  </div>
                </Link>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Trending_Recipe;
