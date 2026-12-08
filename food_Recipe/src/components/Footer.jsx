import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

const currentYear = new Date().getFullYear();

const Footer = () => (
  <footer className="mt-12 border-t border-gray-800 bg-gray-900/80">
    <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
      <div>
        <Link
          to="/"
          className="flex items-center text-lg font-black tracking-wide text-white hover:text-blue-400"
        >
          <Zap className="mr-2 h-5 w-5 fill-yellow-400/20 text-yellow-400" />
          <span className="text-blue-400">Pro</span>Chef
        </Link>
        <p className="mt-2 text-sm text-gray-400">
          Discover recipes and flavors from around the world.
        </p>
      </div>
      <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-sm">
        <Link to="/" className="text-gray-300 hover:text-yellow-400">
          Home
        </Link>
        <Link
          to="/cuisine/Indian"
          className="text-gray-300 hover:text-yellow-400"
        >
          Indian dishes
        </Link>
        <Link
          to="/cuisine/American"
          className="text-gray-300 hover:text-yellow-400"
        >
          American dishes
        </Link>
      </nav>
      <p className="text-sm text-gray-500">
        © {currentYear} ProChef
      </p>
    </div>
  </footer>
);

export default Footer;
