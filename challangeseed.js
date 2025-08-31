
import mongoose from "mongoose";
import dotenv from "dotenv";
import Challenge from "./model/Challange.js";
import { connectDB } from "../src/config/db.js";

dotenv.config();
connectDB();

const challenges = [
  {
    title: "Perfect Boiled Egg",
    hashtag: "#boiledegg",
    deadline: new Date(new Date().setDate(new Date().getDate() + 1)),
  },
  {
    title: "Bake a Chocolate Cake",
    hashtag: "#chocolatecake",
    deadline: new Date(new Date().setDate(new Date().getDate() + 2)),
  },
  {
    title: "Crispy Potato Fries",
    hashtag: "#crispyfries",
    deadline: new Date(new Date().setDate(new Date().getDate() + 3)),
  },
];

const seedChallenges = async () => {
  try {
    await Challenge.deleteMany(); 
    await Challenge.insertMany(challenges);
    console.log("Challenges seeded successfully!");
    process.exit();
  } catch (error) {
    console.error("Error seeding challenges:", error);
    process.exit(1);
  }
};

seedChallenges();
