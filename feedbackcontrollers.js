
import Feedback from "../model/Feedback.js";


export const addFeedback = async (req, res) => {
  try {
    const { message } = req.body;

    const feedback = await Feedback.create({
      user: req.user._id,
      message,
    });

    res.status(201).json(feedback);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const getFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().populate("user", "name email");
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
