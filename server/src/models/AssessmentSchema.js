import mongoose from "mongoose";

const AssessmentSchema = new mongoose.Schema({
  internship: { type: mongoose.Schema.Types.ObjectId, ref: 'internship', required: true, index: true },
  assessor: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true },
  role: { type: String, enum: ['faculty','company','external'] },
  scores: [{ criterion: String, max: Number, obtained: Number }],
  total: Number,
  remarks: String,
  submittedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export const Assessment = mongoose.model("assessment", AssessmentSchema);


