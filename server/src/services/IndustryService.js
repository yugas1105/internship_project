
import mongoose from "mongoose";

import { Industry } from "../models/IndustrySchema.js";
import { AppError } from "../utils/AppError.js";

const validateId = (id, fieldName) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};

// CREATE INDUSTRY
export const createIndustry = async (data) => {
  const {
    name,
    website,
    contactEmail,
    contactPerson,
    address,
    tags,
    metadata
  } = data;

  if (!name?.trim()) {
    throw new AppError("Industry name is required", 400);
  }

  if (contactPerson) {
    validateId(contactPerson, "Contact Person ID");
  }

  const industry = await Industry.create({
    name: name.trim(),
    website,
    contactEmail,
    contactPerson,
    address,
    tags,
    metadata
    // verified remains false by default
    // apiPublicKey must be managed by the backend
  });

  return industry;
};


// FETCH ALL INDUSTRIES
export const fetchIndustry = async () => {
  return await Industry.find()
    .select("-apiPublicKey")
    .populate("contactPerson", "name profileImage email")
    .sort({ createdAt: -1 })
    .lean();
};


// FETCH INDUSTRY PROFILE BY CONTACT PERSON
export const fetchProfileById = async (userId) => {
  validateId(userId, "User ID");

  const industry = await Industry.findOne({
    contactPerson: userId
  })
    .select("-apiPublicKey")
    .populate("contactPerson", "name profileImage email")
    .lean();

  if (!industry) {
    throw new AppError("Industry profile not found", 404);
  }

  return industry;
};


// UPDATE INDUSTRY
export const updateIndustry = async (industryId, updateData) => {
  validateId(industryId, "Industry ID");

  const allowedFields = [
    "name",
    "website",
    "contactEmail",
    "address",
    "tags",
    "metadata",
    "verificationDocs"
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      updates[field] = updateData[field];
    }
  }

  if (updates.name !== undefined) {
    if (typeof updates.name !== "string" || !updates.name.trim()) {
      throw new AppError("Industry name cannot be empty", 400);
    }

    updates.name = updates.name.trim();
  }

  if (Object.keys(updates).length === 0) {
    throw new AppError("No valid fields provided for update", 400);
  }

  const industry = await Industry.findByIdAndUpdate(
    industryId,
    { $set: updates },
    {
      new: true,
      runValidators: true
    }
  )
    .select("-apiPublicKey")
    .populate("contactPerson", "name profileImage email");

  if (!industry) {
    throw new AppError("Industry not found", 404);
  }

  return industry;
};


// DELETE INDUSTRY
export const deleteIndustry = async (industryId) => {
  validateId(industryId, "Industry ID");

  const industry = await Industry.findByIdAndDelete(industryId);

  if (!industry) {
    throw new AppError("Industry not found", 404);
  }

  return industry;
};
