import mongoose from "mongoose";

const MousSchema = new mongoose.Schema({
  collegeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "college",
    required: true,
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "industry",
    required: true,
  },
  approachDate: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ["Pending", "Processing", "Rejected", "Accepted"],
    default: "Pending",
  },
  mouDocs: [
    {
      uploadedDocs: { type: String },
      docName: { type: String },
      docURL: { type: String },
    },
  ],
  signedAt: { type: Date },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
});

export const MOUs = mongoose.model("mous", MousSchema);
