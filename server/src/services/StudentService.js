
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";
import crypto from "crypto";

import { Student } from "../models/StudentSchema.js";
import { College } from "../models/CollegeSchema.js";
import { User } from "../models/UserSchema.js";
import { Counter } from "../models/CounterSchema.js";

import bcrypt from "bcryptjs";
import path from "path";
import { EMAIL_REGEX } from "../utils/validate.js";
import { assertFileSignature, moveFile } from "../middleware/UploadHelpers.js";
import { AppError } from "../utils/AppError.js";

// Validate MongoDB ObjectId
const validateId = (id, fieldName = "ID") => {
  if (!id || !isObjectId(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};

const MAX_STUDENT_YEAR = 10;

// Enrolment numbers become folder names. Reject anything that could escape the base folder.
const assertSafeEnrollmentNumber = (value) => {
  if (
    typeof value !== "string" ||
    !value.trim() ||
    value.length > 100 ||
    /[\0]/.test(value) ||
    value.startsWith("/") ||
    value.startsWith("\\") ||
    value.split(/[\\/]/).includes("..") ||
    value.trim() === "_tmp"
  ) {
    throw new AppError("Invalid enrollment number", 400);
  }
};

// Parse arrays sent as JSON strings or normal arrays
const parseMaybeArray = (value, fieldName) => {
  if (value === undefined || value === null || value === "") {
    return [];
  }

  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);

      if (!Array.isArray(parsed)) {
        throw new Error();
      }

      return parsed;
    } catch {
      throw new AppError(`${fieldName} must be a valid JSON array`, 400);
    }
  }

  throw new AppError(`${fieldName} must be an array`, 400);
};

// Generate a random temporary password
const generateTemporaryPassword = () => {
  return crypto.randomBytes(12).toString("base64url");
};

// Generate enrollment number
const getNextSequence = async (counterName, session) => {
  const counter = await Counter.findOneAndUpdate(
    { forCounterName: counterName },
    { $inc: { seq: 1 } },
    {
      new: true,
      upsert: true,
      session
    }
  );

  return counter.seq;
};

// Parse DOB safely
const parseDOB = (dob) => {
  if (!dob) {
    throw new AppError("DOB is required", 400);
  }

  let date;

  if (typeof dob === "string" && /^\d{2}-\d{2}-\d{4}$/.test(dob)) {
    const [day, month, year] = dob.split("-").map(Number);

    date = new Date(Date.UTC(year, month - 1, day));

    // Reject impossible dates such as 31-02-2005
    if (
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day
    ) {
      throw new AppError("Invalid DOB", 400);
    }
  } else {
    date = new Date(dob);
  }

  if (Number.isNaN(date.getTime()) || date > new Date()) {
    throw new AppError("Invalid DOB", 400);
  }

  return date;
};

// CREATE STUDENT WITH COLLEGE
export const createStudentWithCollege = async (data) => {
  const {
    name,
    email,
    phone,
    dob,
    program,
    year,
    department,
    collegeId,
    enrollmentNumber,
    gender,
    address,
    resumeFileId,
    documents,
    creditsEarned,
    skills,
    profileImage,
    meta
  } = data;

  if (typeof name !== "string" || typeof email !== "string") {
    throw new AppError("Required student details are missing", 400);
  }

  if (
    enrollmentNumber !== undefined &&
    enrollmentNumber !== null &&
    enrollmentNumber !== ""
  ) {
    assertSafeEnrollmentNumber(enrollmentNumber);
  }

  if (
    !name ||
    !email ||
    !dob ||
    !program ||
    year === undefined ||
    !department ||
    !collegeId
  ) {
    throw new AppError("Required student details are missing", 400);
  }

  validateId(collegeId, "collegeId");

  const normalizedEmail = email.trim().toLowerCase();

  if (!EMAIL_REGEX.test(normalizedEmail)) {
    throw new AppError("Invalid email address", 400);
  }

  const parsedYear = Number(year);

  if (!Number.isInteger(parsedYear) || parsedYear < 1 || parsedYear > MAX_STUDENT_YEAR) {
    throw new AppError("Invalid student year", 400);
  }

  const dobDate = parseDOB(dob);

  const parsedDocuments = parseMaybeArray(documents, "documents");
  const parsedCredits = parseMaybeArray(creditsEarned, "creditsEarned");
  const parsedSkills = parseMaybeArray(skills, "skills");

  let parsedMeta = meta;

  if (typeof meta === "string" && meta.trim()) {
    try {
      parsedMeta = JSON.parse(meta);
    } catch {
      throw new AppError("Invalid meta JSON", 400);
    }
  }

  const session = await mongoose.startSession();

  let createdUser;
  let createdStudent;
  let temporaryPassword;

  try {
    await session.withTransaction(async () => {
      const college = await College.findById(collegeId).session(session);

      if (!college) {
        throw new AppError("College profile not found", 404);
      }

      const existingUser = await User.findOne({
        email: normalizedEmail
      }).session(session);

      if (existingUser) {
        throw new AppError("Email already exists", 409);
      }

      temporaryPassword = generateTemporaryPassword();

      const hashedPassword = await bcrypt.hash(temporaryPassword, 12);

      let finalEnrollmentNumber =
        typeof enrollmentNumber === "string" ? enrollmentNumber.trim() : undefined;

      if (!finalEnrollmentNumber) {
        const sequence = await getNextSequence("student", session);

        finalEnrollmentNumber =
          `STU-${String(sequence).padStart(5, "0")}`;
      }

      const enrollmentTaken = await Student.findOne({
        enrollmentNumber: finalEnrollmentNumber,
      }).session(session);

      if (enrollmentTaken) {
        throw new AppError("Enrollment number already exists", 409);
      }

      const userPayload = {
        name: name.trim(),
        email: normalizedEmail,
        phone: phone || undefined,
        role: "student",
        password: hashedPassword,
        profileImage: profileImage || "",
        meta: parsedMeta
      };

      const users = await User.create([userPayload], { session });

      createdUser = users[0];

      const studentPayload = {
        user: createdUser._id,
        enrollmentNumber: finalEnrollmentNumber,
        program,
        year: parsedYear,
        department,
        dob: dobDate,
        gender,
        address,
        resumeFileId,
        documents: parsedDocuments,
        creditsEarned: parsedCredits,
        skills: parsedSkills,
        collegeId
      };

      const students = await Student.create(
        [studentPayload],
        { session }
      );

      createdStudent = students[0];
    });

    // Return safe User data
    const safeUser = createdUser.toObject();
    delete safeUser.password;

    return {
      user: safeUser,
      student: createdStudent,
      temporaryPassword
    };
  } finally {
    await session.endSession();
  }
};

// FETCH STUDENTS BY COLLEGE
export const fetchStudent = async (collegeId) => {
  validateId(collegeId, "collegeId");

  const college = await College.findById(collegeId);

  if (!college) {
    throw new AppError("College not found", 404);
  }

  return Student.find({
    collegeId,
    softDeleted: { $ne: true }
  })
    .populate("user", "name email phone profileImage")
    .populate("collegeId", "name code")
    .sort({ createdAt: -1 });
};

// FETCH STUDENTS FOR FACULTY
export const fetchStudentsForFaculty = async (facultyId) => {
  validateId(facultyId, "facultyId");

  const college = await College.findOne({
    facultyContacts: facultyId
  });

  if (!college) {
    throw new AppError("Faculty not linked to any college", 404);
  }

  const students = await Student.find({
    collegeId: college._id,
    softDeleted: { $ne: true }
  })
    .populate("user", "name email phone profileImage")
    .select(
      "user enrollmentNumber dob gender year program skills department address"
    )
    .sort({ createdAt: -1 });

  return {
    students,
    collegeId: college._id
  };
};

// UPDATE STUDENT
export const updateStudent = async (studentId, data) => {
  validateId(studentId, "studentId");

  const allowedFields = [
    "program",
    "year",
    "department",
    "dob",
    "gender",
    "address",
    "resumeFileId",
    "documents",
    "creditsEarned",
    "skills"
  ];

  const updateData = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  if (Object.keys(updateData).length === 0) {
    throw new AppError("No valid fields provided for update", 400);
  }

  if (updateData.year !== undefined) {
    updateData.year = Number(updateData.year);

    if (!Number.isInteger(updateData.year) || updateData.year < 1 || updateData.year > MAX_STUDENT_YEAR) {
      throw new AppError("Invalid student year", 400);
    }
  }

  if (updateData.dob !== undefined) {
    updateData.dob = parseDOB(updateData.dob);
  }

  for (const field of ["documents", "creditsEarned", "skills"]) {
    if (updateData[field] !== undefined) {
      updateData[field] = parseMaybeArray(updateData[field], field);
    }
  }

  const student = await Student.findOneAndUpdate(
    {
      _id: studentId,
      softDeleted: { $ne: true }
    },
    { $set: updateData },
    {
      new: true,
      runValidators: true
    }
  )
    .populate("user", "name email phone profileImage")
    .populate("collegeId", "name code");

  if (!student) {
    throw new AppError("Student not found", 404);
  }

  return student;
};

// SOFT DELETE STUDENT
export const deleteStudent = async (studentId) => {
  validateId(studentId, "studentId");

  const student = await Student.findOneAndUpdate(
    { _id: studentId, softDeleted: { $ne: true } },
    { $set: { softDeleted: true } },
    { new: true }
  );

  if (!student) {
    throw new AppError("Student not found", 404);
  }

  // Also prevent the linked User from logging in
  await User.findByIdAndUpdate(student.user, {
    $set: { softDeleted: true }
  });

  return student;
};

// UPLOAD STUDENT DOCUMENTS
// Files arrive in a private temp folder (see middleware/StudentUpload.js). They are
// moved into Uploadimages/students/<enrollmentNumber>/ only after every check passes.
export const uploadStudentDocuments = async (
  studentId,
  enrollmentNumber,
  files
) => {
  validateId(studentId, "studentId");

  if (typeof enrollmentNumber !== "string" || !enrollmentNumber) {
    throw new AppError("Enrollment number is required", 400);
  }

  if (!files || files.length === 0) {
    throw new AppError("No documents uploaded", 400);
  }

  const student = await Student.findById(studentId);

  if (!student || student.softDeleted) {
    throw new AppError("Student not found", 404);
  }

  if (student.enrollmentNumber !== enrollmentNumber) {
    throw new AppError("Enrollment number does not match", 400);
  }

  assertSafeEnrollmentNumber(student.enrollmentNumber);

  const baseDir = path.resolve(process.cwd(), "Uploadimages", "students");
  const targetDir = path.resolve(baseDir, student.enrollmentNumber);

  if (!targetDir.startsWith(baseDir + path.sep)) {
    throw new AppError("Invalid enrollment number", 400);
  }

  for (const file of files) {
    await assertFileSignature(file, "image");
  }

  const documentPaths = [];

  for (const file of files) {
    await moveFile(file.path, path.join(targetDir, file.filename));
    documentPaths.push(
      `Uploadimages/students/${student.enrollmentNumber}/${file.filename}`
    );
  }

  student.documents.push(...documentPaths);

  await student.save();

  return student.documents;
};

// import mongoose from "mongoose";
// import crypto from "crypto";

// import { Student } from "../models/StudentSchema.js";
// import { College } from "../models/CollegeSchema.js";
// import { User } from "../models/UserSchema.js";
// import { Counter } from "../models/CounterSchema.js";

// import bcrypt from "bcryptjs";
// import { AppError } from "../utils/AppError.js";

// // Validate MongoDB ObjectId
// const validateId = (id, fieldName = "ID") => {
//   if (!id || !mongoose.Types.ObjectId.isValid(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };

// // Parse arrays sent as JSON strings or normal arrays
// const parseMaybeArray = (value, fieldName) => {
//   if (value === undefined || value === null || value === "") {
//     return [];
//   }

//   if (Array.isArray(value)) {
//     return value;
//   }

//   if (typeof value === "string") {
//     try {
//       const parsed = JSON.parse(value);

//       if (!Array.isArray(parsed)) {
//         throw new Error();
//       }

//       return parsed;
//     } catch {
//       throw new AppError(`${fieldName} must be a valid JSON array`, 400);
//     }
//   }

//   throw new AppError(`${fieldName} must be an array`, 400);
// };

// // Generate a random temporary password
// const generateTemporaryPassword = () => {
//   return crypto.randomBytes(12).toString("base64url");
// };

// // Generate enrollment number
// const getNextSequence = async (counterName, session) => {
//   const counter = await Counter.findOneAndUpdate(
//     { forCounterName: counterName },
//     { $inc: { seq: 1 } },
//     {
//       new: true,
//       upsert: true,
//       session
//     }
//   );

//   return counter.seq;
// };

// // Parse DOB safely
// const parseDOB = (dob) => {
//   if (!dob) {
//     throw new AppError("DOB is required", 400);
//   }

//   let date;

//   if (typeof dob === "string" && /^\d{2}-\d{2}-\d{4}$/.test(dob)) {
//     const [day, month, year] = dob.split("-").map(Number);

//     date = new Date(Date.UTC(year, month - 1, day));

//     // Reject impossible dates such as 31-02-2005
//     if (
//       date.getUTCFullYear() !== year ||
//       date.getUTCMonth() !== month - 1 ||
//       date.getUTCDate() !== day
//     ) {
//       throw new AppError("Invalid DOB", 400);
//     }
//   } else {
//     date = new Date(dob);
//   }

//   if (Number.isNaN(date.getTime()) || date > new Date()) {
//     throw new AppError("Invalid DOB", 400);
//   }

//   return date;
// };

// // CREATE STUDENT WITH COLLEGE
// export const createStudentWithCollege = async (data) => {
//   const {
//     name,
//     email,
//     phone,
//     dob,
//     program,
//     year,
//     department,
//     collegeId,
//     enrollmentNumber,
//     gender,
//     address,
//     resumeFileId,
//     documents,
//     creditsEarned,
//     skills,
//     profileImage,
//     meta
//   } = data;

//   if (
//     !name ||
//     !email ||
//     !dob ||
//     !program ||
//     year === undefined ||
//     !department ||
//     !collegeId
//   ) {
//     throw new AppError("Required student details are missing", 400);
//   }

//   validateId(collegeId, "collegeId");

//   const normalizedEmail = email.trim().toLowerCase();

//   if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
//     throw new AppError("Invalid email address", 400);
//   }

//   const parsedYear = Number(year);

//   if (!Number.isInteger(parsedYear) || parsedYear < 1) {
//     throw new AppError("Invalid student year", 400);
//   }

//   const dobDate = parseDOB(dob);

//   const parsedDocuments = parseMaybeArray(documents, "documents");
//   const parsedCredits = parseMaybeArray(creditsEarned, "creditsEarned");
//   const parsedSkills = parseMaybeArray(skills, "skills");

//   let parsedMeta = meta;

//   if (typeof meta === "string" && meta.trim()) {
//     try {
//       parsedMeta = JSON.parse(meta);
//     } catch {
//       throw new AppError("Invalid meta JSON", 400);
//     }
//   }

//   const session = await mongoose.startSession();

//   let createdUser;
//   let createdStudent;
//   let temporaryPassword;

//   try {
//     await session.withTransaction(async () => {
//       const college = await College.findById(collegeId).session(session);

//       if (!college) {
//         throw new AppError("College profile not found", 404);
//       }

//       const existingUser = await User.findOne({
//         email: normalizedEmail
//       }).session(session);

//       if (existingUser) {
//         throw new AppError("Email already exists", 409);
//       }

//       temporaryPassword = generateTemporaryPassword();

//       const hashedPassword = await bcrypt.hash(temporaryPassword, 12);

//       let finalEnrollmentNumber = enrollmentNumber?.trim();

//       if (!finalEnrollmentNumber) {
//         const sequence = await getNextSequence("student", session);

//         finalEnrollmentNumber =
//           `STU-${String(sequence).padStart(5, "0")}`;
//       }

//       const userPayload = {
//         name: name.trim(),
//         email: normalizedEmail,
//         phone: phone || undefined,
//         role: "student",
//         password: hashedPassword,
//         profileImage: profileImage || "",
//         meta: parsedMeta
//       };

//       const users = await User.create([userPayload], { session });

//       createdUser = users[0];

//       const studentPayload = {
//         user: createdUser._id,
//         enrollmentNumber: finalEnrollmentNumber,
//         program,
//         year: parsedYear,
//         department,
//         dob: dobDate,
//         gender,
//         address,
//         resumeFileId,
//         documents: parsedDocuments,
//         creditsEarned: parsedCredits,
//         skills: parsedSkills,
//         collegeId
//       };

//       const students = await Student.create(
//         [studentPayload],
//         { session }
//       );

//       createdStudent = students[0];
//     });

//     // Return safe User data
//     const safeUser = createdUser.toObject();
//     delete safeUser.password;

//     return {
//       user: safeUser,
//       student: createdStudent,
//       temporaryPassword
//     };
//   } finally {
//     await session.endSession();
//   }
// };

// // FETCH STUDENTS BY COLLEGE
// export const fetchStudent = async (collegeId) => {
//   validateId(collegeId, "collegeId");

//   const college = await College.findById(collegeId);

//   if (!college) {
//     throw new AppError("College not found", 404);
//   }

//   return Student.find({
//     collegeId,
//     softDeleted: { $ne: true }
//   })
//     .populate("user", "name email phone profileImage")
//     .populate("collegeId", "name code")
//     .sort({ createdAt: -1 });
// };

// // FETCH STUDENTS FOR FACULTY
// export const fetchStudentsForFaculty = async (facultyId) => {
//   validateId(facultyId, "facultyId");

//   const college = await College.findOne({
//     facultyContacts: facultyId
//   });

//   if (!college) {
//     throw new AppError("Faculty not linked to any college", 404);
//   }

//   const students = await Student.find({
//     collegeId: college._id,
//     softDeleted: { $ne: true }
//   })
//     .populate("user", "name email phone profileImage")
//     .select(
//       "user enrollmentNumber dob gender year program skills department address"
//     )
//     .sort({ createdAt: -1 });

//   return {
//     students,
//     collegeId: college._id
//   };
// };

// // UPDATE STUDENT
// export const updateStudent = async (studentId, data) => {
//   validateId(studentId, "studentId");

//   const allowedFields = [
//     "program",
//     "year",
//     "department",
//     "dob",
//     "gender",
//     "address",
//     "resumeFileId",
//     "documents",
//     "creditsEarned",
//     "skills"
//   ];

//   const updateData = {};

//   for (const field of allowedFields) {
//     if (data[field] !== undefined) {
//       updateData[field] = data[field];
//     }
//   }

//   if (updateData.year !== undefined) {
//     updateData.year = Number(updateData.year);

//     if (!Number.isInteger(updateData.year) || updateData.year < 1) {
//       throw new AppError("Invalid student year", 400);
//     }
//   }

//   if (updateData.dob !== undefined) {
//     updateData.dob = parseDOB(updateData.dob);
//   }

//   for (const field of ["documents", "creditsEarned", "skills"]) {
//     if (updateData[field] !== undefined) {
//       updateData[field] = parseMaybeArray(updateData[field], field);
//     }
//   }

//   const student = await Student.findOneAndUpdate(
//     {
//       _id: studentId,
//       softDeleted: { $ne: true }
//     },
//     { $set: updateData },
//     {
//       new: true,
//       runValidators: true
//     }
//   )
//     .populate("user", "name email phone profileImage")
//     .populate("collegeId", "name code");

//   if (!student) {
//     throw new AppError("Student not found", 404);
//   }

//   return student;
// };

// // SOFT DELETE STUDENT
// export const deleteStudent = async (studentId) => {
//   validateId(studentId, "studentId");

//   const student = await Student.findByIdAndUpdate(
//     studentId,
//     { $set: { softDeleted: true } },
//     { new: true }
//   );

//   if (!student) {
//     throw new AppError("Student not found", 404);
//   }

//   // Also prevent the linked User from logging in
//   await User.findByIdAndUpdate(student.user, {
//     $set: { softDeleted: true }
//   });

//   return student;
// };

// // UPLOAD STUDENT DOCUMENTS
// export const uploadStudentDocuments = async (
//   studentId,
//   enrollmentNumber,
//   files
// ) => {
//   validateId(studentId, "studentId");

//   if (!enrollmentNumber) {
//     throw new AppError("Enrollment number is required", 400);
//   }

//   if (!files || files.length === 0) {
//     throw new AppError("No documents uploaded", 400);
//   }

//   const student = await Student.findById(studentId);

//   if (!student || student.softDeleted) {
//     throw new AppError("Student not found", 404);
//   }

//   if (student.enrollmentNumber !== enrollmentNumber) {
//     throw new AppError("Enrollment number does not match", 400);
//   }

//   const documentPaths = files.map(
//     (file) =>
//       `Uploadimages/students/${student.enrollmentNumber}/${file.filename}`
//   );

//   student.documents.push(...documentPaths);

//   await student.save();

//   return student.documents;
// };
