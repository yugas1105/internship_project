import mongoose from "mongoose";

const CertificateSchema = new mongoose.Schema({
  internship: { type: mongoose.Schema.Types.ObjectId, ref: 'internship', required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'student', required: true },
  issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'college' },
  issuedAt: { type: Date, default: Date.now },
  creditPoints: Number,
  docFileId: String,
  qrCodeHash: String, // for verification
}, { timestamps: true });

export const Certification = mongoose.model("certificate", CertificateSchema);
