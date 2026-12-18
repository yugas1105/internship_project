
import mongoose from "mongoose";

import { Certification } from "../models/CertificateSchema.js";
import { AppError } from "../utils/AppError.js";

// Validate MongoDB ObjectId
const validateId = (id, fieldName) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};

// CREATE CERTIFICATE
export const createCertificate = async (data) => {

  const {
    internship,
    student,
    issuedBy,
    issuedAt,
    creditPoints,
    docFileId
  } = data;

  // Validate required fields
  if (!internship || !student) {
    throw new AppError(
      "Internship and student are required",
      400
    );
  }

  validateId(internship, "Internship ID");
  validateId(student, "Student ID");

  if (issuedBy) {
    validateId(issuedBy, "College ID");
  }

  const certificate = await Certification.create({
    internship,
    student,
    issuedBy,
    issuedAt,
    creditPoints,
    docFileId
  });

  return certificate;
};


// FETCH CERTIFICATES
export const fetchCertificate = async (filters = {}) => {

  const query = {};

  if (filters.student) {
    validateId(filters.student, "Student ID");
    query.student = filters.student;
  }

  if (filters.internship) {
    validateId(filters.internship, "Internship ID");
    query.internship = filters.internship;
  }

  if (filters.issuedBy) {
    validateId(filters.issuedBy, "College ID");
    query.issuedBy = filters.issuedBy;
  }

  const certificates = await Certification.find(query)
    .select("-qrCodeHash")
    .populate("internship")
    .populate("student")
    .populate("issuedBy", "name code")
    .sort({ createdAt: -1 })
    .lean();

  return certificates;
};


// UPDATE CERTIFICATE
export const updateCertificate = async (
  certificateId,
  updateData
) => {

  validateId(certificateId, "Certificate ID");

  // Only allow safe fields to be updated
  const allowedFields = [
    "creditPoints",
    "docFileId"
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      updates[field] = updateData[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    throw new AppError(
      "No valid fields provided for update",
      400
    );
  }

  const certificate = await Certification.findByIdAndUpdate(
    certificateId,
    { $set: updates },
    {
      new: true,
      runValidators: true
    }
  )
    .select("-qrCodeHash")
    .populate("internship")
    .populate("student")
    .populate("issuedBy", "name code");

  if (!certificate) {
    throw new AppError("Certificate not found", 404);
  }

  return certificate;
};


// DELETE CERTIFICATE
export const deleteCertificate = async (certificateId) => {

  validateId(certificateId, "Certificate ID");

  const certificate = await Certification.findByIdAndDelete(
    certificateId
  );

  if (!certificate) {
    throw new AppError("Certificate not found", 404);
  }

  return certificate;
};
