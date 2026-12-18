
import mongoose from "mongoose";

import { Industry } from "../models/IndustrySchema.js";
import { InternshipPosting } from "../models/InternshipPostingSchema.js";
import { Internship } from "../models/InternshipSchema.js";

import { AppError } from "../utils/AppError.js";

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

  if (!companyId || !mongoose.isValidObjectId(companyId)) {
    throw new AppError("Valid companyId is required", 400);
  }

  if (!title?.trim()) {
    throw new AppError("Internship title is required", 400);
  }

  const companyExists = await Industry.findById(companyId);

  if (!companyExists) {
    throw new AppError("Company not found", 404);
  }

  const posting = await InternshipPosting.create({
    company: companyId,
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
  if (!mongoose.isValidObjectId(companyId)) {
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
  if (!mongoose.isValidObjectId(id)) {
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

  if (!mongoose.isValidObjectId(id)) {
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
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError("Invalid internship posting ID", 400);
  }

  const posting = await InternshipPosting.findByIdAndDelete(id);

  if (!posting) {
    throw new AppError("Internship posting not found", 404);
  }

  return posting;
};


// CREATE INTERNSHIP
export const createInternship = async (data) => {
  return await Internship.create(data);
};


// FETCH INTERNSHIPS
export const fetchInternship = async () => {
  return await Internship.find()
    .populate("student")
    .populate("posting")
    .populate("company")
    .sort({ createdAt: -1 });
};


// UPDATE INTERNSHIP
export const updateInternship = async (id, data) => {
  if (!mongoose.isValidObjectId(id)) {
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
  if (!mongoose.isValidObjectId(id)) {
    throw new AppError("Invalid internship ID", 400);
  }

  const internship = await Internship.findByIdAndDelete(id);

  if (!internship) {
    throw new AppError("Internship not found", 404);
  }

  return internship;
};
