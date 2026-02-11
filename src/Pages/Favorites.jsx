import { useFavorites } from "../context/FavoritesContext";
import RecipeCard from "../Componets/RecipeCard";

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <div className="p-6 grid md:grid-cols-4 gap-4">
      {favorites.length === 0
        ? "No favorites yet"
        : favorites.map((m) => (
            <RecipeCard key={m.idMeal} meal={m} />
          ))}
    </div>
  );
};

export default Favorites;
