import mongoose from "mongoose";

const CollegeSchema = new mongoose.Schema(
  {
    
    name: { type: String, required: true, index: true },
    code: { type: String, required: true, index: true, unique: true },
    address: { type: String },
    district: { type: String, index: true },
    state: { type: String, index: true },
    contactEmail: { type: String },
    contactPhone: { type: String },
    facultyContacts: { type: mongoose.Schema.Types.ObjectId, ref: "user" }, // faculty / coordinators
    approved: { type: Boolean, default: false },
    mouDocs: [
      {
        fileId: String,
        uploadedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "user",
          default: null
        },
        date: Date,
      },
    ],
    metadata: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

export const College = mongoose.model("college", CollegeSchema);
