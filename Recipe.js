
import mongoose from "mongoose";

const ingredientSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  amount: { type: Number, required: true },
  unit: { type: String, required: true, trim: true },
});

const stepSchema = new mongoose.Schema({
  order: { type: Number, required: true },
  instruction: { type: String, required: true, trim: true },
  timer: { type: Number, default: 0 }, // in seconds
});

const recipeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    category: {
      type: String,
      enum: ["Boil", "Bake", "Crisp"],
      required: true,
    },
    ingredients: [ingredientSchema],
    steps: [stepSchema],
    servings: { type: Number, default: 1 },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    completedCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Recipe = mongoose.model("Recipe", recipeSchema);
export default Recipe;
