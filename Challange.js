
import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  imageUrl: { type: String, required: true },
  submittedAt: { type: Date, default: Date.now },
});

const challengeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    hashtag: { type: String, required: true, trim: true },
    deadline: { type: Date, required: true },
    submissions: [submissionSchema],
  },
  { timestamps: true }
);

const Challenge = mongoose.model("Challenge", challengeSchema);
export default Challenge;
