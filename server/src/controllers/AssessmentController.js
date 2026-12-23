
import * as assessmentService from "../services/AssessmentService.js";
import { sendResponse } from "../utils/response.js";

// CREATE ASSESSMENT
export const createAssessment = async (req, res) => {
  const assessment = await assessmentService.createAssessment(req.body);

  return sendResponse(
    res,
    201,
    "Assessment created successfully",
    assessment
  );
};


// FETCH ALL ASSESSMENTS
export const fetchAssessment = async (req, res) => {
  const assessments = await assessmentService.fetchAssessment(req.query);

  return sendResponse(
    res,
    200,
    "Assessment details fetched successfully",
    assessments
  );
};


// UPDATE ASSESSMENT
export const updateAssessment = async (req, res) => {
  const { assessmentId, ...assessmentData } = req.body;

  const assessment = await assessmentService.updateAssessment(
    assessmentId,
    assessmentData
  );

  return sendResponse(
    res,
    200,
    "Assessment updated successfully",
    assessment
  );
};


// DELETE ASSESSMENT
export const deleteAssessment = async (req, res) => {
  const { assessmentId } = req.body;

  const assessment = await assessmentService.deleteAssessment(
    assessmentId
  );

  return sendResponse(
    res,
    200,
    "Assessment deleted successfully",
    assessment
  );
};

// import * as assessmentService from "../services/AssessmentService.js";
// import { sendResponse } from "../utils/response.js";

// // CREATE ASSESSMENT
// export const createAssessment = async (req, res) => {
//   const assessment = await assessmentService.createAssessment(req.body);

//   return sendResponse(
//     res,
//     201,
//     "Assessment created successfully",
//     assessment
//   );
// };


// // FETCH ALL ASSESSMENTS
// export const fetchAssessment = async (req, res) => {
//   const assessments = await assessmentService.fetchAssessment(req.query);

//   return sendResponse(
//     res,
//     200,
//     "Assessment details fetched successfully",
//     assessments
//   );
// };


// // UPDATE ASSESSMENT
// export const updateAssessment = async (req, res) => {
//   const { assessmentId, ...assessmentData } = req.body;

//   const assessment = await assessmentService.updateAssessment(
//     assessmentId,
//     assessmentData
//   );

//   return sendResponse(
//     res,
//     200,
//     "Assessment updated successfully",
//     assessment
//   );
// };


// // DELETE ASSESSMENT
// export const deleteAssessment = async (req, res) => {
//   const { assessmentId } = req.body;

//   const assessment = await assessmentService.deleteAssessment(
//     assessmentId
//   );

//   return sendResponse(
//     res,
//     200,
//     "Assessment deleted successfully",
//     assessment
//   );
// };
