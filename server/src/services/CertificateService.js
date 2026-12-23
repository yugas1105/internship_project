
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { Certification } from "../models/CertificateSchema.js";
import crypto from "crypto";
import { AppError } from "../utils/AppError.js";
import { Internship } from "../models/InternshipSchema.js";
import { Student } from "../models/StudentSchema.js";
import { College } from "../models/CollegeSchema.js";
import { assertNonNegativeNumber } from "../utils/validate.js";

// Validate MongoDB ObjectId
const validateId = (id, fieldName) => {
  if (!isObjectId(id)) {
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

  if (creditPoints !== undefined && creditPoints !== null) {
    assertNonNegativeNumber(creditPoints, "creditPoints");
  }

  const internshipDoc = await Internship.findById(internship);

  if (!internshipDoc) {
    throw new AppError("Internship not found", 404);
  }

  const studentDoc = await Student.findById(student);

  if (!studentDoc) {
    throw new AppError("Student not found", 404);
  }

  if (internshipDoc.student.toString() !== student) {
    throw new AppError("This student did not do this internship", 400);
  }

  if (internshipDoc.status !== "completed") {
    throw new AppError("A certificate can only be issued for a completed internship", 400);
  }

  if (issuedBy && !(await College.exists({ _id: issuedBy }))) {
    throw new AppError("College not found", 404);
  }

  const existing = await Certification.findOne({ internship, student });

  if (existing) {
    throw new AppError("A certificate has already been issued for this internship", 409);
  }

  // Random token used to verify the certificate (e.g. in a QR code) via POST /api/verifycertificate
  const qrCodeHash = crypto.randomBytes(24).toString("hex");

  const certificate = await Certification.create({
    internship,
    student,
    issuedBy,
    issuedAt,
    creditPoints,
    docFileId,
    qrCodeHash
  });

  await Internship.findByIdAndUpdate(internship, {
    $set: { certificateIssued: true, certificateId: qrCodeHash }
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

  if (updates.creditPoints !== undefined && updates.creditPoints !== null) {
    updates.creditPoints = assertNonNegativeNumber(updates.creditPoints, "creditPoints");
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


// VERIFY CERTIFICATE (public check using the QR / hash value)
export const verifyCertificate = async (qrCodeHash) => {
  if (typeof qrCodeHash !== "string" || !/^[0-9a-f]{48}$/.test(qrCodeHash)) {
    throw new AppError("Invalid certificate code", 400);
  }

  const certificate = await Certification.findOne({ qrCodeHash })
    .populate({ path: "student", select: "enrollmentNumber program department", populate: { path: "user", select: "name" } })
    .populate("issuedBy", "name code")
    .lean();

  if (!certificate) {
    throw new AppError("Certificate not found", 404);
  }

  return {
    valid: true,
    issuedAt: certificate.issuedAt,
    creditPoints: certificate.creditPoints,
    student: {
      name: certificate.student?.user?.name,
      enrollmentNumber: certificate.student?.enrollmentNumber,
      program: certificate.student?.program,
      department: certificate.student?.department
    },
    issuedBy: certificate.issuedBy
  };
};

// import mongoose from "mongoose";

// import { Certification } from "../models/CertificateSchema.js";
// import { AppError } from "../utils/AppError.js";

// // Validate MongoDB ObjectId
// const validateId = (id, fieldName) => {
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };

// // CREATE CERTIFICATE
// export const createCertificate = async (data) => {

//   const {
//     internship,
//     student,
//     issuedBy,
//     issuedAt,
//     creditPoints,
//     docFileId
//   } = data;

//   // Validate required fields
//   if (!internship || !student) {
//     throw new AppError(
//       "Internship and student are required",
//       400
//     );
//   }

//   validateId(internship, "Internship ID");
//   validateId(student, "Student ID");

//   if (issuedBy) {
//     validateId(issuedBy, "College ID");
//   }

//   const certificate = await Certification.create({
//     internship,
//     student,
//     issuedBy,
//     issuedAt,
//     creditPoints,
//     docFileId
//   });

//   return certificate;
// };


// // FETCH CERTIFICATES
// export const fetchCertificate = async (filters = {}) => {

//   const query = {};

//   if (filters.student) {
//     validateId(filters.student, "Student ID");
//     query.student = filters.student;
//   }

//   if (filters.internship) {
//     validateId(filters.internship, "Internship ID");
//     query.internship = filters.internship;
//   }

//   if (filters.issuedBy) {
//     validateId(filters.issuedBy, "College ID");
//     query.issuedBy = filters.issuedBy;
//   }

//   const certificates = await Certification.find(query)
//     .select("-qrCodeHash")
//     .populate("internship")
//     .populate("student")
//     .populate("issuedBy", "name code")
//     .sort({ createdAt: -1 })
//     .lean();

//   return certificates;
// };


// // UPDATE CERTIFICATE
// export const updateCertificate = async (
//   certificateId,
//   updateData
// ) => {

//   validateId(certificateId, "Certificate ID");

//   // Only allow safe fields to be updated
//   const allowedFields = [
//     "creditPoints",
//     "docFileId"
//   ];

//   const updates = {};

//   for (const field of allowedFields) {
//     if (updateData[field] !== undefined) {
//       updates[field] = updateData[field];
//     }
//   }

//   if (Object.keys(updates).length === 0) {
//     throw new AppError(
//       "No valid fields provided for update",
//       400
//     );
//   }

//   const certificate = await Certification.findByIdAndUpdate(
//     certificateId,
//     { $set: updates },
//     {
//       new: true,
//       runValidators: true
//     }
//   )
//     .select("-qrCodeHash")
//     .populate("internship")
//     .populate("student")
//     .populate("issuedBy", "name code");

//   if (!certificate) {
//     throw new AppError("Certificate not found", 404);
//   }

//   return certificate;
// };


// // DELETE CERTIFICATE
// export const deleteCertificate = async (certificateId) => {

//   validateId(certificateId, "Certificate ID");

//   const certificate = await Certification.findByIdAndDelete(
//     certificateId
//   );

//   if (!certificate) {
//     throw new AppError("Certificate not found", 404);
//   }

//   return certificate;
// };
