
import express from "express";
import { signup, login, getProfile, completeRecipe } from "../controllers/usercontrollers.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();


router.post("/signup", signup);
router.post("/login", login);


router.get("/profile", protect, getProfile);
router.post("/complete-recipe", protect, completeRecipe);

export default router;
