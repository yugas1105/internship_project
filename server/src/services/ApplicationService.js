
import mongoose from "mongoose";

import { Application } from "../models/ApplicationSchema.js";
import { Student } from "../models/StudentSchema.js";

import { AppError } from "../utils/AppError.js";

const validateId = (id, fieldName = "ID") => {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};

// CREATE APPLICATION
export const createApplication = async (data) => {
  const {
    student,
    posting,
    resumeFileId,
    coverLetter
  } = data;

  if (!student || !posting) {
    throw new AppError("Student and posting are required", 400);
  }

  validateId(student, "student ID");
  validateId(posting, "posting ID");

  const studentExists = await Student.findOne({
    _id: student,
    softDeleted: { $ne: true }
  });

  if (!studentExists) {
    throw new AppError("Student not found", 404);
  }

  const application = await Application.create({
    student,
    posting,
    resumeFileId,
    coverLetter
  });

  return application;
};

// FETCH APPLICATIONS
export const fetchApplication = async (filters = {}) => {
  const query = {};

  if (filters.student) {
    validateId(filters.student, "student ID");
    query.student = filters.student;
  }

  if (filters.posting) {
    validateId(filters.posting, "posting ID");
    query.posting = filters.posting;
  }

  if (filters.status) {
    const allowedStatuses = [
      "applied",
      "faculty_shortlisted",
      "company_shortlisted",
      "interview",
      "offered",
      "accepted",
      "rejected",
      "withdrawn"
    ];

    if (!allowedStatuses.includes(filters.status)) {
      throw new AppError("Invalid application status", 400);
    }

    query.status = filters.status;
  }

  return Application.find(query)
    .populate({
      path: "student",
      populate: {
        path: "user",
        select: "name email phone profileImage"
      }
    })
    .populate("posting")
    .sort({ createdAt: -1 });
};

// UPDATE APPLICATION
export const updateApplication = async (applicationId, data) => {
  validateId(applicationId, "applicationId");

  const allowedFields = [
    "resumeFileId",
    "coverLetter"
  ];

  const updateData = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  const application = await Application.findByIdAndUpdate(
    applicationId,
    { $set: updateData },
    {
      new: true,
      runValidators: true
    }
  );

  if (!application) {
    throw new AppError("Application not found", 404);
  }

  return application;
};

// DELETE APPLICATION
export const deleteApplication = async (applicationId) => {
  validateId(applicationId, "applicationId");

  const application = await Application.findByIdAndDelete(applicationId);

  if (!application) {
    throw new AppError("Application not found", 404);
  }

  return application;
};
