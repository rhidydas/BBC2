
import express from "express";
import { addFeedback, getFeedbacks } from "../controllers/feedbackcontrollers.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();


router.post("/", protect, addFeedback);


router.get("/", getFeedbacks);

export default router;
