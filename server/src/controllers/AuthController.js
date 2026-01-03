import { User } from "../models/UserSchema.js";
import { Student } from "../models/StudentSchema.js";
import { College } from "../models/CollegeSchema.js";
import { Industry } from "../models/IndustrySchema.js";
// import {Faculty} from "../models/Faculty.js";
// import {Govt} from "../models/Govt.js";
import { Auditlog } from "../models/AuditlogSchema.js";
import { Survey } from "../models/SurveySchema.js";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

//User Controller
let createUser = async (req, res) => {
  let reqData = req.body;
  try {
    let { password } = reqData;
    let saltKey = await bcrypt.genSalt(10);
    let encryptedPassword = await bcrypt.hash(password, saltKey);
    let filePath = req.file ? req.file.path.replace(/\\/g, "/") : null;
    let result = await User.create({
      ...reqData,
      password: encryptedPassword,
      profileImage: filePath,
    });
    res.status(200).json({
      data: result,
      message: "User Added Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const getProfileByRole = async (role, userId) => {
  console.log(role, userId);
  switch (role) {
    case "student":
      return await Student.findOne({ user: userId });
    case "college":
      return await College.findOne({ facultyContacts: userId });
    case "industry":
      return await Industry.findOne({ contactPerson: userId });
    // case "faculty":
    //   return await Faculty.findOne({ user: userId });
    // case "govt":
    //   return await Govt.findOne({ user: userId });

    default:
      return null;
  }
};

let doLogin = async (req, res) => {
  let { email, password } = req.body;

  try {
    let logedUser = await User.findOne({ email });

    if (!logedUser) {
      return res.status(404).json({
        message: "User Not Found",
      });
    }

    let isMatch = await bcrypt.compare(password, logedUser.password);
    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid Password",
      });
    }

    const profileData = await getProfileByRole(logedUser.role, logedUser._id);

    // Optional: convert to plain object before adding extra keys
    const userObj = logedUser.toObject();

    console.log(profileData);
    return res.status(200).json({
      data: {
        ...userObj,
        profileKey: profileData ? profileData.toObject() : null,
      },
      message: "Login Successful",
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

const fetchUser = async (req, res) => {
  try {
    let result = await User.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateUser = async (req, res) => {
  try {
    const { userId, ...updateData } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const result = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!result) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      data: result,
      message: "User updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating user",
      error: error.message,
    });
  }
};

let deleteUser = async (req, res) => {
  try {
    let { userId } = req.body;
    let result = await User.findByIdAndDelete({ _id: userId });
    res.status(200).json({
      message: "User Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateProfileImage = async (req, res) => {
  try {
    const { userId } = req.body;

    const filePath = req.file.path.replace(/\\/g, "/");

    const user = await User.findByIdAndUpdate(
      userId,
      { profileImage: filePath },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Profile image updated successfully",
      profileImage: user.profileImage,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to update profile image",
      error: error.message,
    });
  }
};

//Create Faculty User
const createFacultyUserWithCollege = async (req, res) => {
  try {
    const { name, email, password, phone, collegeId, meta, twoFA, FCMToken } =
      req.body;

    /* ---------- VALIDATION ---------- */
    if (!name || !email || !password || !collegeId) {
      return res.status(400).json({
        message: "name, email, password and collegeId are required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(collegeId)) {
      return res.status(400).json({
        message: "Invalid collegeId format",
      });
    }

    /* ---------- COLLEGE CHECK ---------- */
    const college = await College.findById(collegeId);
    if (!college) {
      return res.status(404).json({
        message: "College not found",
      });
    }

    /* ---------- EMAIL CHECK ---------- */
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    /* ---------- HASH PASSWORD ---------- */
    const hashedPassword = await bcrypt.hash(password, 10);

    /* ---------- GET PROFILE IMAGE FROM MULTER ---------- */
    const profileImage = req.file ? req.file.path.replace(/\\/g, "/") : "";

    /* ---------- CREATE FACULTY ---------- */
    const facultyUser = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: "faculty",
      profileImage, //  correct
      meta,
      twoFA,
      FCMToken,
      verified: true,
    });

    /* ---------- SAFE ARRAY INIT ---------- */
    if (!Array.isArray(college.facultyContacts)) {
      college.facultyContacts = [];
    }

    /* ---------- LINK FACULTY ---------- */
    college.facultyContacts.push(facultyUser._id);
    await college.save();

    /* ---------- RESPONSE ---------- */
    res.status(201).json({
      message: "Faculty user created and linked with college successfully",
      faculty: {
        _id: facultyUser._id,
        name: facultyUser.name,
        email: facultyUser.email,
        phone: facultyUser.phone,
        profileImage: facultyUser.profileImage,
      },
      college: {
        _id: college._id,
        name: college.name,
      },
    });
  } catch (error) {
    console.error("Create Faculty Error:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

const fetchFacultyByCollege = async (req, res) => {
  try {
    const { collegeId } = req.body;

    if (!collegeId) {
      return res.status(400).json({ message: "collegeId is required" });
    }

    if (!mongoose.Types.ObjectId.isValid(collegeId)) {
      return res.status(400).json({ message: "Invalid collegeId format" });
    }

    // 1️⃣ Get college (only to read faculty IDs)
    const college = await College.findById(collegeId).select("facultyContacts");

    if (!college) {
      return res.status(404).json({ message: "College not found" });
    }

    // 2️⃣ Fetch ONLY faculty users
    const facultyList = await User.find({
      _id: { $in: college.facultyContacts },
      role: "faculty",
    }).select("name email phone profileImage meta FCMToken");

    res.status(200).json({
      data: facultyList,
      message: "Faculty fetched successfully",
    });
  } catch (error) {
    console.error("Fetch Faculty Error:", error);
    res.status(500).json({
      message: "Failed to fetch faculty",
    });
  }
};

//Auditlog Controller
const createAuditLog = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Auditlog.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Auditlog Added Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchAuditLog = async (req, res) => {
  try {
    let result = await Auditlog.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateAuditLog = async (req, res) => {
  try {
    const { auditlogId, ...updateData } = req.body;

    const result = await Auditlog.findByIdAndUpdate(
      auditlogId,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!result) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      data: result,
      message: "Auditlog updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating Auditlog",
      error: error.message,
    });
  }
};

let deleteAuditLog = async (req, res) => {
  try {
    let { auditlogId } = req.body;
    let result = await Auditlog.findByIdAndDelete({ _id: auditlogId });
    res.status(200).json({
      message: "Auditlog Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

//Survey Controller
const createSurvey = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Survey.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Survey Added Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchSurvey = async (req, res) => {
  try {
    let result = await Survey.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateSurvey = async (req, res) => {
  try {
    const { surveyId, ...surveyData } = req.body;

    const result = await Survey.findByIdAndUpdate(
      surveyId,
      { $set: surveyData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      data: result,
      message: "Survey updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating Survey",
      error: error.message,
    });
  }
};

let deleteSurvey = async (req, res) => {
  try {
    let { surveyId } = req.body;
    let result = await Survey.findByIdAndDelete({ _id: surveyId });
    res.status(200).json({
      message: "Survey Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

export {
  createUser,
  doLogin,
  fetchUser,
  updateUser,
  deleteUser,
  createAuditLog,
  fetchAuditLog,
  updateAuditLog,
  deleteAuditLog,
  createSurvey,
  fetchSurvey,
  deleteSurvey,
  updateSurvey,
  updateProfileImage,
  createFacultyUserWithCollege,
  fetchFacultyByCollege,
};
