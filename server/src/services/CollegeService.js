
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";
import { College } from "../models/CollegeSchema.js";
import { AppError } from "../utils/AppError.js";

const validateId = (id, fieldName = "ID") => {
  if (!id || !isObjectId(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};


// 1. CREATE COLLEGE
export const createCollege = async (data) => {
  const {
    name,
    code,
    address,
    district,
    state,
    contactEmail,
    contactPhone,
    facultyContacts,
    metadata,
  } = data;

  if (
    typeof name !== "string" ||
    typeof code !== "string" ||
    !name.trim() ||
    !code.trim()
  ) {
    throw new AppError(
      "College name and code are required",
      400
    );
  }

  if (facultyContacts !== undefined) {
    if (!Array.isArray(facultyContacts) || !facultyContacts.every(isObjectId)) {
      throw new AppError("facultyContacts must be an array of valid user IDs", 400);
    }
  }

  const existingCollege = await College.findOne({
    code: code.trim().toUpperCase(),
  });

  if (existingCollege) {
    throw new AppError("College code already exists", 409);
  }

  const college = await College.create({
    name: name.trim(),
    code: code.trim().toUpperCase(),
    address,
    district,
    state,
    contactEmail,
    contactPhone,
    facultyContacts: facultyContacts || [],
    metadata,
  });

  return college;
};


// 2. FETCH COLLEGES
export const fetchCollege = async () => {
  return College.find()
    .populate("facultyContacts", "name email role")
    .sort({ createdAt: -1 })
    .lean();
};


// 3. FETCH COLLEGE PROFILE BY FACULTY ID
export const fetchProfileById = async (facultyId) => {
  validateId(facultyId, "faculty ID");

  const college = await College.findOne({
    facultyContacts: facultyId,
  }).populate("facultyContacts", "name email role");

  if (!college) {
    throw new AppError(
      "No college found for this faculty",
      404
    );
  }

  return college;
};


// 4. UPDATE COLLEGE
export const updateCollege = async (collegeId, data) => {
  validateId(collegeId, "college ID");

  const allowedFields = [
    "name",
    "address",
    "district",
    "state",
    "contactEmail",
    "contactPhone",
    "metadata",
  ];

  const updateData = {};

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(data, field)) {
      updateData[field] = data[field];
    }
  }

  if (Object.keys(updateData).length === 0) {
    throw new AppError(
      "No valid fields provided for update",
      400
    );
  }

  if (
    updateData.name !== undefined &&
    (typeof updateData.name !== "string" || !updateData.name.trim())
  ) {
    throw new AppError(
      "College name cannot be empty",
      400
    );
  }

  const college = await College.findByIdAndUpdate(
    collegeId,
    { $set: updateData },
    {
      new: true,
      runValidators: true,
    }
  ).populate("facultyContacts", "name email role");

  if (!college) {
    throw new AppError("College not found", 404);
  }

  return college;
};


// 5. DELETE COLLEGE
export const deleteCollege = async (collegeId) => {
  validateId(collegeId, "college ID");

  const college = await College.findByIdAndDelete(collegeId);

  if (!college) {
    throw new AppError("College not found", 404);
  }

  return {
    collegeId: college._id,
    message: "College deleted successfully",
  };
};

// 6. APPROVE / UN-APPROVE COLLEGE (e.g. by a govt user)
export const updateCollegeApproval = async (collegeId, approved) => {
  validateId(collegeId, "college ID");

  if (typeof approved !== "boolean") {
    throw new AppError("approved must be true or false", 400);
  }

  const college = await College.findByIdAndUpdate(
    collegeId,
    { $set: { approved } },
    { new: true }
  );

  if (!college) {
    throw new AppError("College not found", 404);
  }

  return college;
};

// import mongoose from "mongoose";
// import { College } from "../models/CollegeSchema.js";
// import { AppError } from "../utils/AppError.js";

// const validateId = (id, fieldName = "ID") => {
//   if (!id || !mongoose.isValidObjectId(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };


// // 1. CREATE COLLEGE
// export const createCollege = async (data) => {
//   const {
//     name,
//     code,
//     address,
//     district,
//     state,
//     contactEmail,
//     contactPhone,
//     facultyContacts,
//     metadata,
//   } = data;

//   if (!name?.trim() || !code?.trim()) {
//     throw new AppError(
//       "College name and code are required",
//       400
//     );
//   }

//   const existingCollege = await College.findOne({
//     code: code.trim().toUpperCase(),
//   });

//   if (existingCollege) {
//     throw new AppError("College code already exists", 409);
//   }

//   const college = await College.create({
//     name: name.trim(),
//     code: code.trim().toUpperCase(),
//     address,
//     district,
//     state,
//     contactEmail,
//     contactPhone,
//     facultyContacts: facultyContacts || [],
//     metadata,
//   });

//   return college;
// };


// // 2. FETCH COLLEGES
// export const fetchCollege = async () => {
//   return College.find()
//     .populate("facultyContacts", "name email role")
//     .sort({ createdAt: -1 })
//     .lean();
// };


// // 3. FETCH COLLEGE PROFILE BY FACULTY ID
// export const fetchProfileById = async (facultyId) => {
//   validateId(facultyId, "faculty ID");

//   const college = await College.findOne({
//     facultyContacts: facultyId,
//   }).populate("facultyContacts", "name email role");

//   if (!college) {
//     throw new AppError(
//       "No college found for this faculty",
//       404
//     );
//   }

//   return college;
// };


// // 4. UPDATE COLLEGE
// export const updateCollege = async (collegeId, data) => {
//   validateId(collegeId, "college ID");

//   const allowedFields = [
//     "name",
//     "address",
//     "district",
//     "state",
//     "contactEmail",
//     "contactPhone",
//     "metadata",
//   ];

//   const updateData = {};

//   for (const field of allowedFields) {
//     if (Object.prototype.hasOwnProperty.call(data, field)) {
//       updateData[field] = data[field];
//     }
//   }

//   if (Object.keys(updateData).length === 0) {
//     throw new AppError(
//       "No valid fields provided for update",
//       400
//     );
//   }

//   if (
//     updateData.name !== undefined &&
//     !updateData.name.trim()
//   ) {
//     throw new AppError(
//       "College name cannot be empty",
//       400
//     );
//   }

//   const college = await College.findByIdAndUpdate(
//     collegeId,
//     { $set: updateData },
//     {
//       new: true,
//       runValidators: true,
//     }
//   ).populate("facultyContacts", "name email role");

//   if (!college) {
//     throw new AppError("College not found", 404);
//   }

//   return college;
// };


// // 5. DELETE COLLEGE
// export const deleteCollege = async (collegeId) => {
//   validateId(collegeId, "college ID");

//   const college = await College.findByIdAndDelete(collegeId);

//   if (!college) {
//     throw new AppError("College not found", 404);
//   }

//   return {
//     collegeId: college._id,
//     message: "College deleted successfully",
//   };
// };