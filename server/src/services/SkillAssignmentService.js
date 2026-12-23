
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { SkillAssignment } from "../models/SkillAssignmentSchema.js";
import { SkillModule } from "../models/SkillModuleSchema.js";
import { User } from "../models/UserSchema.js";
import { AppError } from "../utils/AppError.js";

const validateId = (id, fieldName) => {
  if (!isObjectId(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};


// CREATE SKILL ASSIGNMENT
export const createSkillAssignment = async (data) => {
  const {
    skillModule,
    student,
    assignedBy,
    dueDate
  } = data;

  if (!skillModule || !student || !assignedBy) {
    throw new AppError(
      "Skill module, student and assignedBy are required",
      400
    );
  }

  validateId(skillModule, "Skill Module ID");
  validateId(student, "Student User ID");
  validateId(assignedBy, "Faculty User ID");

  // Verify skill module
  const moduleData = await SkillModule.findById(skillModule);

  if (!moduleData) {
    throw new AppError("Skill module not found", 404);
  }

  // Only published modules can be assigned
  if (!moduleData.published) {
    throw new AppError(
      "This skill module is not published",
      400
    );
  }

  // Verify student exists and has student role
  const studentUser = await User.findOne({
    _id: student,
    role: "student",
    softDeleted: { $ne: true }
  });

  if (!studentUser) {
    throw new AppError(
      "Student user not found",
      404
    );
  }

  // Verify assigning faculty exists
  const facultyUser = await User.findOne({
    _id: assignedBy,
    role: "faculty",
    softDeleted: { $ne: true }
  });

  if (!facultyUser) {
    throw new AppError(
      "Faculty user not found",
      404
    );
  }

  // Validate due date
  let parsedDueDate;

  if (dueDate !== undefined && dueDate !== null && dueDate !== "") {
    parsedDueDate = new Date(dueDate);

    if (Number.isNaN(parsedDueDate.getTime())) {
      throw new AppError("Invalid due date", 400);
    }

    if (parsedDueDate <= new Date()) {
      throw new AppError("Due date must be in the future", 400);
    }
  }

  // Prevent duplicate assignments
  const existingAssignment = await SkillAssignment.findOne({
    skillModule,
    student
  });

  if (existingAssignment) {
    throw new AppError(
      "This skill module is already assigned to this student",
      409
    );
  }

  const assignment = await SkillAssignment.create({
    skillModule,
    student,
    assignedBy,
    dueDate: parsedDueDate
  });

  return assignment;
};


// FETCH ALL SKILL ASSIGNMENTS
export const fetchSkillAssignment = async (filters = {}) => {
  const query = {};

  if (filters.student) {
    validateId(filters.student, "Student User ID");
    query.student = filters.student;
  }

  if (filters.assignedBy) {
    validateId(filters.assignedBy, "Faculty User ID");
    query.assignedBy = filters.assignedBy;
  }

  if (filters.skillModule) {
    validateId(filters.skillModule, "Skill Module ID");
    query.skillModule = filters.skillModule;
  }

  if (filters.status) {
    const allowedStatuses = [
      "assigned",
      "in_progress",
      "submitted",
      "evaluated"
    ];

    if (!allowedStatuses.includes(filters.status)) {
      throw new AppError("Invalid assignment status", 400);
    }

    query.status = filters.status;
  }

  return await SkillAssignment.find(query)
    .populate("skillModule")
    .populate("student", "name email role")
    .populate("assignedBy", "name email role")
    .sort({ createdAt: -1 })
    .lean();
};


// FETCH ASSIGNMENTS BY STUDENT
export const fetchSkillAssignmentByStudent = async (studentId) => {
  validateId(studentId, "Student User ID");

  return await SkillAssignment.find({
    student: studentId
  })
    .populate("skillModule")
    .populate("assignedBy", "name email role")
    .sort({ createdAt: -1 })
    .lean();
};


// UPDATE SKILL ASSIGNMENT
export const updateSkillAssignment = async (
  assignmentId,
  updateData
) => {
  validateId(assignmentId, "Assignment ID");

  const allowedFields = [
    "dueDate",
    "status",
    "remarksByFaculty",
    "totalMarks",
    "obtainedMarks",
    "evaluatedAt"
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      updates[field] = updateData[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    throw new AppError(
      "No valid fields provided for update",
      400
    );
  }

  if (updates.dueDate !== undefined && updates.dueDate !== null) {
    const date = new Date(updates.dueDate);

    if (Number.isNaN(date.getTime())) {
      throw new AppError("Invalid due date", 400);
    }

    updates.dueDate = date;
  }

  if (
    updates.totalMarks !== undefined &&
    (!Number.isFinite(Number(updates.totalMarks)) ||
      Number(updates.totalMarks) < 0)
  ) {
    throw new AppError("Invalid total marks", 400);
  }

  if (
    updates.obtainedMarks !== undefined &&
    (!Number.isFinite(Number(updates.obtainedMarks)) ||
      Number(updates.obtainedMarks) < 0)
  ) {
    throw new AppError("Invalid obtained marks", 400);
  }

  const existing = await SkillAssignment.findById(assignmentId);

  if (!existing) {
    throw new AppError("Skill assignment not found", 404);
  }

  // Validate against the values that will actually be stored, BEFORE writing anything.
  const finalTotal =
    updates.totalMarks !== undefined ? Number(updates.totalMarks) : existing.totalMarks;
  const finalObtained =
    updates.obtainedMarks !== undefined ? Number(updates.obtainedMarks) : existing.obtainedMarks;

  if (
    finalTotal !== undefined &&
    finalTotal !== null &&
    finalObtained !== undefined &&
    finalObtained !== null &&
    finalObtained > finalTotal
  ) {
    throw new AppError(
      "Obtained marks cannot exceed total marks",
      400
    );
  }

  if (updates.status !== undefined) {
    const order = ["assigned", "in_progress", "submitted", "evaluated"];

    if (!order.includes(updates.status)) {
      throw new AppError("Invalid assignment status", 400);
    }

    if (order.indexOf(updates.status) < order.indexOf(existing.status)) {
      throw new AppError(
        `Status cannot move backwards from '${existing.status}' to '${updates.status}'`,
        400
      );
    }
  }

  if (updates.status === "evaluated") {
    updates.evaluatedAt = new Date();
  }

  const assignment = await SkillAssignment.findByIdAndUpdate(
    assignmentId,
    { $set: updates },
    {
      new: true,
      runValidators: true
    }
  )
    .populate("skillModule")
    .populate("student", "name email")
    .populate("assignedBy", "name email");

  if (!assignment) {
    throw new AppError("Skill assignment not found", 404);
  }

  // Validate marks against existing total marks too
  return assignment;
};


// DELETE SKILL ASSIGNMENT
export const deleteSkillAssignment = async (assignmentId) => {
  validateId(assignmentId, "Assignment ID");

  const assignment = await SkillAssignment.findByIdAndDelete(
    assignmentId
  );

  if (!assignment) {
    throw new AppError("Skill assignment not found", 404);
  }

  return assignment;
};

// import mongoose from "mongoose";

// import { SkillAssignment } from "../models/SkillAssignmentSchema.js";
// import { SkillModule } from "../models/SkillModuleSchema.js";
// import { User } from "../models/UserSchema.js";
// import { AppError } from "../utils/AppError.js";

// const validateId = (id, fieldName) => {
//   if (!mongoose.Types.ObjectId.isValid(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };


// // CREATE SKILL ASSIGNMENT
// export const createSkillAssignment = async (data) => {
//   const {
//     skillModule,
//     student,
//     assignedBy,
//     dueDate
//   } = data;

//   if (!skillModule || !student || !assignedBy) {
//     throw new AppError(
//       "Skill module, student and assignedBy are required",
//       400
//     );
//   }

//   validateId(skillModule, "Skill Module ID");
//   validateId(student, "Student User ID");
//   validateId(assignedBy, "Faculty User ID");

//   // Verify skill module
//   const moduleData = await SkillModule.findById(skillModule);

//   if (!moduleData) {
//     throw new AppError("Skill module not found", 404);
//   }

//   // Only published modules can be assigned
//   if (!moduleData.published) {
//     throw new AppError(
//       "This skill module is not published",
//       400
//     );
//   }

//   // Verify student exists and has student role
//   const studentUser = await User.findOne({
//     _id: student,
//     role: "student",
//     softDeleted: { $ne: true }
//   });

//   if (!studentUser) {
//     throw new AppError(
//       "Student user not found",
//       404
//     );
//   }

//   // Verify assigning faculty exists
//   const facultyUser = await User.findOne({
//     _id: assignedBy,
//     role: "faculty",
//     softDeleted: { $ne: true }
//   });

//   if (!facultyUser) {
//     throw new AppError(
//       "Faculty user not found",
//       404
//     );
//   }

//   // Validate due date
//   let parsedDueDate;

//   if (dueDate !== undefined && dueDate !== null && dueDate !== "") {
//     parsedDueDate = new Date(dueDate);

//     if (Number.isNaN(parsedDueDate.getTime())) {
//       throw new AppError("Invalid due date", 400);
//     }

//     if (parsedDueDate <= new Date()) {
//       throw new AppError("Due date must be in the future", 400);
//     }
//   }

//   // Prevent duplicate assignments
//   const existingAssignment = await SkillAssignment.findOne({
//     skillModule,
//     student
//   });

//   if (existingAssignment) {
//     throw new AppError(
//       "This skill module is already assigned to this student",
//       409
//     );
//   }

//   const assignment = await SkillAssignment.create({
//     skillModule,
//     student,
//     assignedBy,
//     dueDate: parsedDueDate
//   });

//   return assignment;
// };


// // FETCH ALL SKILL ASSIGNMENTS
// export const fetchSkillAssignment = async (filters = {}) => {
//   const query = {};

//   if (filters.student) {
//     validateId(filters.student, "Student User ID");
//     query.student = filters.student;
//   }

//   if (filters.assignedBy) {
//     validateId(filters.assignedBy, "Faculty User ID");
//     query.assignedBy = filters.assignedBy;
//   }

//   if (filters.skillModule) {
//     validateId(filters.skillModule, "Skill Module ID");
//     query.skillModule = filters.skillModule;
//   }

//   if (filters.status) {
//     const allowedStatuses = [
//       "assigned",
//       "in_progress",
//       "submitted",
//       "evaluated"
//     ];

//     if (!allowedStatuses.includes(filters.status)) {
//       throw new AppError("Invalid assignment status", 400);
//     }

//     query.status = filters.status;
//   }

//   return await SkillAssignment.find(query)
//     .populate("skillModule")
//     .populate("student", "name email role")
//     .populate("assignedBy", "name email role")
//     .sort({ createdAt: -1 })
//     .lean();
// };


// // FETCH ASSIGNMENTS BY STUDENT
// export const fetchSkillAssignmentByStudent = async (studentId) => {
//   validateId(studentId, "Student User ID");

//   return await SkillAssignment.find({
//     student: studentId
//   })
//     .populate("skillModule")
//     .populate("assignedBy", "name email role")
//     .sort({ createdAt: -1 })
//     .lean();
// };


// // UPDATE SKILL ASSIGNMENT
// export const updateSkillAssignment = async (
//   assignmentId,
//   updateData
// ) => {
//   validateId(assignmentId, "Assignment ID");

//   const allowedFields = [
//     "dueDate",
//     "status",
//     "remarksByFaculty",
//     "totalMarks",
//     "obtainedMarks",
//     "evaluatedAt"
//   ];

//   const updates = {};

//   for (const field of allowedFields) {
//     if (updateData[field] !== undefined) {
//       updates[field] = updateData[field];
//     }
//   }

//   if (Object.keys(updates).length === 0) {
//     throw new AppError(
//       "No valid fields provided for update",
//       400
//     );
//   }

//   if (updates.dueDate !== undefined && updates.dueDate !== null) {
//     const date = new Date(updates.dueDate);

//     if (Number.isNaN(date.getTime())) {
//       throw new AppError("Invalid due date", 400);
//     }

//     updates.dueDate = date;
//   }

//   if (
//     updates.totalMarks !== undefined &&
//     (!Number.isFinite(Number(updates.totalMarks)) ||
//       Number(updates.totalMarks) < 0)
//   ) {
//     throw new AppError("Invalid total marks", 400);
//   }

//   if (
//     updates.obtainedMarks !== undefined &&
//     (!Number.isFinite(Number(updates.obtainedMarks)) ||
//       Number(updates.obtainedMarks) < 0)
//   ) {
//     throw new AppError("Invalid obtained marks", 400);
//   }

//   if (
//     updates.totalMarks !== undefined &&
//     updates.obtainedMarks !== undefined &&
//     Number(updates.obtainedMarks) > Number(updates.totalMarks)
//   ) {
//     throw new AppError(
//       "Obtained marks cannot exceed total marks",
//       400
//     );
//   }

//   if (updates.status === "evaluated") {
//     updates.evaluatedAt = new Date();
//   }

//   const assignment = await SkillAssignment.findByIdAndUpdate(
//     assignmentId,
//     { $set: updates },
//     {
//       new: true,
//       runValidators: true
//     }
//   )
//     .populate("skillModule")
//     .populate("student", "name email")
//     .populate("assignedBy", "name email");

//   if (!assignment) {
//     throw new AppError("Skill assignment not found", 404);
//   }

//   // Validate marks against existing total marks too
//   if (
//     assignment.totalMarks !== undefined &&
//     assignment.obtainedMarks !== undefined &&
//     assignment.obtainedMarks > assignment.totalMarks
//   ) {
//     throw new AppError(
//       "Obtained marks cannot exceed total marks",
//       400
//     );
//   }

//   return assignment;
// };


// // DELETE SKILL ASSIGNMENT
// export const deleteSkillAssignment = async (assignmentId) => {
//   validateId(assignmentId, "Assignment ID");

//   const assignment = await SkillAssignment.findByIdAndDelete(
//     assignmentId
//   );

//   if (!assignment) {
//     throw new AppError("Skill assignment not found", 404);
//   }

//   return assignment;
// };
