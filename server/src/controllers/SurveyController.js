  
import * as surveyService from "../services/SurveyService.js";
import { sendResponse } from "../utils/response.js";


// CREATE SURVEY
export const createSurvey = async (req, res) => {
  const result = await surveyService.createSurvey(req.body);

  return sendResponse(
    res,
    201,
    "Survey created successfully",
    result
  );
};


// FETCH SURVEYS
export const fetchSurvey = async (req, res) => {
  const result = await surveyService.fetchSurvey(req.query);

  return sendResponse(
    res,
    200,
    "Surveys fetched successfully",
    result
  );
};


// UPDATE SURVEY
export const updateSurvey = async (req, res) => {
  const { surveyId } = req.body;

  const result = await surveyService.updateSurvey(
    surveyId,
    req.body
  );

  return sendResponse(
    res,
    200,
    "Survey updated successfully",
    result
  );
};


// DELETE SURVEY
export const deleteSurvey = async (req, res) => {
  const { surveyId } = req.body;

  const result = await surveyService.deleteSurvey(surveyId);

  return sendResponse(
    res,
    200,
    "Survey deleted successfully",
    result
  );
};

export const submitSurveyResponse = async (req, res) => {
  const { surveyId, userId, answers } = req.body;
  const result = await surveyService.submitSurveyResponse(surveyId, userId, answers);
  return sendResponse(res, 201, "Survey response submitted successfully", result);
};

// import * as surveyService from "../services/SurveyService.js";
// import { sendResponse } from "../utils/response.js";


// // CREATE SURVEY
// export const createSurvey = async (req, res) => {
//   const result = await surveyService.createSurvey(req.body);

//   return sendResponse(
//     res,
//     201,
//     "Survey created successfully",
//     result
//   );
// };


// // FETCH SURVEYS
// export const fetchSurvey = async (req, res) => {
//   const result = await surveyService.fetchSurvey(req.query);

//   return sendResponse(
//     res,
//     200,
//     "Surveys fetched successfully",
//     result
//   );
// };


// // UPDATE SURVEY
// export const updateSurvey = async (req, res) => {
//   const { surveyId } = req.body;

//   const result = await surveyService.updateSurvey(
//     surveyId,
//     req.body
//   );

//   return sendResponse(
//     res,
//     200,
//     "Survey updated successfully",
//     result
//   );
// };


// // DELETE SURVEY
// export const deleteSurvey = async (req, res) => {
//   const { surveyId } = req.body;

//   const result = await surveyService.deleteSurvey(surveyId);

//   return sendResponse(
//     res,
//     200,
//     "Survey deleted successfully",
//     result
//   );
// };
