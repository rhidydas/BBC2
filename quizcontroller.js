
import Quiz from "../model/Quiz.js";
import User from "../model/User.js";


export const getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.find();
    if (!quiz || quiz.length === 0) return res.status(404).json({ message: "No quiz found" });
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body; 
    const quizData = await Quiz.find();
    if (!quizData || quizData.length === 0)
      return res.status(404).json({ message: "Quiz not found" });

    const questions = quizData[0].questions;

    if (!answers || answers.length !== questions.length)
      return res.status(400).json({ message: "Answers are incomplete" });

    let correct = 0;
    questions.forEach((q, i) => {
      if (q.options[answers[i]] === q.correctAnswer) correct++;
    });

    const percentage = (correct / questions.length) * 100;

    let category = "Shef"; 
    if (percentage < 50) category = "Let em Cook";
    if (percentage >= 95) category = "Five Star Michelin";

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.category = category;
    await user.save();

    res.json({ correct, total: questions.length, percentage, category });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
