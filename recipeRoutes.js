
import express from "express";
import { getAllRecipes, getByCategory, addRecipe, getRecipeById } from "../controllers/recipecontroller.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();


router.get("/", getAllRecipes);
router.get("/category/:type", getByCategory);
router.get("/:id", getRecipeById);


router.post("/", protect, addRecipe);

export default router;
