
import Post from "../model/post.js";


export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("createdBy", "name category");
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const createPost = async (req, res) => {
  try {
    const user = req.user;

    if (user.category !== "Five Star Michelin") {
      return res.status(403).json({ message: "Only Michelin Star chefs can post" });
    }

    const { title, content } = req.body;

    const post = await Post.create({
      title,
      content,
      createdBy: user._id,
    });

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
