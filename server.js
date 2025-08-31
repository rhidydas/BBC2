import express from "express";

import recipeRoutes from "./routes/recipeRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";
import challengeRoutes from "./routes/challangeRoutes.js";
import feedbackroutes from "./routes/feedbackRoutes.js";
import userroutes from "./routes/userRoutes.js";
import { connectDB } from "./config/db.js";
import { notFound, errorHandler } from "./middlewares/errorMiddleware.js";
import postRoutes from "./routes/postRoutes.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app =express();
const PORT = process.env.PORT || 5002


connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/users", (req, res, next) => {
  console.log("Hit /api/users route:", req.method, req.originalUrl);
  next(); 
}, userroutes);

app.use("/api/recipes", recipeRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/challenges", challengeRoutes);
app.use("/api/feedback", feedbackroutes);
app.use("/api/posts", postRoutes);


app.listen(PORT,()=>{
    console.log("server runs on port:",PORT)
});

app.use(notFound);
app.use(errorHandler);