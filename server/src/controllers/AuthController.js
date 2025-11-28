import { User } from "../models/UserSchema.js";
import { Auditlog } from "../models/AuditlogSchema.js";
import { Survey } from "../models/SurveySchema.js";
import bcrypt from "bcryptjs";

//User Controller
let createUser = async (req, res) => {
  let reqData = req.body;
  try {
    let { password } = reqData;
    let saltKey = await bcrypt.genSalt(10);
    let encryptedPassword = await bcrypt.hash(password, saltKey);

    let result = await User.create({
      ...reqData,
      password: encryptedPassword,
    });
    res.status(200).json({
      data: result,
      message: "User Added Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

let doLogin = async (req, res) => {
  let { email, password } = req.body;
  try {
    let logedUser = await User.findOne({ email });
    if (logedUser) {
      let isMatch = await bcrypt.compare(password, logedUser.password);
      if (isMatch) {
        res.status(200).json({
          data: logedUser,
          message: "Login Successful",
        });
      } else {
        res.status(500).json({
          message: "Invalid Password",
        });
      }
    } else {
      res.status(500).json({
        message: "User Not Found",
      });
    }
  } catch (error) {
    if (error.response) {
    console.log("Status:", error.response.status);
    console.log("Data:", error.response.data); 
  } else if (error.request) {
    console.log("No response received:", error.request);
  } else {
    console.log("Error setting up request:", error.message);
  }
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
};
