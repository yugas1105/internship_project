
import * as skillSubmissionService from "../services/SkillSubmissionService.js";
import { sendResponse } from "../utils/response.js";

// CREATE / SAVE ANSWER
export const createSkillSubmission = async (req, res) => {
  const submission =
    await skillSubmissionService.createSkillSubmission({
      assignment: req.body.assignment,
      student: req.body.student,
      questionId: req.body.questionId,
      answer: req.body.answer
    });

  return sendResponse(
    res,
    200,
    "Answer saved successfully",
    submission
  );
};


// FETCH ALL SUBMISSIONS
export const fetchSkillSubmission = async (req, res) => {
  const submissions =
    await skillSubmissionService.fetchSkillSubmission(req.query);

  return sendResponse(
    res,
    200,
    "Submissions fetched successfully",
    submissions
  );
};


// FETCH SUBMISSIONS BY STUDENT
export const fetchSkillSubmissionByStudent = async (req, res) => {
  const { studentId } = req.body;

  const submissions =
    await skillSubmissionService.fetchSkillSubmissionByStudent(
      studentId
    );

  return sendResponse(
    res,
    200,
    "Student submissions fetched successfully",
    submissions
  );
};


// UPDATE SUBMISSION
export const updateSkillSubmission = async (req, res) => {
  const { submissionId, ...updateData } = req.body;

  const submission =
    await skillSubmissionService.updateSkillSubmission(
      submissionId,
      updateData
    );

  return sendResponse(
    res,
    200,
    "Submission updated successfully",
    submission
  );
};


// DELETE SUBMISSION
export const deleteSkillSubmission = async (req, res) => {
  const { submissionId } = req.body;

  const submission =
    await skillSubmissionService.deleteSkillSubmission(
      submissionId
    );

  return sendResponse(
    res,
    200,
    "Submission deleted successfully",
    submission
  );
};

// import * as skillSubmissionService from "../services/SkillSubmissionService.js";
// import { sendResponse } from "../utils/response.js";

// // CREATE / SAVE ANSWER
// export const createSkillSubmission = async (req, res) => {
//   const submission =
//     await skillSubmissionService.createSkillSubmission({
//       assignment: req.body.assignment,
//       student: req.body.student,
//       questionId: req.body.questionId,
//       answer: req.body.answer
//     });

//   return sendResponse(
//     res,
//     200,
//     "Answer saved successfully",
//     submission
//   );
// };


// // FETCH ALL SUBMISSIONS
// export const fetchSkillSubmission = async (req, res) => {
//   const submissions =
//     await skillSubmissionService.fetchSkillSubmission(req.query);

//   return sendResponse(
//     res,
//     200,
//     "Submissions fetched successfully",
//     submissions
//   );
// };


// // FETCH SUBMISSIONS BY STUDENT
// export const fetchSkillSubmissionByStudent = async (req, res) => {
//   const { studentId } = req.body;

//   const submissions =
//     await skillSubmissionService.fetchSkillSubmissionByStudent(
//       studentId
//     );

//   return sendResponse(
//     res,
//     200,
//     "Student submissions fetched successfully",
//     submissions
//   );
// };


// // UPDATE SUBMISSION
// export const updateSkillSubmission = async (req, res) => {
//   const { submissionId, ...updateData } = req.body;

//   const submission =
//     await skillSubmissionService.updateSkillSubmission(
//       submissionId,
//       updateData
//     );

//   return sendResponse(
//     res,
//     200,
//     "Submission updated successfully",
//     submission
//   );
// };


// // DELETE SUBMISSION
// export const deleteSkillSubmission = async (req, res) => {
//   const { submissionId } = req.body;

//   const submission =
//     await skillSubmissionService.deleteSkillSubmission(
//       submissionId
//     );

//   return sendResponse(
//     res,
//     200,
//     "Submission deleted successfully",
//     submission
//   );
// };
