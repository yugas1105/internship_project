
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { Survey } from "../models/SurveySchema.js";
import { AppError } from "../utils/AppError.js";
import { User } from "../models/UserSchema.js";
import { USER_ROLES } from "../utils/validate.js";

// Accepts question objects, or plain strings (older clients) which are converted to text questions.
const normalizeQuestions = (questions) => {
  if (!Array.isArray(questions) || questions.length === 0) {
    throw new AppError("At least one survey question is required", 400);
  }

  return questions.map((q, index) => {
    if (typeof q === "string") {
      if (!q.trim()) throw new AppError("Survey question cannot be empty", 400);
      return { qid: `q${index + 1}`, type: "text", question: q.trim(), options: [], required: false };
    }

    if (!q || typeof q !== "object" || typeof q.question !== "string" || !q.question.trim()) {
      throw new AppError("Every survey question needs a 'question' text", 400);
    }

    if (q.options !== undefined && (!Array.isArray(q.options) || !q.options.every((o) => typeof o === "string"))) {
      throw new AppError("Question options must be an array of text", 400);
    }

    return {
      qid: typeof q.qid === "string" && q.qid ? q.qid : `q${index + 1}`,
      type: typeof q.type === "string" && q.type ? q.type : "text",
      question: q.question.trim(),
      options: q.options || [],
      required: q.required === true,
    };
  });
};

const validateTargetRoles = (targetRoles) => {
  if (targetRoles === undefined) return [];
  if (!Array.isArray(targetRoles) || !targetRoles.every((r) => USER_ROLES.includes(r))) {
    throw new AppError(`targetRoles must be an array of: ${USER_ROLES.join(", ")}`, 400);
  }
  return targetRoles;
};


// Validate MongoDB ID
const validateId = (id) => {
  if (!id || !isObjectId(id)) {
    throw new AppError("Invalid survey ID", 400);
  }
}


// 1. CREATE SURVEY
export const createSurvey = async (data) => {
  const {
    title,
    description,
    targetRoles,
    questions,
    published,
  } = data;

  if (typeof title !== "string" || !title.trim()) {
    throw new AppError("Survey title is required", 400);
  }

  const cleanQuestions = normalizeQuestions(questions);
  const cleanRoles = validateTargetRoles(targetRoles);

  if (published !== undefined && typeof published !== "boolean") {
    throw new AppError("published must be true or false", 400);
  }

  const survey = await Survey.create({
    title: title.trim(),
    description,
    targetRoles: cleanRoles,
    questions: cleanQuestions,
    published: published ?? false,
    responses: [],
  });

  return survey;
};


// 2. FETCH SURVEYS
export const fetchSurvey = async (filters = {}) => {
  const query = {};

  if (filters.published !== undefined) {
    if (!["true", "false"].includes(filters.published)) {
      throw new AppError(
        "Published must be true or false",
        400
      );
    }

    query.published = filters.published === "true";
  }

  if (filters.targetRole) {
    query.targetRoles = filters.targetRole;
  }

  const surveys = await Survey.find(query)
    .sort({ createdAt: -1 })
    .lean();

  return surveys;
};


// 3. UPDATE SURVEY
export const updateSurvey = async (surveyId, updateData) => {
  validateId(surveyId);

  const allowedFields = [
    "title",
    "description",
    "targetRoles",
    "questions",
    "published",
  ];

  const filteredData = {};

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(updateData, field)) {
      filteredData[field] = updateData[field];
    }
  }

  if (Object.keys(filteredData).length === 0) {
    throw new AppError(
      "No valid fields provided for update",
      400
    );
  }

  if (
    filteredData.title !== undefined &&
    (typeof filteredData.title !== "string" || !filteredData.title.trim())
  ) {
    throw new AppError("Survey title cannot be empty", 400);
  }

  if (filteredData.title !== undefined) {
    filteredData.title = filteredData.title.trim();
  }

  if (filteredData.questions !== undefined) {
    filteredData.questions = normalizeQuestions(filteredData.questions);
  }

  if (filteredData.targetRoles !== undefined) {
    filteredData.targetRoles = validateTargetRoles(filteredData.targetRoles);
  }

  if (filteredData.published !== undefined && typeof filteredData.published !== "boolean") {
    throw new AppError("published must be true or false", 400);
  }

  const updatedSurvey = await Survey.findByIdAndUpdate(
    surveyId,
    {
      $set: filteredData,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!updatedSurvey) {
    throw new AppError("Survey not found", 404);
  }

  return updatedSurvey;
};


// 4. DELETE SURVEY
export const deleteSurvey = async (surveyId) => {
  validateId(surveyId);

  const deletedSurvey = await Survey.findByIdAndDelete(
    surveyId
  );

  if (!deletedSurvey) {
    throw new AppError("Survey not found", 404);
  }

  return {
    surveyId: deletedSurvey._id,
    message: "Survey deleted successfully",
  };
};


// SUBMIT A SURVEY RESPONSE (one per user)
export const submitSurveyResponse = async (surveyId, userId, answers) => {
  validateId(surveyId);

  if (!userId || !isObjectId(userId)) {
    throw new AppError("Invalid user ID", 400);
  }

  if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
    throw new AppError("answers must be an object keyed by question id (qid)", 400);
  }

  const survey = await Survey.findById(surveyId);

  if (!survey) {
    throw new AppError("Survey not found", 404);
  }

  if (!survey.published) {
    throw new AppError("This survey is not open for responses", 400);
  }

  const user = await User.findOne({ _id: userId, softDeleted: { $ne: true } });

  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (survey.targetRoles.length && !survey.targetRoles.includes(user.role)) {
    throw new AppError("This survey is not meant for your role", 403);
  }

  for (const q of survey.questions) {
    const a = answers[q.qid];
    if (q.required && (a === undefined || a === null || a === "")) {
      throw new AppError(`Question '${q.qid}' is required`, 400);
    }
  }

  const updated = await Survey.findOneAndUpdate(
    { _id: surveyId, "responses.userId": { $ne: userId } },
    { $push: { responses: { userId, answers, submittedAt: new Date() } } },
    { new: true }
  );

  if (!updated) {
    throw new AppError("You have already responded to this survey", 409);
  }

  return { surveyId: updated._id, userId, responses: updated.responses.length };
};

// import mongoose from "mongoose";

// import { Survey } from "../models/SurveySchema.js";
// import { AppError } from "../utils/AppError.js";


// // Validate MongoDB ID
// const validateId = (id) => {
//   if (!id || !mongoose.isValidObjectId(id)) {
//     throw new AppError("Invalid survey ID", 400);
//   }
// }


// // 1. CREATE SURVEY
// export const createSurvey = async (data) => {
//   const {
//     title,
//     description,
//     targetRoles,
//     questions,
//     published,
//   } = data;

//   if (!title?.trim()) {
//     throw new AppError("Survey title is required", 400);
//   }

//   if (!Array.isArray(questions) || questions.length === 0) {
//     throw new AppError(
//       "At least one survey question is required",
//       400
//     );
//   }

//   const survey = await Survey.create({
//     title: title.trim(),
//     description,
//     targetRoles: targetRoles || [],
//     questions,
//     published: published ?? false,
//     responses: [],
//   });

//   return survey;
// };


// // 2. FETCH SURVEYS
// export const fetchSurvey = async (filters = {}) => {
//   const query = {};

//   if (filters.published !== undefined) {
//     if (!["true", "false"].includes(filters.published)) {
//       throw new AppError(
//         "Published must be true or false",
//         400
//       );
//     }

//     query.published = filters.published === "true";
//   }

//   if (filters.targetRole) {
//     query.targetRoles = filters.targetRole;
//   }

//   const surveys = await Survey.find(query)
//     .sort({ createdAt: -1 })
//     .lean();

//   return surveys;
// };


// // 3. UPDATE SURVEY
// export const updateSurvey = async (surveyId, updateData) => {
//   validateId(surveyId);

//   const allowedFields = [
//     "title",
//     "description",
//     "targetRoles",
//     "questions",
//     "published",
//   ];

//   const filteredData = {};

//   for (const field of allowedFields) {
//     if (Object.prototype.hasOwnProperty.call(updateData, field)) {
//       filteredData[field] = updateData[field];
//     }
//   }

//   if (Object.keys(filteredData).length === 0) {
//     throw new AppError(
//       "No valid fields provided for update",
//       400
//     );
//   }

//   if (
//     filteredData.title !== undefined &&
//     !filteredData.title.trim()
//   ) {
//     throw new AppError("Survey title cannot be empty", 400);
//   }

//   if (
//     filteredData.questions !== undefined &&
//     (
//       !Array.isArray(filteredData.questions) ||
//       filteredData.questions.length === 0
//     )
//   ) {
//     throw new AppError(
//       "Survey must contain at least one question",
//       400
//     );
//   }

//   const updatedSurvey = await Survey.findByIdAndUpdate(
//     surveyId,
//     {
//       $set: filteredData,
//     },
//     {
//       new: true,
//       runValidators: true,
//     }
//   );

//   if (!updatedSurvey) {
//     throw new AppError("Survey not found", 404);
//   }

//   return updatedSurvey;
// };


// // 4. DELETE SURVEY
// export const deleteSurvey = async (surveyId) => {
//   validateId(surveyId);

//   const deletedSurvey = await Survey.findByIdAndDelete(
//     surveyId
//   );

//   if (!deletedSurvey) {
//     throw new AppError("Survey not found", 404);
//   }

//   return {
//     surveyId: deletedSurvey._id,
//     message: "Survey deleted successfully",
//   };
// };
