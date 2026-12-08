import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Cuissine from "./components/Cuissine";
import HomeView from "./components/HomeView";
import SearchView from "./components/Search_view";
import Recipe_detail_view from "./components/Recipe_detail_view";
import CuisineView from "./components/Cuisine_view";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950 font-sans text-gray-100">
        <Navbar />
        <Cuissine />

        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/search" element={<SearchView />} />
          <Route path="/cuisine/:area" element={<CuisineView />} />
          <Route path="/recipe/:id" element={<Recipe_detail_view />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
