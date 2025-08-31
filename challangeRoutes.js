
import express from "express";
import { getChallenges, addChallenge, submitChallenge } from "../controllers/challagecontroller.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();


router.get("/", getChallenges);

router.post("/:id/submit", protect, submitChallenge);


router.post("/", addChallenge);

export default router;
