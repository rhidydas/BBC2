
import apiClient from "./apiclient";

export const getRecipes = () => apiClient.get("/recipes");
export const completeRecipe = (recipeId) =>
  apiClient.post("/users/complete-recipe", { recipeId });
