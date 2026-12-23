
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { LogbookEntry } from "../models/LogbookEntrySchema.js";
import { Student } from "../models/StudentSchema.js";
import { Internship } from "../models/InternshipSchema.js";

import { AppError } from "../utils/AppError.js";

const validateId = (id, fieldName = "ID") => {
  if (!id || !isObjectId(id)) {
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
const DAY_MS = 24 * 60 * 60 * 1000;

// Total hours already logged for this internship+student on the same calendar day (UTC).
const hoursLoggedOnDay = async (internship, student, date, excludeId) => {
  const dayStart = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayEnd = new Date(dayStart.getTime() + DAY_MS);
  const query = { internship, student, date: { $gte: dayStart, $lt: dayEnd } };
  if (excludeId) query._id = { $ne: excludeId };
  const entries = await LogbookEntry.find(query).select("hours").lean();
  return entries.reduce((sum, e) => sum + (e.hours || 0), 0);
};

const assertNotFuture = (date) => {
  // one day of slack for time-zone differences
  if (date.getTime() > Date.now() + DAY_MS) {
    throw new AppError("Logbook date cannot be in the future", 400);
  }
};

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

  assertNotFuture(parsedDate);

  const internshipDoc = await Internship.findById(internship);

  if (!internshipDoc) {
    throw new AppError("Internship not found", 404);
  }

  if (internshipDoc.student.toString() !== student) {
    throw new AppError("This student is not part of the internship", 403);
  }

  const newHours = hours === undefined ? 0 : validateHours(hours);

  const alreadyLogged = await hoursLoggedOnDay(internship, student, parsedDate);

  if (alreadyLogged + newHours > 24) {
    throw new AppError(
      `Total hours for this day would be ${alreadyLogged + newHours} (maximum is 24)`,
      400
    );
  }

  const entry = await LogbookEntry.create({
    internship,
    student,
    date: parsedDate,
    hours: newHours,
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

  if (Object.keys(updateData).length === 0) {
    throw new AppError("No valid fields provided for update", 400);
  }

  const existingEntry = await LogbookEntry.findById(entryId);

  if (!existingEntry) {
    throw new AppError("Logbook entry not found", 404);
  }

  if (updateData.date !== undefined) assertNotFuture(updateData.date);

  if (updateData.date !== undefined || updateData.hours !== undefined) {
    const day = updateData.date ?? existingEntry.date;
    const hrs = updateData.hours ?? existingEntry.hours;
    const others = await hoursLoggedOnDay(existingEntry.internship, existingEntry.student, day, existingEntry._id);
    if (others + hrs > 24) {
      throw new AppError(`Total hours for this day would be ${others + hrs} (maximum is 24)`, 400);
    }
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


// REVIEW (approve) A LOGBOOK ENTRY - supervisor / faculty
export const reviewLogbookEntry = async (entryId, data = {}) => {
  validateId(entryId, "logbookEntryId");

  const { approved, supervisorComments, facultyComments } = data;
  const updates = {};

  if (approved !== undefined) {
    if (typeof approved !== "boolean") {
      throw new AppError("approved must be true or false", 400);
    }
    updates.approved = approved;
  }

  for (const [key, value] of [["supervisorComments", supervisorComments], ["facultyComments", facultyComments]]) {
    if (value !== undefined) {
      if (typeof value !== "string") throw new AppError(`${key} must be text`, 400);
      updates[key] = value;
    }
  }

  if (Object.keys(updates).length === 0) {
    throw new AppError("Provide approved, supervisorComments or facultyComments", 400);
  }

  const entry = await LogbookEntry.findByIdAndUpdate(
    entryId,
    { $set: updates },
    { new: true, runValidators: true }
  );

  if (!entry) {
    throw new AppError("Logbook entry not found", 404);
  }

  return entry;
};

// import mongoose from "mongoose";

// import { LogbookEntry } from "../models/LogbookEntrySchema.js";
// import { Student } from "../models/StudentSchema.js";

// import { AppError } from "../utils/AppError.js";

// const validateId = (id, fieldName = "ID") => {
//   if (!id || !mongoose.Types.ObjectId.isValid(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };

// const validateHours = (hours) => {
//   const value = Number(hours);

//   if (!Number.isFinite(value) || value < 0 || value > 24) {
//     throw new AppError("Hours must be between 0 and 24", 400);
//   }

//   return value;
// };

// // CREATE LOGBOOK ENTRY
// export const createLogbookEntry = async (data) => {
//   const {
//     internship,
//     student,
//     date,
//     hours,
//     tasks,
//     geoLocation,
//     submissionMethod
//   } = data;

//   if (!internship || !student || !date) {
//     throw new AppError(
//       "Internship, student and date are required",
//       400
//     );
//   }

//   validateId(internship, "internship ID");
//   validateId(student, "student ID");

//   const studentExists = await Student.findOne({
//     _id: student,
//     softDeleted: { $ne: true }
//   });

//   if (!studentExists) {
//     throw new AppError("Student not found", 404);
//   }

//   const parsedDate = new Date(date);

//   if (Number.isNaN(parsedDate.getTime())) {
//     throw new AppError("Invalid logbook date", 400);
//   }

//   const entry = await LogbookEntry.create({
//     internship,
//     student,
//     date: parsedDate,
//     hours: hours === undefined ? 0 : validateHours(hours),
//     tasks: tasks || [],
//     geoLocation,
//     submissionMethod: submissionMethod || "mobile"
//   });

//   return entry;
// };

// // FETCH LOGBOOK ENTRIES
// export const fetchLogbookEntry = async (filters = {}) => {
//   const query = {};

//   if (filters.student) {
//     validateId(filters.student, "student ID");
//     query.student = filters.student;
//   }

//   if (filters.internship) {
//     validateId(filters.internship, "internship ID");
//     query.internship = filters.internship;
//   }

//   if (filters.approved !== undefined) {
//     if (!["true", "false", true, false].includes(filters.approved)) {
//       throw new AppError("Invalid approved filter", 400);
//     }

//     query.approved = filters.approved === true || filters.approved === "true";
//   }

//   return LogbookEntry.find(query)
//     .populate({
//       path: "student",
//       select: "enrollmentNumber program year department",
//       populate: {
//         path: "user",
//         select: "name email profileImage"
//       }
//     })
//     .populate("internship")
//     .sort({ date: -1 });
// };

// // UPDATE LOGBOOK ENTRY
// export const updateLogbookEntry = async (entryId, data) => {
//   validateId(entryId, "logbookEntryId");

//   const allowedFields = [
//     "date",
//     "hours",
//     "tasks",
//     "geoLocation",
//     "submissionMethod"
//   ];

//   const updateData = {};

//   for (const field of allowedFields) {
//     if (data[field] !== undefined) {
//       updateData[field] = data[field];
//     }
//   }

//   if (updateData.date !== undefined) {
//     updateData.date = new Date(updateData.date);

//     if (Number.isNaN(updateData.date.getTime())) {
//       throw new AppError("Invalid logbook date", 400);
//     }
//   }

//   if (updateData.hours !== undefined) {
//     updateData.hours = validateHours(updateData.hours);
//   }

//   const entry = await LogbookEntry.findByIdAndUpdate(
//     entryId,
//     { $set: updateData },
//     {
//       new: true,
//       runValidators: true
//     }
//   );

//   if (!entry) {
//     throw new AppError("Logbook entry not found", 404);
//   }

//   return entry;
// };

// // DELETE LOGBOOK ENTRY
// export const deleteLogbookEntry = async (entryId) => {
//   validateId(entryId, "logbookEntryId");

//   const entry = await LogbookEntry.findByIdAndDelete(entryId);

//   if (!entry) {
//     throw new AppError("Logbook entry not found", 404);
//   }

//   return entry;
// };
