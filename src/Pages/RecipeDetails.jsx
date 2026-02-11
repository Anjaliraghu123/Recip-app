import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMealById } from "../services/api";

const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    getMealById(id).then((res) =>
      setMeal(res.data.meals[0])
    );
  }, [id]);

  if (!meal) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <img src={meal.strMealThumb} className="rounded my-4" />
      <h1 className="text-2xl font-bold">{meal.strMeal}</h1>

      <p className="mt-4 whitespace-pre-line">
        {meal.strInstructions}
      </p>
    </div>
  );
};

export default RecipeDetails;
