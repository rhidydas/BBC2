import React, { useEffect, useState } from "react";
import RecipeCard from "../components/recipecard";

export default function RecipePage() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      const res = await fetch("http://localhost:5002/api/recipes");
      const data = await res.json();
      setRecipes(data);
    };
    fetchRecipes();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Recipes</h2>
      {recipes.map((r) => <RecipeCard key={r._id} recipe={r} />)}
    </div>
  );
}
