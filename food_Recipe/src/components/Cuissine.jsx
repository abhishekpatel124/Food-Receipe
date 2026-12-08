import React from 'react'
import { Globe } from 'lucide-react'
import { Link } from 'react-router-dom'

const Cuissine = () => {
  const featuredAreas = [
    "American",
    "British",
    "Canadian",
    "Chinese",
    "Indian",
    "Italian",
    "Mexican",
    "Russian",
    "Thai",
  ];

  return (
    <div className="bg-gray-900/80 border-y border-gray-800 shadow-inner shadow-black/20">
      <div className="mx-auto max-w-8xl overflow-x-auto px-4 lg:px-8 scrollbar-hide">
        <div className="flex items-center space-x-4 py-3">
          <div className="flex items-center pr-3 text-lg font-bold text-yellow-400">
            <Globe className="mr-2 h-5 w-5" />
            Global Cuisines:
          </div>
          {featuredAreas.map((area) => (
            <Link
              key={area}
              to={`/cuisine/${encodeURIComponent(area)}`}
              className="transform whitespace-nowrap rounded-full border border-gray-700 bg-gray-800 px-3 py-1 text-gray-100 shadow-md shadow-black/20 transition duration-300 hover:scale-105 hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-lg hover:shadow-blue-900/50 scrollbar-hide"
            >
              {area}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Cuissine
