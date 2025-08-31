
import Recipe from "../model/Recipe.js";


export const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().populate("createdBy", "name category");
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const getByCategory = async (req, res) => {
  try {
    const recipes = await Recipe.find({ category: req.params.type });
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const addRecipe = async (req, res) => {
  try {
    const { title, description, category, ingredients, steps, servings } = req.body;

    const recipe = await Recipe.create({
      title,
      description,
      category,
      ingredients,
      steps,
      servings,
      createdBy: req.user._id,
    });

    res.status(201).json(recipe);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc Get single recipe
export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate("createdBy", "name");
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    res.json(recipe);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
