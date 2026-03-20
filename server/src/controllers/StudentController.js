import { Student } from "../models/StudentSchema.js";
import { College } from "../models/CollegeSchema.js";
import mongoose from "mongoose";
import { User } from "../models/UserSchema.js";
import bcrypt from "bcryptjs";
import { Counter } from "../models/CounterSchema.js";
import { Application } from "../models/ApplicationSchema.js";
import { LogbookEntry } from "../models/LogbookEntrySchema.js";

async function getNextSequence(counterName) {
  const counter = await Counter.findOneAndUpdate(
    { forCounterName: counterName },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return counter.seq;
}

function generatePasswordFromDOB(dob) {
  if (!dob || typeof dob !== "string") throw new Error("Invalid dob");
  const sep = dob.includes("-") ? "-" : dob.includes("/") ? "/" : null;
  const parts = sep ? dob.split(sep) : dob.split(/[\s,]+/);

  let day, month, year;

  if (parts[0].length === 4) {
    // YYYY-MM-DD
    year = parts[0];
    month = parts[1] || "01";
    day = parts[2] || "01";
  } else {
    // DD-MM-YYYY
    day = parts[0];
    month = parts[1] || "01";
    year = parts[2];
  }

  if (!year || !day) throw new Error("DOB must include day and year");

  const paddedDay = String(day).padStart(2, "0").slice(-2);
  const paddedYear = String(year).slice(-4);
  return `${paddedYear}${paddedDay}`; // e.g. "199305" for 05-06-1993 => "199305"
}

const createStudentWithCollege = async (req, res) => {
  try {
    const body = req.body || {};

    // accept either college or collegeId in request
    const collegeInput = body.collegeId || body.college;
    const required = [
      "name",
      "email",
      "dob",
      "program",
      "year",
      "department",
      "college",
    ];
    for (const field of required) {
      // allow either college or collegeId
      if (field === "college") {
        if (!collegeInput)
          return res
            .status(400)
            .json({ message: `college (collegeId) is required` });
        continue;
      }
      if (!body[field])
        return res.status(400).json({ message: `${field} is required` });
    }

    const collegeDoc = await College.findById(body.collegeId);
    if (!collegeDoc) {
      return res.status(404).json({ message: "College profile not found" });
    }

    // Normalize email
    const email = body.email.toLowerCase();
    const existing = await User.findOne({ email });
    if (existing)
      return res.status(409).json({ message: "Email already exists" });

    // Generate plain password from DOB
    let plainPassword;
    try {
      plainPassword = generatePasswordFromDOB(body.dob);
    } catch (err) {
      return res
        .status(400)
        .json({ message: "Invalid dob format. Use DD-MM-YYYY or YYYY-MM-DD" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const encryptedPassword = await bcrypt.hash(plainPassword, salt);

    // Enrollment number
    let enrollmentNumber = body.enrollmentNumber;
    if (!enrollmentNumber) {
      const seqNum = await getNextSequence("student");
      enrollmentNumber = `STU-${String(seqNum).padStart(5, "0")}`;
    }

    // Build user payload (student login user)
    const userPayload = {
      name: body.name,
      email,
      phone: body.phone || null,
      role: "student",
      password: encryptedPassword,
      profileImage: body.profileImage || null,
      meta: body.meta
        ? typeof body.meta === "string"
          ? JSON.parse(body.meta)
          : body.meta
        : undefined,
    };

    const newUser = await User.create(userPayload);

    // helper to parse arrays passed as JSON string or arrays
    const parseMaybeArray = (v) => {
      if (!v) return [];
      if (Array.isArray(v)) return v;
      if (typeof v === "string") {
        try {
          const parsed = JSON.parse(v);
          return Array.isArray(parsed) ? parsed : [];
        } catch {
          return [];
        }
      }
      return [];
    };

    // Build student payload according to Student schema (uses collegeId)
    const dobDate = (() => {
      if (
        typeof body.dob === "string" &&
        /^\d{2}-\d{2}-\d{4}$/.test(body.dob)
      ) {
        const [d, m, y] = body.dob.split("-");
        return new Date(`${y}-${m}-${d}T00:00:00Z`);
      }
      return body.dob ? new Date(body.dob) : undefined;
    })();

    const studentPayload = {
      user: newUser._id,
      enrollmentNumber,
      program: body.program,
      year: Number(body.year),
      department: body.department,
      dob: dobDate,
      gender: body.gender || undefined,
      address: body.address || undefined,
      resumeFileId: body.resumeFileId || undefined,
      documents: parseMaybeArray(body.documents),
      creditsEarned: parseMaybeArray(body.creditsEarned),
      skills: parseMaybeArray(body.skills),
      collegeId: collegeDoc._id,
    };

    const newStudent = await Student.create(studentPayload);

    // remove password before returning user
    const userToReturn = newUser.toObject ? newUser.toObject() : newUser;
    if (userToReturn.password) delete userToReturn.password;

    return res.status(201).json({
      message: "Student created and linked to college successfully.",
      user: userToReturn,
      student: newStudent,
      password: plainPassword, // one-time plain password
    });
  } catch (err) {
    console.error("createStudentWithCollege error:", err);
    if (err && err.code === 11000) {
      // duplicate key error
      const dupField = Object.keys(err.keyValue || {}).join(", ");
      return res
        .status(409)
        .json({ message: `Duplicate key error: ${dupField}` });
    }
    if (err && err.name === "ValidationError") {
      return res.status(400).json({ message: err.message, errors: err.errors });
    }
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

// --- fetchStudent: populate user + collegeId for convenience ---
// const fetchStudent = async (req, res) => {
//   try {
//     const collegeId = req.user?._id;
//     if (!collegeId) {
//       return res.status(400).json({ message: "collegeId is required" });
//     }

//     let result = await Student.find({ collegeId })
//       .populate("user", "name email phone")
//       .populate("collegeId", "name email"); // adjust fields per your College schema
//     res.status(200).json({
//       data: result,
//       message: "Student Details Fetched!",
//     });
//   } catch (error) {
//     res.status(500).json(error.message);
//   }
// };

const fetchStudent = async (req, res) => {
  const { collegeId } = req.body;

  try {
    if (!collegeId) {
      return res.status(400).json({ message: "collegeId is required" });
    }

    if (!mongoose.Types.ObjectId.isValid(collegeId)) {
      return res.status(400).json({ message: "Invalid collegeId" });
    }

    const result = await Student.find({ collegeId })
      .populate("user", "name email phone")
      .populate("collegeId", "name email");

    res.status(200).json({
      data: result,
      message: "Students fetched by collegeId",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const fetchStudentsForFaculty = async (req, res) => {
  const { facultyId } = req.body;

  if (!facultyId) {
    return res.status(400).json({ message: "facultyId is required" });
  }

  //  Find college using facultyContacts
  const college = await College.findOne({
    facultyContacts: facultyId,
  });

  if (!college) {
    return res.status(404).json({
      message: "Faculty not linked to any college",
    });
  }

  // Fetch students of THAT college
  const students = await Student.find({
    collegeId: college._id,
  })
    .populate("user", "name email phone profileImage")
    .select("user enrollmentNumber dob gender year program skills department address");

  res.status(200).json({
    data: students,
    collegeId: college._id,
  });
};

const updateStudent = async (req, res) => {
  let { studentId, ...studentData } = req.body;
  try {
    let result = await Student.findByIdAndUpdate(
      studentId,
      { $set: studentData },
      { new: true }
    );
    res.status(200).json({
      data: result,
      message: "Updated!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const deleteStudent = async (req, res) => {
  let { studentId } = req.body;
  try {
    let result = await Student.findByIdAndDelete(studentId);
    res.status(200).json({
      data: result,
      message: "Student Deleted!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const uploadStudentDocumentsController = async (req, res) => {
  try {
    const { studentId, enrollmentNumber } = req.body;

    // build stored paths
    const documentPaths = req.files.map(
      (file) => `Uploadimages/students/${enrollmentNumber}/${file.filename}`
    );

    const student = await Student.findByIdAndUpdate(
      studentId,
      {
        $push: {
          documents: { $each: documentPaths },
        },
      },
      { new: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Documents uploaded successfully",
      documents: student.documents,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Application Controller (unchanged) ---
const createApplication = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Application.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Application Created!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const fetchApplication = async (req, res) => {
  try {
    let result = await Application.find();
    res.status(200).json({
      data: result,
      message: "Application Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const updateApplication = async (req, res) => {
  let { applicationId, ...applicationData } = req.body;
  try {
    let result = await Application.findByIdAndUpdate(
      applicationId,
      { $set: applicationData },
      { new: true }
    );
    res.status(200).json({
      data: result,
      message: "Updated!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const deleteApplication = async (req, res) => {
  let { applicationId } = req.body;
  try {
    let result = await Application.findByIdAndDelete({ _id: applicationId });
    res.status(200).json({
      data: result,
      message: "Application Deleted!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// --- LogbookEntry Controller (unchanged) ---
const createLogbookEntry = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await LogbookEntry.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Logbook Entry Created!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const fetchLogbookEntry = async (req, res) => {
  try {
    let result = await LogbookEntry.find();
    res.status(200).json({
      data: result,
      message: "Logbook Entry Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const updateLogbookEntry = async (req, res) => {
  let { logbookEntryId, ...logbookEntryData } = req.body;
  try {
    let result = await LogbookEntry.findByIdAndUpdate(
      logbookEntryId,
      { $set: logbookEntryData },
      { new: true }
    );
    res.status(200).json({
      data: result,
      message: "Updated!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const deleteLogbookEntry = async (req, res) => {
  let { logbookEntryId } = req.body;
  try {
    let result = await LogbookEntry.findByIdAndDelete({ _id: logbookEntryId });
    res.status(200).json({
      data: result,
      message: "LogbookEntry Deleted!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

export {
  createStudentWithCollege,
  fetchStudent,
  fetchStudentsForFaculty,
  updateStudent,
  deleteStudent,
  createApplication,
  fetchApplication,
  updateApplication,
  deleteApplication,
  createLogbookEntry,
  fetchLogbookEntry,
  updateLogbookEntry,
  deleteLogbookEntry,
  uploadStudentDocumentsController,
};
