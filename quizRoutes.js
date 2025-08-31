
import express from "express";
import { getQuiz, submitQuiz } from "../controllers/quizcontroller.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();


router.get("/", getQuiz);


router.post("/submit", protect, submitQuiz);

export default router;
