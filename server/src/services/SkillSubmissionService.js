
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { SkillSubmission } from "../models/SkillSubmissionSchema.js";
import { SkillAssignment } from "../models/SkillAssignmentSchema.js";
import { AppError } from "../utils/AppError.js";


const validateId = (id, fieldName) => {
  if (!isObjectId(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};

// CREATE OR UPDATE STUDENT ANSWER
export const createSkillSubmission = async ({
  assignment,
  student,
  questionId,
  answer
}) => {

  // 1. Validate IDs
  validateId(assignment, "Assignment ID");
  validateId(student, "Student User ID");
  validateId(questionId, "Question ID");

  // 2. Find assignment belonging to this student
  const assignmentData = await SkillAssignment.findOne({
    _id: assignment,
    student
  }).populate("skillModule");

  if (!assignmentData) {
    throw new AppError(
      "Assignment not found or does not belong to this student",
      404
    );
  }

  if (!assignmentData.skillModule) {
    throw new AppError("Skill module not found", 404);
  }

  if (assignmentData.status === "evaluated") {
    throw new AppError("This assignment has already been evaluated", 400);
  }

  // 3. Verify question belongs to assigned module
  const assessments = assignmentData.skillModule.assessments || [];

  const validQuestion = assessments.find(
    (question) => question._id.toString() === questionId.toString()
  );

  if (!validQuestion) {
    throw new AppError(
      "Question does not belong to the assigned skill module",
      400
    );
  }

  // 4. Find existing submission or create one
  let submission = await SkillSubmission.findOne({
    assignment,
    student
  });

  if (!submission) {
    submission = new SkillSubmission({
      assignment,
      student,
      responses: []
    });
  }

  if (submission.isSubmitted) {
    throw new AppError(
      "This submission has already been submitted",
      400
    );
  }

  // 5. Save or update answer
  const existingResponse = submission.responses.find(
    (response) =>
      response.questionId?.toString() === questionId.toString()
  );

  if (existingResponse) {
    existingResponse.answer = answer;
    existingResponse.isResponse = true;
  } else {
    submission.responses.push({
      questionId,
      answer,
      isResponse: true
    });
  }

  // 6. Check whether all assessment questions are answered
  const answeredQuestionIds = new Set(
    submission.responses
      .filter((response) => response.isResponse)
      .map((response) => response.questionId.toString())
  );

  const allQuestionsAnswered =
    assessments.length > 0 &&
    assessments.every((question) =>
      answeredQuestionIds.has(question._id.toString())
    );

  // 7. Update submission status
  if (allQuestionsAnswered) {
    submission.isSubmitted = true;
    submission.submittedAt = new Date();

    submission.isLate = assignmentData.dueDate
      ? submission.submittedAt > assignmentData.dueDate
      : false;
  }

  await submission.save();

  // 8. Update assignment status
  assignmentData.status = allQuestionsAnswered
    ? "submitted"
    : "in_progress";

  await assignmentData.save();

  return submission;
};


// FETCH ALL SUBMISSIONS
export const fetchSkillSubmission = async (filters = {}) => {
  const query = {};

  if (filters.student) {
    validateId(filters.student, "Student User ID");
    query.student = filters.student;
  }

  if (filters.assignment) {
    validateId(filters.assignment, "Assignment ID");
    query.assignment = filters.assignment;
  }

  if (filters.isSubmitted !== undefined) {
    if (!["true", "false"].includes(filters.isSubmitted)) {
      throw new AppError("Invalid submission status filter", 400);
    }

    query.isSubmitted = filters.isSubmitted === "true";
  }

  return await SkillSubmission.find(query)
    .populate({
      path: "assignment",
      populate: {
        path: "skillModule"
      }
    })
    .populate("student", "name email role")
    .sort({ createdAt: -1 })
    .lean();
};


// FETCH SUBMISSIONS BY STUDENT
export const fetchSkillSubmissionByStudent = async (studentId) => {
  validateId(studentId, "Student User ID");

  return await SkillSubmission.find({
    student: studentId
  })
    .populate({
      path: "assignment",
      populate: {
        path: "skillModule"
      }
    })
    .sort({ createdAt: -1 })
    .lean();
};


// UPDATE SUBMISSION / EVALUATION DETAILS
export const updateSkillSubmission = async (
  submissionId,
  updateData
) => {
  validateId(submissionId, "Submission ID");

  const submission = await SkillSubmission.findById(submissionId);

  if (!submission) {
    throw new AppError("Skill submission not found", 404);
  }

  const allowedFields = ["attachments", "responses"];

  const hasAllowedField = allowedFields.some(
    (field) => updateData[field] !== undefined
  );

  if (!hasAllowedField) {
    throw new AppError(
      "No valid fields provided for update",
      400
    );
  }

  // Update attachments
  if (updateData.attachments !== undefined) {
    if (!Array.isArray(updateData.attachments)) {
      throw new AppError("Attachments must be an array", 400);
    }

    submission.attachments = updateData.attachments;
  }

  // Update marks and feedback for existing responses
  if (updateData.responses !== undefined) {
    if (!Array.isArray(updateData.responses)) {
      throw new AppError("Responses must be an array", 400);
    }

    const assignmentDoc = await SkillAssignment.findById(submission.assignment)
      .populate("skillModule");

    for (const updatedResponse of updateData.responses) {
      if (!updatedResponse || typeof updatedResponse !== "object") {
        throw new AppError("Each response must be an object", 400);
      }

      validateId(updatedResponse.questionId, "Question ID");

      const existingResponse = submission.responses.find(
        (response) =>
          response.questionId.toString() ===
          updatedResponse.questionId.toString()
      );

      if (!existingResponse) {
        throw new AppError(
          "Response for the supplied question was not found",
          404
        );
      }

      if (updatedResponse.marksObtained !== undefined) {
        const marks = Number(updatedResponse.marksObtained);

        if (!Number.isFinite(marks) || marks < 0) {
          throw new AppError("Invalid marks obtained", 400);
        }

        const question = assignmentDoc?.skillModule?.assessments?.find(
          (q) => q._id.toString() === updatedResponse.questionId.toString()
        );

        if (
          question &&
          typeof question.maxMarks === "number" &&
          marks > question.maxMarks
        ) {
          throw new AppError(
            `Marks cannot exceed the question's maximum (${question.maxMarks})`,
            400
          );
        }

        existingResponse.marksObtained = marks;
      }

      if (updatedResponse.feedback !== undefined) {
        existingResponse.feedback = updatedResponse.feedback;
      }
    }
  }

  await submission.save();

  return submission;
};


// DELETE SUBMISSION
export const deleteSkillSubmission = async (submissionId) => {
  validateId(submissionId, "Submission ID");

  const submission = await SkillSubmission.findByIdAndDelete(
    submissionId
  );

  if (!submission) {
    throw new AppError("Skill submission not found", 404);
  }

  return submission;
};

// import mongoose from "mongoose";

// import { SkillSubmission } from "../models/SkillSubmissionSchema.js";
// import { SkillAssignment } from "../models/SkillAssignmentSchema.js";
// import { AppError } from "../utils/AppError.js";

// const validateId = (id, fieldName) => {
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };

// // CREATE OR UPDATE STUDENT ANSWER
// export const createSkillSubmission = async ({
//   assignment,
//   student,
//   questionId,
//   answer
// }) => {

//   // 1. Validate IDs
//   validateId(assignment, "Assignment ID");
//   validateId(student, "Student User ID");
//   validateId(questionId, "Question ID");

//   // 2. Find assignment belonging to this student
//   const assignmentData = await SkillAssignment.findOne({
//     _id: assignment,
//     student
//   }).populate("skillModule");

//   if (!assignmentData) {
//     throw new AppError(
//       "Assignment not found or does not belong to this student",
//       404
//     );
//   }

//   if (!assignmentData.skillModule) {
//     throw new AppError("Skill module not found", 404);
//   }

//   if (assignmentData.status === "evaluated") {
//     throw new AppError("This assignment has already been evaluated", 400);
//   }

//   // 3. Verify question belongs to assigned module
//   const assessments = assignmentData.skillModule.assessments || [];

//   const validQuestion = assessments.find(
//     (question) => question._id.toString() === questionId.toString()
//   );

//   if (!validQuestion) {
//     throw new AppError(
//       "Question does not belong to the assigned skill module",
//       400
//     );
//   }

//   // 4. Find existing submission or create one
//   let submission = await SkillSubmission.findOne({
//     assignment,
//     student
//   });

//   if (!submission) {
//     submission = new SkillSubmission({
//       assignment,
//       student,
//       responses: []
//     });
//   }

//   if (submission.isSubmitted) {
//     throw new AppError(
//       "This submission has already been submitted",
//       400
//     );
//   }

//   // 5. Save or update answer
//   const existingResponse = submission.responses.find(
//     (response) =>
//       response.questionId?.toString() === questionId.toString()
//   );

//   if (existingResponse) {
//     existingResponse.answer = answer;
//     existingResponse.isResponse = true;
//   } else {
//     submission.responses.push({
//       questionId,
//       answer,
//       isResponse: true
//     });
//   }

//   // 6. Check whether all assessment questions are answered
//   const answeredQuestionIds = new Set(
//     submission.responses
//       .filter((response) => response.isResponse)
//       .map((response) => response.questionId.toString())
//   );

//   const allQuestionsAnswered =
//     assessments.length > 0 &&
//     assessments.every((question) =>
//       answeredQuestionIds.has(question._id.toString())
//     );

//   // 7. Update submission status
//   if (allQuestionsAnswered) {
//     submission.isSubmitted = true;
//     submission.submittedAt = new Date();

//     submission.isLate = assignmentData.dueDate
//       ? submission.submittedAt > assignmentData.dueDate
//       : false;
//   }

//   await submission.save();

//   // 8. Update assignment status
//   assignmentData.status = allQuestionsAnswered
//     ? "submitted"
//     : "in_progress";

//   await assignmentData.save();

//   return submission;
// };


// // FETCH ALL SUBMISSIONS
// export const fetchSkillSubmission = async (filters = {}) => {
//   const query = {};

//   if (filters.student) {
//     validateId(filters.student, "Student User ID");
//     query.student = filters.student;
//   }

//   if (filters.assignment) {
//     validateId(filters.assignment, "Assignment ID");
//     query.assignment = filters.assignment;
//   }

//   if (filters.isSubmitted !== undefined) {
//     if (!["true", "false"].includes(filters.isSubmitted)) {
//       throw new AppError("Invalid submission status filter", 400);
//     }

//     query.isSubmitted = filters.isSubmitted === "true";
//   }

//   return await SkillSubmission.find(query)
//     .populate({
//       path: "assignment",
//       populate: {
//         path: "skillModule"
//       }
//     })
//     .populate("student", "name email role")
//     .sort({ createdAt: -1 })
//     .lean();
// };


// // FETCH SUBMISSIONS BY STUDENT
// export const fetchSkillSubmissionByStudent = async (studentId) => {
//   validateId(studentId, "Student User ID");

//   return await SkillSubmission.find({
//     student: studentId
//   })
//     .populate({
//       path: "assignment",
//       populate: {
//         path: "skillModule"
//       }
//     })
//     .sort({ createdAt: -1 })
//     .lean();
// };


// // UPDATE SUBMISSION / EVALUATION DETAILS
// export const updateSkillSubmission = async (
//   submissionId,
//   updateData
// ) => {
//   validateId(submissionId, "Submission ID");

//   const submission = await SkillSubmission.findById(submissionId);

//   if (!submission) {
//     throw new AppError("Skill submission not found", 404);
//   }

//   const allowedFields = ["attachments", "responses"];

//   const hasAllowedField = allowedFields.some(
//     (field) => updateData[field] !== undefined
//   );

//   if (!hasAllowedField) {
//     throw new AppError(
//       "No valid fields provided for update",
//       400
//     );
//   }

//   // Update attachments
//   if (updateData.attachments !== undefined) {
//     if (!Array.isArray(updateData.attachments)) {
//       throw new AppError("Attachments must be an array", 400);
//     }

//     submission.attachments = updateData.attachments;
//   }

//   // Update marks and feedback for existing responses
//   if (updateData.responses !== undefined) {
//     if (!Array.isArray(updateData.responses)) {
//       throw new AppError("Responses must be an array", 400);
//     }

//     for (const updatedResponse of updateData.responses) {
//       validateId(updatedResponse.questionId, "Question ID");

//       const existingResponse = submission.responses.find(
//         (response) =>
//           response.questionId.toString() ===
//           updatedResponse.questionId.toString()
//       );

//       if (!existingResponse) {
//         throw new AppError(
//           "Response for the supplied question was not found",
//           404
//         );
//       }

//       if (updatedResponse.marksObtained !== undefined) {
//         const marks = Number(updatedResponse.marksObtained);

//         if (!Number.isFinite(marks) || marks < 0) {
//           throw new AppError("Invalid marks obtained", 400);
//         }

//         existingResponse.marksObtained = marks;
//       }

//       if (updatedResponse.feedback !== undefined) {
//         existingResponse.feedback = updatedResponse.feedback;
//       }
//     }
//   }

//   await submission.save();

//   return submission;
// };


// // DELETE SUBMISSION
// export const deleteSkillSubmission = async (submissionId) => {
//   validateId(submissionId, "Submission ID");

//   const submission = await SkillSubmission.findByIdAndDelete(
//     submissionId
//   );

//   if (!submission) {
//     throw new AppError("Skill submission not found", 404);
//   }

//   return submission;
// };
