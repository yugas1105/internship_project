import { Student } from "../models/StudentSchema.js";
import { Application } from "../models/ApplicationSchema.js";
import { LogbookEntry } from "../models/LogbookEntrySchema.js";

//Student Controller
const createStudent = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Student.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Student Created!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const fetchStudent = async (req, res) => {
  try {
    let result = await Student.find();
    res.status(200).json({
      data: result,
      message: "Student Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const fetchProfileById = async (req, res) => {
  let { userId } = req.body;
  
  try {
    if (!userId) {
      return res.status(400).json({
        message: "userId is required",
      });
    }

    let result = await Student.findOne({ user: userId });
    
    res.status(200).json({
      data: result,
      message: "Student Profile Fetched!",
    });
    
  } catch (error) {
    res.status(500).json(error.message);
  }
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
    let result = await Industry.findByIdAndDelete({ _id: studentId });
    res.status(200).json({
      data: result,
      message: "Student Deleted!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

//Application Controller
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

//LogbookEntry Controller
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
  createStudent,
  fetchStudent,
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
  fetchProfileById,
};
