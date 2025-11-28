import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema(
  {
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
      index: true,
    },
    appliedAt: { type: Date, default: Date.now },
    resumeFileId: String,
    coverLetter: String,
    status: {
      type: String,
      enum: [
        "applied",
        "faculty_shortlisted",
        "company_shortlisted",
        "interview",
        "offered",
        "accepted",
        "rejected",
        "withdrawn",
      ],
      default: "applied",
      index: true,
    },
    history: [
      {
        by: mongoose.Schema.Types.ObjectId,
        role: String,
        action: String,
        at: Date,
        note: String,
      },
    ],
    interview: {
      scheduledAt: Date,
      mode: String,
      link: String,
      interviewer: String,
    },
    offer: {
      offeredAt: Date,
      offerDocumentId: String,
      stipend: Number,
      startDate: Date,
      endDate: Date,
    },
    feedbackFromCompany: String,
  },
  { timestamps: true }
);
ApplicationSchema.index({ student: 1, posting: 1 }, { unique: true });

export const Application = mongoose.model("application", ApplicationSchema);
