
import Challenge from "../model/Challange.js";


export const getChallenges = async (req, res) => {
  try {
    const challenges = await Challenge.find();
    res.json(challenges);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const addChallenge = async (req, res) => {
  try {
    const { title, hashtag, deadline } = req.body;
    const challenge = await Challenge.create({ title, hashtag, deadline });
    res.status(201).json(challenge);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const submitChallenge = async (req, res) => {
  try {
    const { imageUrl } = req.body;
    const challenge = await Challenge.findById(req.params.id);
    if (!challenge) return res.status(404).json({ message: "Challenge not found" });

    challenge.submissions.push({
      user: req.user._id,
      imageUrl,
    });

    await challenge.save();
    res.json(challenge);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
