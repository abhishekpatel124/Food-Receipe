import React, { useState } from "react";
import { Search, Zap } from "lucide-react";
import { Link } from "react-router-dom";
const navbar = () => {
  const [input,setInput]=useState("");
  const handleSearch=(e)=>{
    e.preventDefault();
    console.log("Searching");
    setInput("");
  }
  return (
    <>
      <nav className="sticky top-0 z-50 bg-gray-900/90 backdrop-blur-md shadow-2xl shadow 50 border-b border-blue-900/50">
        <div className=" max-width-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between item-center h-16">
            <Link
              to={"/"}
              className="flex items-center text-2xl font-black text-white hover:text-blue-400 transition duration-300 tracking-widest"
            >
              <Zap className="h-6 w-6 text-yellow-400 mr-2 fill-yellow-400/20" />
              <span className="text-blue-400">Pro</span>Chef
            </Link>
            <form className="flex-1 max-w-lg mx-4 hidden sm:flex" onSubmit={handleSearch}>
                <input type="text" className='w-full px-5 py-2 border border-gray-700 bg-gray-900 text-gray-50 rounded-l-full focus:outline-none focus:ring-4 focus:ring-blue-600/50 placeholder-gray-500 shadow-inner shadow-black/50' placeholder = "Search dishes , ingredients or cusines..." value={input} onChange={(e) => setInput(e.target.value)}/>
                <button type="submit" className='bg-linear-to-r from-blue-600 to-cyan-500 text-white p-2.5 rounded-r-full hover:from-blue-700 hover:to-cyan-600 transtition duration-300 shadow-lg shadow-blue-900/50 '>
                    <Search className="h-5 w-5 text-gray-500"/>
                </button>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
};

export default navbar;
