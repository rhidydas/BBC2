import React from "react";
import BbcTimer from "./bbctimer";

export default function RecipeCard({ recipe }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "10px", margin: "10px" }}>
      <h3>{recipe.title}</h3>
      <p>Category: {recipe.category}</p>
      <p>Servings: {recipe.servings}</p>
      <ul>
        {recipe.ingredients.map((ing, i) => (
          <li key={i}>{ing.amount} {ing.unit} {ing.name}</li>
        ))}
      </ul>
      <h4>Steps:</h4>
      <ol>
        {recipe.steps.map((step, i) => (
          <li key={i}>
            {step.instruction} {step.timer > 0 && <BbcTimer minutes={0} seconds={step.timer} />}
          </li>
        ))}
      </ol>
    </div>
  );
}
