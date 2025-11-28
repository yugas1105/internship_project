import mongoose from "mongoose";

const InternshipSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "application",
      required: true,
      unique: true,
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "student",
      required: true,
      index: true,
    },
    posting: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "internshipposting",
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "industry",
      required: true,
    },
    facultyMentor: { type: mongoose.Schema.Types.ObjectId, ref: "user" }, // faculty coordinator
    companyMentor: { type: mongoose.Schema.Types.ObjectId, ref: "user" }, // industry supervisor user
    status: {
      type: String,
      enum: ["onboarding", "in_progress", "paused", "completed", "terminated"],
      default: "onboarding",
    },
    startDate: Date,
    endDate: Date,
    totalHoursRequired: Number,
    creditPoints: Number,
    assessment: {
      facultyScore: Number,
      companyScore: Number,
      finalScore: Number,
      remarks: String,
    },
    certificateIssued: { type: Boolean, default: false },
    certificateId: String, // QR / blockchain hash optional
  },
  { timestamps: true }
);

export const Internship = mongoose.model("internship", InternshipSchema);
