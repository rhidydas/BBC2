
import User from "../model/User.js"; 
import generateToken from "../utils/generateToken.js"; 
import bcrypt from "bcryptjs";


export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;


    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }


    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      category: "Let em Cook", 
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      category: user.category,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      category: user.category,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const completeRecipe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.coins += 10; 
    user.recipesCompleted.push(req.body.recipeId);

    if (user.coins >= 50 && user.category === "Let em Cook") {
      user.category = "Shef";
    }
    if (user.coins >= 200) {
      user.category = "Five Star Michelin";
    }

    await user.save();
    res.json({ message: "Recipe marked complete", user });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
