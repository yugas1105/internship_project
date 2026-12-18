
import mongoose from "mongoose";

import { Survey } from "../models/SurveySchema.js";
import { AppError } from "../utils/AppError.js";


// Validate MongoDB ID
const validateId = (id) => {
  if (!id || !mongoose.isValidObjectId(id)) {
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

  if (!title?.trim()) {
    throw new AppError("Survey title is required", 400);
  }

  if (!Array.isArray(questions) || questions.length === 0) {
    throw new AppError(
      "At least one survey question is required",
      400
    );
  }

  const survey = await Survey.create({
    title: title.trim(),
    description,
    targetRoles: targetRoles || [],
    questions,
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
    !filteredData.title.trim()
  ) {
    throw new AppError("Survey title cannot be empty", 400);
  }

  if (
    filteredData.questions !== undefined &&
    (
      !Array.isArray(filteredData.questions) ||
      filteredData.questions.length === 0
    )
  ) {
    throw new AppError(
      "Survey must contain at least one question",
      400
    );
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
