import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

const Navbar = () => {
  const { favorites } = useFavorites();

  return (
    <div className="bg-green-600 text-white px-6 py-4 flex justify-between items-center">

      <Link to="/" className="font-bold text-lg">
         Recipes
      </Link>

      <Link to="/favorites" className="relative flex items-center gap-2">
         Favorites

        {favorites.length > 0 && (
          <span className="bg-red-500 text-xs px-2 py-1 rounded-full">
            {favorites.length}
          </span>
        )}
      </Link>

    </div>
  );
};

export default Navbar;
