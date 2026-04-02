import mongoose from "mongoose";

const SkillSubmissionSchema = new mongoose.Schema(
  {
    assignment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "skillassignment",
      required: true,
      unique: true, // one submission per assignment
    },

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    responses: [
      {
        questionId: mongoose.Schema.Types.ObjectId,
        answer: mongoose.Schema.Types.Mixed, // text / file / link / code
        marksObtained: { type: Number, default: 0 },
        feedback: { type: String, default: "" },
        isResponse: { type: Boolean, default: false },
      },
    ],

    isSubmitted: { type: Boolean, default: false },
    
    attachments: [
      {
        fileName: String,
        fileUrl: String,
      },
    ],

    submittedAt: {
      type: Date,
      default: Date.now,
    },

    isLate: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export const SkillSubmission = mongoose.model(
  "skillsubmission",
  SkillSubmissionSchema,
);
