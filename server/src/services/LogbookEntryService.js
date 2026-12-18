
import mongoose from "mongoose";

import { LogbookEntry } from "../models/LogbookEntrySchema.js";
import { Student } from "../models/StudentSchema.js";

import { AppError } from "../utils/AppError.js";

const validateId = (id, fieldName = "ID") => {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};

const validateHours = (hours) => {
  const value = Number(hours);

  if (!Number.isFinite(value) || value < 0 || value > 24) {
    throw new AppError("Hours must be between 0 and 24", 400);
  }

  return value;
};

// CREATE LOGBOOK ENTRY
export const createLogbookEntry = async (data) => {
  const {
    internship,
    student,
    date,
    hours,
    tasks,
    geoLocation,
    submissionMethod
  } = data;

  if (!internship || !student || !date) {
    throw new AppError(
      "Internship, student and date are required",
      400
    );
  }

  validateId(internship, "internship ID");
  validateId(student, "student ID");

  const studentExists = await Student.findOne({
    _id: student,
    softDeleted: { $ne: true }
  });

  if (!studentExists) {
    throw new AppError("Student not found", 404);
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    throw new AppError("Invalid logbook date", 400);
  }

  const entry = await LogbookEntry.create({
    internship,
    student,
    date: parsedDate,
    hours: hours === undefined ? 0 : validateHours(hours),
    tasks: tasks || [],
    geoLocation,
    submissionMethod: submissionMethod || "mobile"
  });

  return entry;
};

// FETCH LOGBOOK ENTRIES
export const fetchLogbookEntry = async (filters = {}) => {
  const query = {};

  if (filters.student) {
    validateId(filters.student, "student ID");
    query.student = filters.student;
  }

  if (filters.internship) {
    validateId(filters.internship, "internship ID");
    query.internship = filters.internship;
  }

  if (filters.approved !== undefined) {
    if (!["true", "false", true, false].includes(filters.approved)) {
      throw new AppError("Invalid approved filter", 400);
    }

    query.approved = filters.approved === true || filters.approved === "true";
  }

  return LogbookEntry.find(query)
    .populate({
      path: "student",
      select: "enrollmentNumber program year department",
      populate: {
        path: "user",
        select: "name email profileImage"
      }
    })
    .populate("internship")
    .sort({ date: -1 });
};

// UPDATE LOGBOOK ENTRY
export const updateLogbookEntry = async (entryId, data) => {
  validateId(entryId, "logbookEntryId");

  const allowedFields = [
    "date",
    "hours",
    "tasks",
    "geoLocation",
    "submissionMethod"
  ];

  const updateData = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  if (updateData.date !== undefined) {
    updateData.date = new Date(updateData.date);

    if (Number.isNaN(updateData.date.getTime())) {
      throw new AppError("Invalid logbook date", 400);
    }
  }

  if (updateData.hours !== undefined) {
    updateData.hours = validateHours(updateData.hours);
  }

  const entry = await LogbookEntry.findByIdAndUpdate(
    entryId,
    { $set: updateData },
    {
      new: true,
      runValidators: true
    }
  );

  if (!entry) {
    throw new AppError("Logbook entry not found", 404);
  }

  return entry;
};

// DELETE LOGBOOK ENTRY
export const deleteLogbookEntry = async (entryId) => {
  validateId(entryId, "logbookEntryId");

  const entry = await LogbookEntry.findByIdAndDelete(entryId);

  if (!entry) {
    throw new AppError("Logbook entry not found", 404);
  }

  return entry;
};
