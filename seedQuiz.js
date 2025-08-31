import mongoose from "mongoose";
import dotenv from "dotenv";
import Quiz from "./model/Quiz.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/cooking-platform";


const quizQuestions = [
  { question: "Which of these is a safe way to check if an egg is boiled?", options: ["Shake it", "Spin it", "Smell it", "Tap it"], correctAnswer: "Spin it" },
  { question: "What temperature is ideal for baking a cake?", options: ["150°C", "180°C", "100°C", "220°C"], correctAnswer: "180°C" },
  { question: "Which method cooks food using only hot water?", options: ["Boil", "Fry", "Bake", "Grill"], correctAnswer: "Boil" },
  { question: "What ingredient helps dough rise?", options: ["Salt", "Sugar", "Yeast", "Oil"], correctAnswer: "Yeast" },
  { question: "How long does it usually take to boil pasta?", options: ["1-2 min", "8-12 min", "30 min", "60 min"], correctAnswer: "8-12 min" },
  { question: "Which utensil is safest for stirring hot food?", options: ["Metal spoon", "Plastic spoon", "Wooden spoon", "Hands"], correctAnswer: "Wooden spoon" },
  { question: "Crisping food usually requires?", options: ["Boiling", "Frying or baking", "Steaming", "Microwaving"], correctAnswer: "Frying or baking" },
  { question: "How do you prevent cake from sticking to pan?", options: ["Freeze it", "Oil/Grease pan", "Shake pan", "Cover with water"], correctAnswer: "Oil/Grease pan" },
  { question: "Which is a common ingredient for making bread?", options: ["Rice", "Flour", "Milkshake", "Butter only"], correctAnswer: "Flour" },
  { question: "When baking, why preheat the oven?", options: ["Saves electricity", "Ensures even cooking", "Keeps oven clean", "Smells nice"], correctAnswer: "Ensures even cooking" }
];

const seedQuiz = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

 
    await Quiz.deleteMany();

 
    await Quiz.create({ questions: quizQuestions });

    console.log("10 quiz questions inserted successfully!");
    process.exit();
  } catch (error) {
    console.error("Error seeding quiz:", error);
    process.exit(1);
  }
};

seedQuiz();
