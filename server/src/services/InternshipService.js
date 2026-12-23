
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { Industry } from "../models/IndustrySchema.js";
import { InternshipPosting } from "../models/InternshipPostingSchema.js";
import { Internship } from "../models/InternshipSchema.js";

import { AppError } from "../utils/AppError.js";
import { Application } from "../models/ApplicationSchema.js";
import { User } from "../models/UserSchema.js";
import {
  requireString,
  assertDateOrder,
  assertNonNegativeNumber,
  parseDateField,
} from "../utils/validate.js";

const POSTING_STATUSES = ["draft", "published", "closed", "archived"];

// Shared checks for create + update of postings. `existing` is the stored posting (update only).
const validatePostingFields = (data, existing = {}) => {
  if (data.slots !== undefined) {
    const slots = Number(data.slots);
    if (typeof data.slots === "boolean" || !Number.isInteger(slots) || slots < 1) {
      throw new AppError("slots must be a whole number of 1 or more", 400);
    }
  }
  if (data.durationWeeks !== undefined && data.durationWeeks !== null) {
    const w = Number(data.durationWeeks);
    if (typeof data.durationWeeks === "boolean" || !Number.isFinite(w) || w < 1) {
      throw new AppError("durationWeeks must be 1 or more", 400);
    }
  }
  if (data.creditPoints !== undefined && data.creditPoints !== null) {
    assertNonNegativeNumber(data.creditPoints, "creditPoints");
  }
  if (data.stipend !== undefined && data.stipend !== null) {
    if (typeof data.stipend !== "object" || Array.isArray(data.stipend)) {
      throw new AppError("stipend must be an object like { amount, currency }", 400);
    }
    if (data.stipend.amount !== undefined) assertNonNegativeNumber(data.stipend.amount, "stipend.amount");
  }
  for (const f of ["startDate", "endDate", "applicationDeadline"]) {
    if (data[f] !== undefined && data[f] !== null) parseDateField(data[f], f);
  }
  const start = data.startDate !== undefined ? data.startDate : existing.startDate;
  const end = data.endDate !== undefined ? data.endDate : existing.endDate;
  assertDateOrder(start, end);
  if (data.collegeFacing !== undefined && data.collegeFacing !== null && data.collegeFacing !== "") {
    if (!isObjectId(data.collegeFacing)) throw new AppError("Invalid collegeFacing ID", 400);
  }
  if (data.status !== undefined && !POSTING_STATUSES.includes(data.status)) {
    throw new AppError("Invalid internship status", 400);
  }
};

// CREATE INTERNSHIP POSTING
export const createInternshipPosting = async (data) => {
  const {
    companyId,
    title,
    description,
    collegeFacing,
    location,
    remote,
    slots,
    durationWeeks,
    startDate,
    endDate,
    creditPoints,
    stipend,
    applicationDeadline,
    additionalDocsRequired,
    workflow,
    status,
    tags,
  } = data;

  if (!companyId || !isObjectId(companyId)) {
    throw new AppError("Valid companyId is required", 400);
  }

  const cleanTitle = requireString(title, "Internship title is required");

  validatePostingFields(data);

  const companyExists = await Industry.findById(companyId);

  if (!companyExists) {
    throw new AppError("Company not found", 404);
  }

  const posting = await InternshipPosting.create({
    company: companyId,
    title: cleanTitle,
    description,
    collegeFacing,
    location,
    remote,
    slots,
    durationWeeks,
    startDate,
    endDate,
    creditPoints,
    stipend,
    applicationDeadline,
    additionalDocsRequired,
    workflow,
    status: status || "draft",
    tags,
  });

  return posting;
};


// FETCH ALL INTERNSHIP POSTINGS
// export const fetchInternshipPosting = async (query = {}) => {
//   const postings = await InternshipPosting.find()
//     .populate("company", "name")
//     .populate("collegeFacing", "name code")
//     .sort({ createdAt: -1 });

//   return postings;
// };


export const fetchInternshipPosting = async (query = {}) => {

  for (const key of ["page", "limit", "status", "remote", "location", "search"]) {
    if (query[key] !== undefined && typeof query[key] !== "string") {
      throw new AppError(`${key} must be a single value`, 400);
    }
  }

  // 1. PAGINATION

  const parsePositiveInteger = (value, defaultValue, field, max) => {
    if (value === undefined) return defaultValue;

    const parsed = Number(value);

    if (
      !Number.isSafeInteger(parsed) ||
      parsed < 1 ||
      parsed > max
    ) {
      throw new AppError(
        `${field} must be a positive integer (maximum ${max})`,
        400
      );
    }

    return parsed;
  };

  const page = parsePositiveInteger(
    query.page, 1, "Page", Number.MAX_SAFE_INTEGER
  );

  const limit = parsePositiveInteger(
    query.limit, 10, "Limit", 50
  );

  const skip = (page - 1) * limit;

  if (!Number.isSafeInteger(skip)) {
    throw new AppError("Invalid pagination values", 400);
  }


  // 2. FILTERING

  const filter = {};

  // Status filter
  if (query.status !== undefined) {
    const allowedStatus = [
      "draft",
      "published",
      "closed",
      "archived",
    ];

    if (!allowedStatus.includes(query.status)) {
      throw new AppError("Invalid internship status filter", 400);
    }

    filter.status = query.status;
  }


  // Remote filter
  if (query.remote !== undefined) {
    if (!["true", "false"].includes(query.remote)) {
      throw new AppError("Remote must be true or false", 400);
    }

    filter.remote = query.remote === "true";
  }


  // Location filter
  if (query.location !== undefined) {
    const location = query.location.trim();

    if (!location) {
      throw new AppError("Location cannot be empty", 400);
    }

    // Escape regex special characters
    const escapedLocation = location.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    filter.location = {
      $regex: escapedLocation,
      $options: "i",
    };
  }


  // 3. TEXT SEARCH

  if (query.search !== undefined) {
    const search = query.search.trim();

    if (!search || search.length > 100) {
      throw new AppError(
        "Search must contain 1 to 100 characters",
        400
      );
    }

    filter.$text = {
      $search: search,
    };
  }


  // 4. FETCH DATA AND TOTAL COUNT

  const [postings, totalRecords] = await Promise.all([

    InternshipPosting.find(filter)
      .populate("company", "name")
      .populate("collegeFacing", "name code")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    InternshipPosting.countDocuments(filter),

  ]);


  // 5. PAGINATION METADATA

  const totalPages = Math.ceil(totalRecords / limit);

  return {
    postings,

    pagination: {
      currentPage: page,
      limit,
      totalRecords,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
};


// FETCH POSTINGS BY COMPANY
export const fetchInternshipPostingByCompanyId = async (companyId) => {
  if (!isObjectId(companyId)) {
    throw new AppError("Valid company ID is required", 400);
  }

  const postings = await InternshipPosting.find({
    company: companyId,
  })
    .populate("company", "name")
    .populate("collegeFacing", "name code")
    .sort({ createdAt: -1 });

  return postings;
};


// UPDATE INTERNSHIP POSTING
export const updateInternshipPosting = async (id, data) => {
  if (!isObjectId(id)) {
    throw new AppError("Invalid internship posting ID", 400);
  }

  // Only allow fields that can safely be updated.
  const allowedFields = [
    "title",
    "description",
    "collegeFacing",
    "location",
    "remote",
    "slots",
    "durationWeeks",
    "startDate",
    "endDate",
    "creditPoints",
    "stipend",
    "applicationDeadline",
    "additionalDocsRequired",
    "workflow",
    "tags",
  ];

  const updateData = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  if (Object.keys(updateData).length === 0) {
    throw new AppError("No valid update fields provided", 400);
  }

  if (updateData.title !== undefined) {
    updateData.title = requireString(updateData.title, "Internship title cannot be empty");
  }

  const existingPosting = await InternshipPosting.findById(id).lean();

  if (!existingPosting) {
    throw new AppError("Internship posting not found", 404);
  }

  validatePostingFields(updateData, existingPosting);

  const posting = await InternshipPosting.findByIdAndUpdate(
    id,
    { $set: updateData },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!posting) {
    throw new AppError("Internship posting not found", 404);
  }

  return posting;
};


// UPDATE POSTING STATUS
export const updateInternshipPostingStatus = async (id, status) => {
  const allowedStatus = [
    "draft",
    "published",
    "closed",
    "archived",
  ];

  if (!isObjectId(id)) {
    throw new AppError("Invalid internship posting ID", 400);
  }

  if (!allowedStatus.includes(status)) {
    throw new AppError("Invalid internship status", 400);
  }

  const posting = await InternshipPosting.findByIdAndUpdate(
    id,
    { $set: { status } },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!posting) {
    throw new AppError("Internship posting not found", 404);
  }

  return posting;
};


// DELETE INTERNSHIP POSTING
export const deleteInternshipPosting = async (id) => {
  if (!isObjectId(id)) {
    throw new AppError("Invalid internship posting ID", 400);
  }

  const posting = await InternshipPosting.findByIdAndDelete(id);

  if (!posting) {
    throw new AppError("Internship posting not found", 404);
  }

  return posting;
};


// CREATE INTERNSHIP
export const createInternship = async (data = {}) => {
  // Only these fields may be set by the client. status / assessment / certificate*
  // are managed by the system and the update endpoint.
  const {
    application,
    facultyMentor,
    companyMentor,
    startDate,
    endDate,
    totalHoursRequired,
    creditPoints,
  } = data;

  if (!isObjectId(application)) {
    throw new AppError("Valid application ID is required", 400);
  }

  const applicationDoc = await Application.findById(application).populate("posting", "company");

  if (!applicationDoc) {
    throw new AppError("Application not found", 404);
  }

  // student / posting / company default to the application's values and must match it
  const student = data.student ?? applicationDoc.student.toString();
  const posting = data.posting ?? applicationDoc.posting?._id?.toString();
  const company = data.company ?? applicationDoc.posting?.company?.toString();

  for (const [value, name] of [[student, "student"], [posting, "posting"], [company, "company"]]) {
    if (!isObjectId(value)) throw new AppError(`Valid ${name} ID is required`, 400);
  }

  if (student !== applicationDoc.student.toString()) {
    throw new AppError("Student does not match the application", 400);
  }
  if (posting !== applicationDoc.posting?._id?.toString()) {
    throw new AppError("Posting does not match the application", 400);
  }
  if (company !== applicationDoc.posting?.company?.toString()) {
    throw new AppError("Company does not match the posting", 400);
  }

  for (const [value, name] of [[facultyMentor, "facultyMentor"], [companyMentor, "companyMentor"]]) {
    if (value !== undefined && value !== null && value !== "") {
      if (!isObjectId(value)) throw new AppError(`Invalid ${name} ID`, 400);
      const mentor = await User.findOne({ _id: value, softDeleted: { $ne: true } });
      if (!mentor) throw new AppError(`${name} user not found`, 404);
    }
  }

  const duplicate = await Internship.findOne({ application });
  if (duplicate) {
    throw new AppError("An internship already exists for this application", 409);
  }

  validateInternshipFields({ startDate, endDate, totalHoursRequired, creditPoints });

  return await Internship.create({
    application,
    student,
    posting,
    company,
    facultyMentor: facultyMentor || undefined,
    companyMentor: companyMentor || undefined,
    startDate,
    endDate,
    totalHoursRequired,
    creditPoints,
  });
};

const INTERNSHIP_STATUSES = ["onboarding", "in_progress", "paused", "completed", "terminated"];

const validateInternshipFields = (d, existing = {}) => {
  if (d.totalHoursRequired !== undefined && d.totalHoursRequired !== null) {
    assertNonNegativeNumber(d.totalHoursRequired, "totalHoursRequired");
  }
  if (d.creditPoints !== undefined && d.creditPoints !== null) {
    assertNonNegativeNumber(d.creditPoints, "creditPoints");
  }
  for (const f of ["startDate", "endDate"]) {
    if (d[f] !== undefined && d[f] !== null) parseDateField(d[f], f);
  }
  assertDateOrder(
    d.startDate !== undefined ? d.startDate : existing.startDate,
    d.endDate !== undefined ? d.endDate : existing.endDate
  );
  if (d.status !== undefined && !INTERNSHIP_STATUSES.includes(d.status)) {
    throw new AppError("Invalid internship status", 400);
  }
};


// FETCH INTERNSHIPS
export const fetchInternship = async () => {
  return await Internship.find()
    .populate("student", "-documents -resumeFileId -address -dob")
    .populate("posting")
    .populate("company")
    .sort({ createdAt: -1 });
};


// UPDATE INTERNSHIP
export const updateInternship = async (id, data) => {
  if (!isObjectId(id)) {
    throw new AppError("Invalid internship ID", 400);
  }

  const allowedFields = [
    "facultyMentor",
    "companyMentor",
    "status",
    "startDate",
    "endDate",
    "totalHoursRequired",
    "creditPoints",
    "assessment",
    "certificateIssued",
    "certificateId",
  ];

  const updateData = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  if (Object.keys(updateData).length === 0) {
    throw new AppError("No valid fields provided for update", 400);
  }

  const existingInternship = await Internship.findById(id).lean();

  if (!existingInternship) {
    throw new AppError("Internship not found", 404);
  }

  validateInternshipFields(updateData, existingInternship);

  const internship = await Internship.findByIdAndUpdate(
    id,
    { $set: updateData },
    { new: true, runValidators: true }
  );

  if (!internship) {
    throw new AppError("Internship not found", 404);
  }

  return internship;
};


// DELETE INTERNSHIP
export const deleteInternship = async (id) => {
  if (!isObjectId(id)) {
    throw new AppError("Invalid internship ID", 400);
  }

  const internship = await Internship.findByIdAndDelete(id);

  if (!internship) {
    throw new AppError("Internship not found", 404);
  }

  return internship;
};

// import mongoose from "mongoose";

// import { Industry } from "../models/IndustrySchema.js";
// import { InternshipPosting } from "../models/InternshipPostingSchema.js";
// import { Internship } from "../models/InternshipSchema.js";

// import { AppError } from "../utils/AppError.js";

// // CREATE INTERNSHIP POSTING
// export const createInternshipPosting = async (data) => {
//   const {
//     companyId,
//     title,
//     description,
//     collegeFacing,
//     location,
//     remote,
//     slots,
//     durationWeeks,
//     startDate,
//     endDate,
//     creditPoints,
//     stipend,
//     applicationDeadline,
//     additionalDocsRequired,
//     workflow,
//     status,
//     tags,
//   } = data;

//   if (!companyId || !mongoose.isValidObjectId(companyId)) {
//     throw new AppError("Valid companyId is required", 400);
//   }

//   if (!title?.trim()) {
//     throw new AppError("Internship title is required", 400);
//   }

//   const companyExists = await Industry.findById(companyId);

//   if (!companyExists) {
//     throw new AppError("Company not found", 404);
//   }

//   const posting = await InternshipPosting.create({
//     company: companyId,
//     title,
//     description,
//     collegeFacing,
//     location,
//     remote,
//     slots,
//     durationWeeks,
//     startDate,
//     endDate,
//     creditPoints,
//     stipend,
//     applicationDeadline,
//     additionalDocsRequired,
//     workflow,
//     status: status || "draft",
//     tags,
//   });

//   return posting;
// };


// // FETCH ALL INTERNSHIP POSTINGS
// // export const fetchInternshipPosting = async (query = {}) => {
// //   const postings = await InternshipPosting.find()
// //     .populate("company", "name")
// //     .populate("collegeFacing", "name code")
// //     .sort({ createdAt: -1 });

// //   return postings;
// // };


// export const fetchInternshipPosting = async (query = {}) => {

//   // 1. PAGINATION

//   const parsePositiveInteger = (value, defaultValue, field, max) => {
//     if (value === undefined) return defaultValue;

//     const parsed = Number(value);

//     if (
//       !Number.isSafeInteger(parsed) ||
//       parsed < 1 ||
//       parsed > max
//     ) {
//       throw new AppError(
//         `${field} must be a positive integer (maximum ${max})`,
//         400
//       );
//     }

//     return parsed;
//   };

//   const page = parsePositiveInteger(
//     query.page, 1, "Page", Number.MAX_SAFE_INTEGER
//   );

//   const limit = parsePositiveInteger(
//     query.limit, 10, "Limit", 50
//   );

//   const skip = (page - 1) * limit;

//   if (!Number.isSafeInteger(skip)) {
//     throw new AppError("Invalid pagination values", 400);
//   }


//   // 2. FILTERING

//   const filter = {};

//   // Status filter
//   if (query.status !== undefined) {
//     const allowedStatus = [
//       "draft",
//       "published",
//       "closed",
//       "archived",
//     ];

//     if (!allowedStatus.includes(query.status)) {
//       throw new AppError("Invalid internship status filter", 400);
//     }

//     filter.status = query.status;
//   }


//   // Remote filter
//   if (query.remote !== undefined) {
//     if (!["true", "false"].includes(query.remote)) {
//       throw new AppError("Remote must be true or false", 400);
//     }

//     filter.remote = query.remote === "true";
//   }


//   // Location filter
//   if (query.location !== undefined) {
//     const location = query.location.trim();

//     if (!location) {
//       throw new AppError("Location cannot be empty", 400);
//     }

//     // Escape regex special characters
//     const escapedLocation = location.replace(
//       /[.*+?^${}()|[\]\\]/g,
//       "\\$&"
//     );

//     filter.location = {
//       $regex: escapedLocation,
//       $options: "i",
//     };
//   }


//   // 3. TEXT SEARCH

//   if (query.search !== undefined) {
//     const search = query.search.trim();

//     if (!search || search.length > 100) {
//       throw new AppError(
//         "Search must contain 1 to 100 characters",
//         400
//       );
//     }

//     filter.$text = {
//       $search: search,
//     };
//   }


//   // 4. FETCH DATA AND TOTAL COUNT

//   const [postings, totalRecords] = await Promise.all([

//     InternshipPosting.find(filter)
//       .populate("company", "name")
//       .populate("collegeFacing", "name code")
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(limit),

//     InternshipPosting.countDocuments(filter),

//   ]);


//   // 5. PAGINATION METADATA

//   const totalPages = Math.ceil(totalRecords / limit);

//   return {
//     postings,

//     pagination: {
//       currentPage: page,
//       limit,
//       totalRecords,
//       totalPages,
//       hasNextPage: page < totalPages,
//       hasPreviousPage: page > 1,
//     },
//   };
// };


// // FETCH POSTINGS BY COMPANY
// export const fetchInternshipPostingByCompanyId = async (companyId) => {
//   if (!mongoose.isValidObjectId(companyId)) {
//     throw new AppError("Valid company ID is required", 400);
//   }

//   const postings = await InternshipPosting.find({
//     company: companyId,
//   })
//     .populate("company", "name")
//     .populate("collegeFacing", "name code")
//     .sort({ createdAt: -1 });

//   return postings;
// };


// // UPDATE INTERNSHIP POSTING
// export const updateInternshipPosting = async (id, data) => {
//   if (!mongoose.isValidObjectId(id)) {
//     throw new AppError("Invalid internship posting ID", 400);
//   }

//   // Only allow fields that can safely be updated.
//   const allowedFields = [
//     "title",
//     "description",
//     "collegeFacing",
//     "location",
//     "remote",
//     "slots",
//     "durationWeeks",
//     "startDate",
//     "endDate",
//     "creditPoints",
//     "stipend",
//     "applicationDeadline",
//     "additionalDocsRequired",
//     "workflow",
//     "tags",
//   ];

//   const updateData = {};

//   for (const field of allowedFields) {
//     if (data[field] !== undefined) {
//       updateData[field] = data[field];
//     }
//   }

//   if (Object.keys(updateData).length === 0) {
//     throw new AppError("No valid update fields provided", 400);
//   }

//   const posting = await InternshipPosting.findByIdAndUpdate(
//     id,
//     { $set: updateData },
//     {
//       new: true,
//       runValidators: true,
//     }
//   );

//   if (!posting) {
//     throw new AppError("Internship posting not found", 404);
//   }

//   return posting;
// };


// // UPDATE POSTING STATUS
// export const updateInternshipPostingStatus = async (id, status) => {
//   const allowedStatus = [
//     "draft",
//     "published",
//     "closed",
//     "archived",
//   ];

//   if (!mongoose.isValidObjectId(id)) {
//     throw new AppError("Invalid internship posting ID", 400);
//   }

//   if (!allowedStatus.includes(status)) {
//     throw new AppError("Invalid internship status", 400);
//   }

//   const posting = await InternshipPosting.findByIdAndUpdate(
//     id,
//     { $set: { status } },
//     {
//       new: true,
//       runValidators: true,
//     }
//   );

//   if (!posting) {
//     throw new AppError("Internship posting not found", 404);
//   }

//   return posting;
// };


// // DELETE INTERNSHIP POSTING
// export const deleteInternshipPosting = async (id) => {
//   if (!mongoose.isValidObjectId(id)) {
//     throw new AppError("Invalid internship posting ID", 400);
//   }

//   const posting = await InternshipPosting.findByIdAndDelete(id);

//   if (!posting) {
//     throw new AppError("Internship posting not found", 404);
//   }

//   return posting;
// };


// // CREATE INTERNSHIP
// export const createInternship = async (data) => {
//   return await Internship.create(data);
// };


// // FETCH INTERNSHIPS
// export const fetchInternship = async () => {
//   return await Internship.find()
//     .populate("student")
//     .populate("posting")
//     .populate("company")
//     .sort({ createdAt: -1 });
// };


// // UPDATE INTERNSHIP
// export const updateInternship = async (id, data) => {
//   if (!mongoose.isValidObjectId(id)) {
//     throw new AppError("Invalid internship ID", 400);
//   }

//   const allowedFields = [
//     "facultyMentor",
//     "companyMentor",
//     "status",
//     "startDate",
//     "endDate",
//     "totalHoursRequired",
//     "creditPoints",
//     "assessment",
//     "certificateIssued",
//     "certificateId",
//   ];

//   const updateData = {};

//   for (const field of allowedFields) {
//     if (data[field] !== undefined) {
//       updateData[field] = data[field];
//     }
//   }

//   const internship = await Internship.findByIdAndUpdate(
//     id,
//     { $set: updateData },
//     { new: true, runValidators: true }
//   );

//   if (!internship) {
//     throw new AppError("Internship not found", 404);
//   }

//   return internship;
// };


// // DELETE INTERNSHIP
// export const deleteInternship = async (id) => {
//   if (!mongoose.isValidObjectId(id)) {
//     throw new AppError("Invalid internship ID", 400);
//   }

//   const internship = await Internship.findByIdAndDelete(id);

//   if (!internship) {
//     throw new AppError("Internship not found", 404);
//   }

//   return internship;
// };
