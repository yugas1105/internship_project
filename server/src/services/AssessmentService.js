
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { Assessment } from "../models/AssessmentSchema.js";
import { AppError } from "../utils/AppError.js";
import { Internship } from "../models/InternshipSchema.js";
import { User } from "../models/UserSchema.js";

const validateId = (id, fieldName) => {
  if (!isObjectId(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};

const allowedRoles = ["faculty", "company", "external"];

// Validate assessment scores and calculate totals
const validateAndCalculateScores = (scores) => {
  if (!Array.isArray(scores) || scores.length === 0) {
    throw new AppError("At least one scoring criterion is required", 400);
  }

  let total = 0;
  let obtainedTotal = 0;

  const validatedScores = scores.map((score) => {
    if (!score || typeof score.criterion !== "string" || !score.criterion.trim()) {
      throw new AppError("Every score must have a criterion", 400);
    }

    const max = Number(score.max);
    const obtained = Number(score.obtained);

    if (
      !Number.isFinite(max) ||
      !Number.isFinite(obtained) ||
      max < 0 ||
      obtained < 0 ||
      obtained > max
    ) {
      throw new AppError(
        "Invalid score: obtained marks must be between 0 and maximum marks",
        400
      );
    }

    total += max;
    obtainedTotal += obtained;

    return {
      criterion: score.criterion.trim(),
      max,
      obtained
    };
  });

  return {
    scores: validatedScores,
    total,
    obtainedTotal
  };
};


// CREATE ASSESSMENT
export const createAssessment = async (data) => {
  const {
    internship,
    assessor,
    role,
    scores,
    remarks
  } = data;

  if (!internship || !assessor) {
    throw new AppError(
      "Internship and assessor are required",
      400
    );
  }

  validateId(internship, "Internship ID");
  validateId(assessor, "Assessor User ID");

  if (role && !allowedRoles.includes(role)) {
    throw new AppError("Invalid assessor role", 400);
  }

  const internshipDoc = await Internship.findById(internship);

  if (!internshipDoc) {
    throw new AppError("Internship not found", 404);
  }

  const assessorUser = await User.findOne({
    _id: assessor,
    softDeleted: { $ne: true }
  });

  if (!assessorUser) {
    throw new AppError("Assessor user not found", 404);
  }

  const roleMatches = {
    faculty: ["faculty", "college"],
    company: ["industry"],
    external: ["faculty", "college", "industry", "govt"]
  };

  const permittedUserRoles = role ? roleMatches[role] : roleMatches.external;

  if (!permittedUserRoles.includes(assessorUser.role)) {
    throw new AppError(
      `A user with role '${assessorUser.role}' cannot assess as '${role || "assessor"}'`,
      403
    );
  }

  const calculated = scores !== undefined
    ? validateAndCalculateScores(scores)
    : { scores: [], total: 0, obtainedTotal: 0 };

  const assessment = await Assessment.create({
    internship,
    assessor,
    role,
    scores: calculated.scores,
    total: calculated.total,
    obtainedTotal: calculated.obtainedTotal,
    remarks
  });

  return assessment;
};


// FETCH ALL ASSESSMENTS
export const fetchAssessment = async (filters = {}) => {
  const query = {};

  if (filters.internship) {
    validateId(filters.internship, "Internship ID");
    query.internship = filters.internship;
  }

  if (filters.assessor) {
    validateId(filters.assessor, "Assessor User ID");
    query.assessor = filters.assessor;
  }

  if (filters.role) {
    if (!allowedRoles.includes(filters.role)) {
      throw new AppError("Invalid assessor role", 400);
    }

    query.role = filters.role;
  }

  return await Assessment.find(query)
    .populate("internship")
    .populate("assessor", "name email role")
    .sort({ createdAt: -1 })
    .lean();
};


// UPDATE ASSESSMENT
export const updateAssessment = async (
  assessmentId,
  updateData
) => {
  validateId(assessmentId, "Assessment ID");

  const allowedFields = ["scores", "remarks"];
  const updates = {};

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      updates[field] = updateData[field];
    }
  }

  if (updates.scores !== undefined) {
    const calculated = validateAndCalculateScores(updates.scores);

    updates.scores = calculated.scores;
    updates.total = calculated.total;
    updates.obtainedTotal = calculated.obtainedTotal;
  }

  if (updates.remarks !== undefined &&
      typeof updates.remarks !== "string") {
    throw new AppError("Remarks must be text", 400);
  }

  if (Object.keys(updates).length === 0) {
    throw new AppError("No valid fields provided for update", 400);
  }

  const assessment = await Assessment.findByIdAndUpdate(
    assessmentId,
    { $set: updates },
    {
      new: true,
      runValidators: true
    }
  )
    .populate("internship")
    .populate("assessor", "name email role");

  if (!assessment) {
    throw new AppError("Assessment not found", 404);
  }

  return assessment;
};


// DELETE ASSESSMENT
export const deleteAssessment = async (assessmentId) => {
  validateId(assessmentId, "Assessment ID");

  const assessment = await Assessment.findByIdAndDelete(assessmentId);

  if (!assessment) {
    throw new AppError("Assessment not found", 404);
  }

  return assessment;
};

// import mongoose from "mongoose";

// import { Assessment } from "../models/AssessmentSchema.js";
// import { AppError } from "../utils/AppError.js";

// const validateId = (id, fieldName) => {
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };

// const allowedRoles = ["faculty", "company", "external"];

// // Validate assessment scores and calculate totals
// const validateAndCalculateScores = (scores) => {
//   if (!Array.isArray(scores) || scores.length === 0) {
//     throw new AppError("At least one scoring criterion is required", 400);
//   }

//   let total = 0;
//   let obtainedTotal = 0;

//   const validatedScores = scores.map((score) => {
//     if (!score.criterion?.trim()) {
//       throw new AppError("Every score must have a criterion", 400);
//     }

//     const max = Number(score.max);
//     const obtained = Number(score.obtained);

//     if (
//       !Number.isFinite(max) ||
//       !Number.isFinite(obtained) ||
//       max < 0 ||
//       obtained < 0 ||
//       obtained > max
//     ) {
//       throw new AppError(
//         "Invalid score: obtained marks must be between 0 and maximum marks",
//         400
//       );
//     }

//     total += max;
//     obtainedTotal += obtained;

//     return {
//       criterion: score.criterion.trim(),
//       max,
//       obtained
//     };
//   });

//   return {
//     scores: validatedScores,
//     total,
//     obtainedTotal
//   };
// };


// // CREATE ASSESSMENT
// export const createAssessment = async (data) => {
//   const {
//     internship,
//     assessor,
//     role,
//     scores,
//     remarks
//   } = data;

//   if (!internship || !assessor) {
//     throw new AppError(
//       "Internship and assessor are required",
//       400
//     );
//   }

//   validateId(internship, "Internship ID");
//   validateId(assessor, "Assessor User ID");

//   if (role && !allowedRoles.includes(role)) {
//     throw new AppError("Invalid assessor role", 400);
//   }

//   const calculated = scores !== undefined
//     ? validateAndCalculateScores(scores)
//     : { scores: [], total: 0, obtainedTotal: 0 };

//   const assessment = await Assessment.create({
//     internship,
//     assessor,
//     role,
//     scores: calculated.scores,
//     total: calculated.total,
//     remarks
//   });

//   return assessment;
// };


// // FETCH ALL ASSESSMENTS
// export const fetchAssessment = async (filters = {}) => {
//   const query = {};

//   if (filters.internship) {
//     validateId(filters.internship, "Internship ID");
//     query.internship = filters.internship;
//   }

//   if (filters.assessor) {
//     validateId(filters.assessor, "Assessor User ID");
//     query.assessor = filters.assessor;
//   }

//   if (filters.role) {
//     if (!allowedRoles.includes(filters.role)) {
//       throw new AppError("Invalid assessor role", 400);
//     }

//     query.role = filters.role;
//   }

//   return await Assessment.find(query)
//     .populate("internship")
//     .populate("assessor", "name email role")
//     .sort({ createdAt: -1 })
//     .lean();
// };


// // UPDATE ASSESSMENT
// export const updateAssessment = async (
//   assessmentId,
//   updateData
// ) => {
//   validateId(assessmentId, "Assessment ID");

//   const allowedFields = ["scores", "remarks"];
//   const updates = {};

//   for (const field of allowedFields) {
//     if (updateData[field] !== undefined) {
//       updates[field] = updateData[field];
//     }
//   }

//   if (updates.scores !== undefined) {
//     const calculated = validateAndCalculateScores(updates.scores);

//     updates.scores = calculated.scores;
//     updates.total = calculated.total;
//   }

//   if (updates.remarks !== undefined &&
//       typeof updates.remarks !== "string") {
//     throw new AppError("Remarks must be text", 400);
//   }

//   if (Object.keys(updates).length === 0) {
//     throw new AppError("No valid fields provided for update", 400);
//   }

//   const assessment = await Assessment.findByIdAndUpdate(
//     assessmentId,
//     { $set: updates },
//     {
//       new: true,
//       runValidators: true
//     }
//   )
//     .populate("internship")
//     .populate("assessor", "name email role");

//   if (!assessment) {
//     throw new AppError("Assessment not found", 404);
//   }

//   return assessment;
// };


// // DELETE ASSESSMENT
// export const deleteAssessment = async (assessmentId) => {
//   validateId(assessmentId, "Assessment ID");

//   const assessment = await Assessment.findByIdAndDelete(assessmentId);

//   if (!assessment) {
//     throw new AppError("Assessment not found", 404);
//   }

//   return assessment;
// };
