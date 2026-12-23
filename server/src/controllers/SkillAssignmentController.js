
import * as skillAssignmentService from "../services/SkillAssignmentService.js";
import { sendResponse } from "../utils/response.js";


// CREATE SKILL ASSIGNMENT
export const createSkillAssignment = async (req, res) => {
  const assignment =
    await skillAssignmentService.createSkillAssignment(req.body);

  return sendResponse(
    res,
    201,
    "Skill assignment created successfully",
    assignment
  );
};


// FETCH ALL SKILL ASSIGNMENTS
export const fetchSkillAssignment = async (req, res) => {
  const assignments =
    await skillAssignmentService.fetchSkillAssignment(req.query);

  return sendResponse(
    res,
    200,
    "Skill assignments fetched successfully",
    assignments
  );
};


// FETCH ASSIGNMENTS BY STUDENT
export const fetchSkillAssignmentByStudent = async (req, res) => {
  const { studentId } = req.body;

  const assignments =
    await skillAssignmentService.fetchSkillAssignmentByStudent(
      studentId
    );

  return sendResponse(
    res,
    200,
    "Student assignments fetched successfully",
    assignments
  );
};


// UPDATE SKILL ASSIGNMENT
export const updateSkillAssignment = async (req, res) => {
  const { assignmentId, ...updateData } = req.body;

  const assignment =
    await skillAssignmentService.updateSkillAssignment(
      assignmentId,
      updateData
    );

  return sendResponse(
    res,
    200,
    "Skill assignment updated successfully",
    assignment
  );
};


// DELETE SKILL ASSIGNMENT
export const deleteSkillAssignment = async (req, res) => {
  const { assignmentId } = req.body;

  const assignment =
    await skillAssignmentService.deleteSkillAssignment(
      assignmentId
    );

  return sendResponse(
    res,
    200,
    "Skill assignment deleted successfully",
    assignment
  );
};

// import * as skillAssignmentService from "../services/SkillAssignmentService.js";
// import { sendResponse } from "../utils/response.js";


// // CREATE SKILL ASSIGNMENT
// export const createSkillAssignment = async (req, res) => {
//   const assignment =
//     await skillAssignmentService.createSkillAssignment(req.body);

//   return sendResponse(
//     res,
//     201,
//     "Skill assignment created successfully",
//     assignment
//   );
// };


// // FETCH ALL SKILL ASSIGNMENTS
// export const fetchSkillAssignment = async (req, res) => {
//   const assignments =
//     await skillAssignmentService.fetchSkillAssignment(req.query);

//   return sendResponse(
//     res,
//     200,
//     "Skill assignments fetched successfully",
//     assignments
//   );
// };


// // FETCH ASSIGNMENTS BY STUDENT
// export const fetchSkillAssignmentByStudent = async (req, res) => {
//   const { studentId } = req.body;

//   const assignments =
//     await skillAssignmentService.fetchSkillAssignmentByStudent(
//       studentId
//     );

//   return sendResponse(
//     res,
//     200,
//     "Student assignments fetched successfully",
//     assignments
//   );
// };


// // UPDATE SKILL ASSIGNMENT
// export const updateSkillAssignment = async (req, res) => {
//   const { assignmentId, ...updateData } = req.body;

//   const assignment =
//     await skillAssignmentService.updateSkillAssignment(
//       assignmentId,
//       updateData
//     );

//   return sendResponse(
//     res,
//     200,
//     "Skill assignment updated successfully",
//     assignment
//   );
// };


// // DELETE SKILL ASSIGNMENT
// export const deleteSkillAssignment = async (req, res) => {
//   const { assignmentId } = req.body;

//   const assignment =
//     await skillAssignmentService.deleteSkillAssignment(
//       assignmentId
//     );

//   return sendResponse(
//     res,
//     200,
//     "Skill assignment deleted successfully",
//     assignment
//   );
// };
