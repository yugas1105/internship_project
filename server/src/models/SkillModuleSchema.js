import mongoose from "mongoose";

const SkillModuleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    tags: [String],
    estimatedMinutes: Number,
    level: {
      type: String,
      enum: ["intro", "intermediate", "advanced"],
      default: "intro",
    },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "user" }, // faculty or govt
    college: { type: mongoose.Schema.Types.ObjectId, ref: "user" }, // college
    content: [{ type: mongoose.Schema.Types.Mixed }], // e.g. lessons, quizzes (store minimal)
    assessments: [{ questionDescription: String, maxMarks: Number }],
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const SkillModule = mongoose.model("skillmodule", SkillModuleSchema);
