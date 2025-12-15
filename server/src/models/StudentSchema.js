import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      unique: true,
    },
    enrollmentNumber: { type: String, required: true, index: true },
    program: { type: String, index: true },
    year: { type: Number, index: true },
    department: { type: String, index: true },
    collegeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "college",
      required: true,
    },
    dob: { type: Date },
    gender: { type: String },
    address: { type: String },

    // Skills Array
    skills: {
      type: [
        {
          name: { type: String },
          level: {
            type: String,
            enum: ["Beginner", "Intermediate", "Advanced"],
          },
        },
      ],
      default: [],
    },

    resumeFileId: { type: String },

    // Documents Array
    documents: {
      type: [String],
      default: [],
    },

    // Credits Earned Array
    creditsEarned: {
      type: [
        {
          creditType: { type: String },
          credits: { type: Number },
          sourceId: { type: mongoose.Schema.Types.ObjectId },
        },
      ],
      default: [],
    },

    softDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Student = mongoose.model("student", StudentSchema);
