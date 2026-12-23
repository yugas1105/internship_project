
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { SkillModule } from "../models/SkillModuleSchema.js";
import { AppError } from "../utils/AppError.js";
import { assertNonNegativeNumber } from "../utils/validate.js";

const MODULE_LEVELS = ["intro", "intermediate", "advanced"];

const validateAssessments = (assessments) => {
  if (assessments === undefined) return;
  if (!Array.isArray(assessments)) {
    throw new AppError("assessments must be an array", 400);
  }
  for (const q of assessments) {
    if (!q || typeof q !== "object" || typeof q.questionDescription !== "string") {
      throw new AppError("Every assessment needs a questionDescription", 400);
    }
    if (q.maxMarks !== undefined) assertNonNegativeNumber(q.maxMarks, "maxMarks");
  }
};

const validateLevel = (level) => {
  if (level !== undefined && !MODULE_LEVELS.includes(level)) {
    throw new AppError(`level must be one of: ${MODULE_LEVELS.join(", ")}`, 400);
  }
};

const validateId = (id, fieldName) => {
  if (!isObjectId(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};

// CREATE SKILL MODULE
export const createSkillModule = async (data) => {
  const {
    title,
    description,
    tags,
    estimatedMinutes,
    level,
    author,
    college,
    content,
    assessments,
    published
  } = data;

  if (typeof title !== "string" || !title.trim()) {
    throw new AppError("Skill module title is required", 400);
  }

  validateLevel(level);
  validateAssessments(assessments);

  if (author) validateId(author, "Author ID");
  if (college) validateId(college, "College ID");

  if (
    estimatedMinutes !== undefined &&
    (!Number.isFinite(Number(estimatedMinutes)) ||
      Number(estimatedMinutes) < 0)
  ) {
    throw new AppError("Invalid estimated minutes", 400);
  }

  const skillModule = await SkillModule.create({
    title: title.trim(),
    description,
    tags,
    estimatedMinutes,
    level,
    author,
    college,
    content,
    assessments,
    published
  });

  return skillModule;
};


// FETCH ALL SKILL MODULES
export const fetchSkillModule = async (filters = {}) => {
  const query = {};

  if (filters.author) {
    validateId(filters.author, "Author ID");
    query.author = filters.author;
  }

  if (filters.college) {
    validateId(filters.college, "College ID");
    query.college = filters.college;
  }

  if (filters.level) {
    query.level = filters.level;
  }

  if (filters.published !== undefined) {
    if (!["true", "false"].includes(filters.published)) {
      throw new AppError("Invalid published filter", 400);
    }

    query.published = filters.published === "true";
  }

  const modules = await SkillModule.find(query)
    .populate("author", "name email role")
    .populate("college", "name code")
    .sort({ createdAt: -1 })
    .lean();

  return modules;
};


// FETCH MODULES BY FACULTY
export const fetchSkillModulesByFaculty = async (facultyId) => {
  validateId(facultyId, "Faculty ID");

  const modules = await SkillModule.find({
    author: facultyId
  })
    .populate("author", "name email role")
    .populate("college", "name code")
    .sort({ createdAt: -1 })
    .lean();

  return modules;
};


// UPDATE SKILL MODULE
export const updateSkillModule = async (
  moduleId,
  updateData
) => {
  validateId(moduleId, "Skill Module ID");

  const allowedFields = [
    "title",
    "description",
    "tags",
    "estimatedMinutes",
    "level",
    "content",
    "assessments",
    "published"
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      updates[field] = updateData[field];
    }
  }

  if (updates.title !== undefined) {
    if (typeof updates.title !== "string" || !updates.title.trim()) {
      throw new AppError("Title cannot be empty", 400);
    }

    updates.title = updates.title.trim();
  }

  if (
    updates.estimatedMinutes !== undefined &&
    (!Number.isFinite(Number(updates.estimatedMinutes)) ||
      Number(updates.estimatedMinutes) < 0)
  ) {
    throw new AppError("Invalid estimated minutes", 400);
  }

  if (Object.keys(updates).length === 0) {
    throw new AppError("No valid fields provided for update", 400);
  }

  validateLevel(updates.level);
  validateAssessments(updates.assessments);

  const skillModule = await SkillModule.findByIdAndUpdate(
    moduleId,
    { $set: updates },
    {
      new: true,
      runValidators: true
    }
  )
    .populate("author", "name email role")
    .populate("college", "name code");

  if (!skillModule) {
    throw new AppError("Skill module not found", 404);
  }

  return skillModule;
};


// DELETE SKILL MODULE
export const deleteSkillModule = async (moduleId) => {
  validateId(moduleId, "Skill Module ID");

  const skillModule = await SkillModule.findByIdAndDelete(moduleId);

  if (!skillModule) {
    throw new AppError("Skill module not found", 404);
  }

  return skillModule;
};

// import mongoose from "mongoose";

// import { SkillModule } from "../models/SkillModuleSchema.js";
// import { AppError } from "../utils/AppError.js";

// const validateId = (id, fieldName) => {
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };

// // CREATE SKILL MODULE
// export const createSkillModule = async (data) => {
//   const {
//     title,
//     description,
//     tags,
//     estimatedMinutes,
//     level,
//     author,
//     college,
//     content,
//     assessments,
//     published
//   } = data;

//   if (!title?.trim()) {
//     throw new AppError("Skill module title is required", 400);
//   }

//   if (author) validateId(author, "Author ID");
//   if (college) validateId(college, "College ID");

//   if (
//     estimatedMinutes !== undefined &&
//     (!Number.isFinite(Number(estimatedMinutes)) ||
//       Number(estimatedMinutes) < 0)
//   ) {
//     throw new AppError("Invalid estimated minutes", 400);
//   }

//   const skillModule = await SkillModule.create({
//     title: title.trim(),
//     description,
//     tags,
//     estimatedMinutes,
//     level,
//     author,
//     college,
//     content,
//     assessments,
//     published
//   });

//   return skillModule;
// };


// // FETCH ALL SKILL MODULES
// export const fetchSkillModule = async (filters = {}) => {
//   const query = {};

//   if (filters.author) {
//     validateId(filters.author, "Author ID");
//     query.author = filters.author;
//   }

//   if (filters.college) {
//     validateId(filters.college, "College ID");
//     query.college = filters.college;
//   }

//   if (filters.level) {
//     query.level = filters.level;
//   }

//   if (filters.published !== undefined) {
//     if (!["true", "false"].includes(filters.published)) {
//       throw new AppError("Invalid published filter", 400);
//     }

//     query.published = filters.published === "true";
//   }

//   const modules = await SkillModule.find(query)
//     .populate("author", "name email role")
//     .populate("college", "name code")
//     .sort({ createdAt: -1 })
//     .lean();

//   return modules;
// };


// // FETCH MODULES BY FACULTY
// export const fetchSkillModulesByFaculty = async (facultyId) => {
//   validateId(facultyId, "Faculty ID");

//   const modules = await SkillModule.find({
//     author: facultyId
//   })
//     .populate("author", "name email role")
//     .populate("college", "name code")
//     .sort({ createdAt: -1 })
//     .lean();

//   return modules;
// };


// // UPDATE SKILL MODULE
// export const updateSkillModule = async (
//   moduleId,
//   updateData
// ) => {
//   validateId(moduleId, "Skill Module ID");

//   const allowedFields = [
//     "title",
//     "description",
//     "tags",
//     "estimatedMinutes",
//     "level",
//     "content",
//     "assessments",
//     "published"
//   ];

//   const updates = {};

//   for (const field of allowedFields) {
//     if (updateData[field] !== undefined) {
//       updates[field] = updateData[field];
//     }
//   }

//   if (updates.title !== undefined) {
//     if (typeof updates.title !== "string" || !updates.title.trim()) {
//       throw new AppError("Title cannot be empty", 400);
//     }

//     updates.title = updates.title.trim();
//   }

//   if (
//     updates.estimatedMinutes !== undefined &&
//     (!Number.isFinite(Number(updates.estimatedMinutes)) ||
//       Number(updates.estimatedMinutes) < 0)
//   ) {
//     throw new AppError("Invalid estimated minutes", 400);
//   }

//   if (Object.keys(updates).length === 0) {
//     throw new AppError("No valid fields provided for update", 400);
//   }

//   const skillModule = await SkillModule.findByIdAndUpdate(
//     moduleId,
//     { $set: updates },
//     {
//       new: true,
//       runValidators: true
//     }
//   )
//     .populate("author", "name email role")
//     .populate("college", "name code");

//   if (!skillModule) {
//     throw new AppError("Skill module not found", 404);
//   }

//   return skillModule;
// };


// // DELETE SKILL MODULE
// export const deleteSkillModule = async (moduleId) => {
//   validateId(moduleId, "Skill Module ID");

//   const skillModule = await SkillModule.findByIdAndDelete(moduleId);

//   if (!skillModule) {
//     throw new AppError("Skill module not found", 404);
//   }

//   return skillModule;
// };
