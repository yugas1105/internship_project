
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { Industry } from "../models/IndustrySchema.js";
import { User } from "../models/UserSchema.js";
import { AppError } from "../utils/AppError.js";

const validateId = (id, fieldName) => {
  if (!isObjectId(id)) {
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

  if (typeof name !== "string" || !name.trim()) {
    throw new AppError("Industry name is required", 400);
  }

  if (contactPerson) {
    validateId(contactPerson, "Contact Person ID");

    const contactUser = await User.findOne({
      _id: contactPerson,
      softDeleted: { $ne: true },
    });

    if (!contactUser) {
      throw new AppError("Contact person user not found", 404);
    }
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

  // The request key is called industryId, but older clients send the contact
  // person's user id. Accept both.
  const industry = await Industry.findOne({
    $or: [{ contactPerson: userId }, { _id: userId }]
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


// VERIFY / UN-VERIFY INDUSTRY (e.g. by a govt user)
export const updateIndustryVerification = async (industryId, verified) => {
  validateId(industryId, "Industry ID");

  if (typeof verified !== "boolean") {
    throw new AppError("verified must be true or false", 400);
  }

  const industry = await Industry.findByIdAndUpdate(
    industryId,
    { $set: { verified } },
    { new: true }
  )
    .select("-apiPublicKey")
    .populate("contactPerson", "name profileImage email");

  if (!industry) {
    throw new AppError("Industry not found", 404);
  }

  return industry;
};

// import mongoose from "mongoose";

// import { Industry } from "../models/IndustrySchema.js";
// import { AppError } from "../utils/AppError.js";

// const validateId = (id, fieldName) => {
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };

// // CREATE INDUSTRY
// export const createIndustry = async (data) => {
//   const {
//     name,
//     website,
//     contactEmail,
//     contactPerson,
//     address,
//     tags,
//     metadata
//   } = data;

//   if (!name?.trim()) {
//     throw new AppError("Industry name is required", 400);
//   }

//   if (contactPerson) {
//     validateId(contactPerson, "Contact Person ID");
//   }

//   const industry = await Industry.create({
//     name: name.trim(),
//     website,
//     contactEmail,
//     contactPerson,
//     address,
//     tags,
//     metadata
//     // verified remains false by default
//     // apiPublicKey must be managed by the backend
//   });

//   return industry;
// };


// // FETCH ALL INDUSTRIES
// export const fetchIndustry = async () => {
//   return await Industry.find()
//     .select("-apiPublicKey")
//     .populate("contactPerson", "name profileImage email")
//     .sort({ createdAt: -1 })
//     .lean();
// };


// // FETCH INDUSTRY PROFILE BY CONTACT PERSON
// export const fetchProfileById = async (userId) => {
//   validateId(userId, "User ID");

//   const industry = await Industry.findOne({
//     contactPerson: userId
//   })
//     .select("-apiPublicKey")
//     .populate("contactPerson", "name profileImage email")
//     .lean();

//   if (!industry) {
//     throw new AppError("Industry profile not found", 404);
//   }

//   return industry;
// };


// // UPDATE INDUSTRY
// export const updateIndustry = async (industryId, updateData) => {
//   validateId(industryId, "Industry ID");

//   const allowedFields = [
//     "name",
//     "website",
//     "contactEmail",
//     "address",
//     "tags",
//     "metadata",
//     "verificationDocs"
//   ];

//   const updates = {};

//   for (const field of allowedFields) {
//     if (updateData[field] !== undefined) {
//       updates[field] = updateData[field];
//     }
//   }

//   if (updates.name !== undefined) {
//     if (typeof updates.name !== "string" || !updates.name.trim()) {
//       throw new AppError("Industry name cannot be empty", 400);
//     }

//     updates.name = updates.name.trim();
//   }

//   if (Object.keys(updates).length === 0) {
//     throw new AppError("No valid fields provided for update", 400);
//   }

//   const industry = await Industry.findByIdAndUpdate(
//     industryId,
//     { $set: updates },
//     {
//       new: true,
//       runValidators: true
//     }
//   )
//     .select("-apiPublicKey")
//     .populate("contactPerson", "name profileImage email");

//   if (!industry) {
//     throw new AppError("Industry not found", 404);
//   }

//   return industry;
// };


// // DELETE INDUSTRY
// export const deleteIndustry = async (industryId) => {
//   validateId(industryId, "Industry ID");

//   const industry = await Industry.findByIdAndDelete(industryId);

//   if (!industry) {
//     throw new AppError("Industry not found", 404);
//   }

//   return industry;
// };
