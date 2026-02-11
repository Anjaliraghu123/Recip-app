import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

const RecipeCard = ({ meal }) => {
  const { favorites, toggleFavorite } = useFavorites();

  const isFav = favorites.some((f) => f.idMeal === meal.idMeal);

  return (
    <div className="bg-white shadow rounded overflow-hidden relative">
      <button
        onClick={() => toggleFavorite(meal)}
        className="absolute top-2 right-2"
      >
        {isFav ? "❤️" : "🤍"}
      </button>

      <Link to={`/meal/${meal.idMeal}`}>
        <img src={meal.strMealThumb} className="h-40 w-full object-cover" />
        <h3 className="p-2 font-semibold">{meal.strMeal}</h3>
      </Link>
    </div>
  );
};

export default RecipeCard;
