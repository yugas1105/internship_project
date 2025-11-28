import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true, unique: true },
  enrollmentNumber: { type: String, required: true, index: true },
  program: { type: String, index: true }, // e.g. BSc Computer Science
  year: { type: Number, index: true }, // semester/year
  department: { type: String, index: true },
  dob: Date,
  gender: { type: String },
  address: String,
  skills: [{ name: String, level: { type: String, enum:['Beginner','Intermediate','Advanced'] } }],
  resumeFileId: String,
  documents: [{ type: String }], // IDs to attachments
  creditsEarned: [{ creditType: String, credits: Number, sourceId: mongoose.Schema.Types.ObjectId }],
  softDeleted: { type: Boolean, default: false }
}, { timestamps: true });

export const Student = mongoose.model("student", StudentSchema);