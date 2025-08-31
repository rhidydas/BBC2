
import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }], // e.g. ["A", "B", "C", "D"]
  correctAnswer: { type: String, required: true }, // must match one option
});

const quizSchema = new mongoose.Schema(
  {
    title: { type: String, default: "Skill Assessment Quiz" },
    questions: [questionSchema],
  },
  { timestamps: true }
);

const Quiz = mongoose.model("Quiz", quizSchema);
export default Quiz;
