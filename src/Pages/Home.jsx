import { useEffect, useState } from "react";
import { searchMeals, filterByCategory } from "../services/api";
import SearchBar from "../Componets/SearchBar";
import Filters from "../Componets/Filters";
import RecipeCard from "../Componets/RecipeCard";
import useDebounce from "../hooks/useDebounce";

const Home = () => {
  const [meals, setMeals] = useState([]);
  const [query, setQuery] = useState("chicken");
  const [category, setCategory] = useState("");

  const debounced = useDebounce(query);

  useEffect(() => {
    const fetch = async () => {
      let res;

      if (category) res = await filterByCategory(category);
      else res = await searchMeals(debounced);

      setMeals(res.data.meals || []);
    };

    fetch();
  }, [debounced, category]);

  return (
    <div className="p-6 space-y-4">
      <SearchBar setQuery={setQuery} />
      <Filters setCategory={setCategory} />

      <div className="grid md:grid-cols-4 gap-4">
        {meals.map((meal) => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>
    </div>
  );
};

export default Home;
