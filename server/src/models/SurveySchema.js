import mongoose from "mongoose";

const SurveySchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    targetRoles: [String], // e.g. ['student','company']
    questions: [
      {
        qid: String,
        type: String,
        question: String,
        options: [String],
        required: Boolean,
      },
    ],
    responses: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        answers: mongoose.Schema.Types.Mixed,
        submittedAt: Date,
      },
    ],
    published: Boolean,
  },
  { timestamps: true }
);

export const Survey = mongoose.model("survey", SurveySchema);
