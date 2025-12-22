import { Industry } from "../models/IndustrySchema.js";
import { Assessment } from "../models/AssessmentSchema.js";

//Industry Controller
const createIndustry = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Industry.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Industry Created!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const fetchIndustry = async (req, res) => {
  try {
    let result = await Industry.find()
     .populate("contactPerson", "name profileImage email");
    res.status(200).json({
      data: result,
      message: "Industry Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const fetchProfileById = async (req, res) => {
  let { industryId } = req.body;
  
  try {
    if (!industryId) {
      return res.status(400).json({
        message: "industryId is required",
      });
    }

    let result = await Industry.findOne({ contactPerson: industryId });
    
    res.status(200).json({
      data: result,
      message: "Industry Profile Fetched!",
    });
    
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const updateIndustry = async (req, res) => {
  let { industryId, ...industryData } = req.body;
  try {
    let result = await Industry.findByIdAndUpdate(
      industryId,
      { $set: industryData },
      { new: true }
    );
    res.status(200).json({
      data: result,
      message: "Updated Successfully!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const deleteIndustry = async (req, res) => {
  let { industryId } = req.body;
  try {
    let result = await Industry.findByIdAndDelete({_id: industryId});
    res.status(200).json({
        data: result,
        message: "Industry Deleted!"
    })
  } catch (error) {
    res.status(500).json(error.message)
  }
};

//Assessment Controller
const createAssessment = async (req, res) => {
  let reqData = req.body;
  try {
    let result = await Assessment.create(reqData);
    res.status(200).json({
      data: result,
      message: "Assessment Created!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchAssessment = async (req, res) => {
  try {
    let result = await Assessment.find();
    res.status(200).json({
      data: result,
      message: "Assessment Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateAssessment = async (req, res) => {
  try {
    const { assessmentId, ...assessmentData } = req.body;

    const result = await Assessment.findByIdAndUpdate(
      assessmentId,
      { $set: assessmentData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      data: result,
      message: "Assessment updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating Assessment",
      error: error.message,
    });
  }
};

let deleteAssessment = async (req, res) => {
  try {
    let { assessmentId } = req.body;
    let result = await Assessment.findByIdAndDelete({ _id: assessmentId });
    res.status(200).json({
      message: "Assessment Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

export { createIndustry, fetchIndustry,fetchProfileById, updateIndustry, deleteIndustry, createAssessment, fetchAssessment, updateAssessment, deleteAssessment };
