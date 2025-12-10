import mongoose from "mongoose";

const IndustrySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    website: { type: String },
    contactEmail: { type: String },
    contactPerson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
     
    },
    address: { type: String },
    verified: { type: Boolean, default: false },
    verificationDocs: [
      {
        fileId: String,
        docType: String,
        uploadedAt: Date,
      },
    ],
    moUs: [
      {
        college: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "college",
          default: "",
        },
        docId: { type: String, default: "" },
        signedAt: { type: Date, default: "" },
      },
    ],
    apiPublicKey: { type: String }, // optional for API integration
    tags: [String],
    metadata: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

export const Industry = mongoose.model("industry", IndustrySchema);
