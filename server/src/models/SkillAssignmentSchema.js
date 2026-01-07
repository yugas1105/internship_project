import mongoose from "mongoose";

const SkillAssignmentSchema = new mongoose.Schema(
  {
    skillModule: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "skillmodule",
      required: true,
      index: true,
    },

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },

    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user", // faculty
      required: true,
    },

    assignedAt: {
      type: Date,
      default: Date.now,
    },

    dueDate: {
      type: Date,
    },

    status: {
      type: String,
      enum: ["assigned", "in_progress", "submitted", "evaluated"],
      default: "assigned",
      index: true,
    },

    remarksByFaculty: {
      type: String,
    },

    totalMarks: {
      type: Number,
    },

    obtainedMarks: {
      type: Number,
    },

    evaluatedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

export const SkillAssignment = mongoose.model("skillassignment",SkillAssignmentSchema);
