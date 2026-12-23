
import {
  createStudentWithCollege as createStudentService,
  fetchStudent as fetchStudentService,
  fetchStudentsForFaculty as fetchStudentsForFacultyService,
  updateStudent as updateStudentService,
  deleteStudent as deleteStudentService,
  uploadStudentDocuments
} from "../services/StudentService.js";

import { sendResponse } from "../utils/response.js";

export const createStudentWithCollege = async (req, res) => {
  const result = await createStudentService(req.body || {});

  return res.status(201).json({
    message: "Student created and linked to college successfully.",
    user: result.user,
    student: result.student,
    temporaryPassword: result.temporaryPassword
  });
};

export const fetchStudent = async (req, res) => {
  const students = await fetchStudentService(req.body.collegeId);

  return res.status(200).json({
    data: students,
    message: "Students fetched by collegeId"
  });
};

export const fetchStudentsForFaculty = async (req, res) => {
  const result = await fetchStudentsForFacultyService(req.body.facultyId);

  return res.status(200).json({
    data: result.students,
    collegeId: result.collegeId
  });
};

export const updateStudent = async (req, res) => {
  const { studentId, ...studentData } = req.body;

  const result = await updateStudentService(studentId, studentData);

  return res.status(200).json({
    data: result,
    message: "Updated!"
  });
};

export const deleteStudent = async (req, res) => {
  const result = await deleteStudentService(req.body.studentId);

  return res.status(200).json({
    data: result,
    message: "Student Deleted!"
  });
};

export const uploadStudentDocumentsController = async (req, res) => {
  const { studentId, enrollmentNumber } = req.body;

  const documents = await uploadStudentDocuments(
    studentId,
    enrollmentNumber,
    req.files
  );

  return res.status(200).json({
    message: "Documents uploaded successfully",
    documents
  });
};

// import {
//   createStudentWithCollege as createStudentService,
//   fetchStudent as fetchStudentService,
//   fetchStudentsForFaculty as fetchStudentsForFacultyService,
//   updateStudent as updateStudentService,
//   deleteStudent as deleteStudentService,
//   uploadStudentDocuments
// } from "../services/StudentService.js";

// import { sendResponse } from "../utils/response.js";

// export const createStudentWithCollege = async (req, res) => {
//   const result = await createStudentService(req.body || {});

//   return res.status(201).json({
//     message: "Student created and linked to college successfully.",
//     user: result.user,
//     student: result.student,
//     temporaryPassword: result.temporaryPassword
//   });
// };

// export const fetchStudent = async (req, res) => {
//   const students = await fetchStudentService(req.body.collegeId);

//   return res.status(200).json({
//     data: students,
//     message: "Students fetched by collegeId"
//   });
// };

// export const fetchStudentsForFaculty = async (req, res) => {
//   const result = await fetchStudentsForFacultyService(req.body.facultyId);

//   return res.status(200).json({
//     data: result.students,
//     collegeId: result.collegeId
//   });
// };

// export const updateStudent = async (req, res) => {
//   const { studentId, ...studentData } = req.body;

//   const result = await updateStudentService(studentId, studentData);

//   return res.status(200).json({
//     data: result,
//     message: "Updated!"
//   });
// };

// export const deleteStudent = async (req, res) => {
//   const result = await deleteStudentService(req.body.studentId);

//   return res.status(200).json({
//     data: result,
//     message: "Student Deleted!"
//   });
// };

// export const uploadStudentDocumentsController = async (req, res) => {
//   const { studentId, enrollmentNumber } = req.body;

//   const documents = await uploadStudentDocuments(
//     studentId,
//     enrollmentNumber,
//     req.files
//   );

//   return res.status(200).json({
//     message: "Documents uploaded successfully",
//     documents
//   });
// };
