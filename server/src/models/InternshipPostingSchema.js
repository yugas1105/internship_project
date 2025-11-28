import mongoose from "mongoose";

const InternshipPostingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, index: true },
    description: String,
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "industry",
      required: true,
      index: true,
    },
    collegeFacing: { type: mongoose.Schema.Types.ObjectId, ref: "college" }, // optional pinned to a college
    location: { type: String }, // city or 'remote'
    remote: { type: Boolean, default: false },
    // skillsRequired: [String],
    slots: { type: Number, default: 1 },
    durationWeeks: { type: Number },
    startDate: Date,
    endDate: Date,
    creditPoints: Number,
    stipend: { amount: Number, currency: { type: String, default: "INR" } },
    applicationDeadline: Date,
    applicationMode: {
      type: String,
      enum: ["portal", "external"],
      default: "portal",
    },
    additionalDocsRequired: [String],
    workflow: {
      // customizable workflow stages
      requireFacultyApproval: { type: Boolean, default: true },
      interviewRequired: { type: Boolean, default: false },
    },
    status: {
      type: String,
      enum: ["draft", "published", "closed", "archived"],
      default: "draft",
    },
    tags: [String],
    metadata: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

InternshipPostingSchema.index({
  title: "text",
  description: "text"
});

// InternshipPostingSchema.index({ skillsRequired: 1 });


export const InternshipPosting = mongoose.model("internshipposting", InternshipPostingSchema);
