import { College } from "../models/CollegeSchema.js";
import { Certification } from "../models/CertificateSchema.js";
import { SkillModule } from "../models/SkillModuleSchema.js";

//College Controller
const createCollege = async (req, res) => {
  let reqData = req.body;
  try {
    let result = await College.create(reqData);
    res.status(200).json({
      data: result,
      message: "College Created!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchCollege = async (req, res) => {
  try {
    let result = await College.find().populate("facultyContacts", "name");
    res.status(200).json({
      data: result,
      message: "College Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchProfileById = async (req, res) => {
  let { facultyId } = req.body;

  try {
    if (!facultyId) {
      return res.status(400).json({
        message: "facultyId is required",
      });
    }

    const result = await College.findOne({
      facultyContacts: facultyId,
    }).populate("facultyContacts", "name");

    res.status(200).json({
      data: result,
      message: "Faculty Profile Fetched!",
    });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

const updateCollege = async (req, res) => {
  try {
    const { collegeId, ...collegeData } = req.body;

    const result = await College.findByIdAndUpdate(
      collegeId,
      { $set: collegeData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      data: result,
      message: "College updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating college",
      error: error.message,
    });
  }
};

let deleteCollege = async (req, res) => {
  try {
    let { collegeId } = req.body;
    let result = await User.findByIdAndDelete({ _id: collegeId });
    res.status(200).json({
      message: "College Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

//Certificate Controller
const createCertificate = async (req, res) => {
  let reqData = req.body;
  try {
    let result = await Certification.create(reqData);
    res.status(200).json({
      data: result,
      message: "Certificate Created!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchCertificate = async (req, res) => {
  try {
    let result = await Certification.find();
    res.status(200).json({
      data: result,
      message: "Certification Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateCertificate = async (req, res) => {
  try {
    const { certificationId, ...certificationData } = req.body;

    const result = await Certification.findByIdAndUpdate(
      certificationId,
      { $set: certificationData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      data: result,
      message: "Certificate updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating certification",
      error: error.message,
    });
  }
};

let deleteCertificate = async (req, res) => {
  try {
    let { certificationId } = req.body;
    let result = await Certification.findByIdAndDelete({
      _id: certificationId,
    });
    res.status(200).json({
      message: "Certification Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

//SkillModule Controller
const createSkillModule = async (req, res) => {
  let reqData = req.body;
  try {
    let result = await SkillModule.create(reqData);
    res.status(200).json({
      data: result,
      message: "Skill Module Created!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchSkillModule = async (req, res) => {
  try {
    let result = await SkillModule.find();
    res.status(200).json({
      data: result,
      message: "SkillModule Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateSkillModule = async (req, res) => {
  try {
    const { skillModuleId, ...skillModuleData } = req.body;

    const result = await SkillModule.findByIdAndUpdate(
      skillModuleId,
      { $set: skillModuleData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      data: result,
      message: "SkillModule updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating SkillModule",
      error: error.message,
    });
  }
};

let deleteSkillModule = async (req, res) => {
  try {
    let { skillModuleId } = req.body;
    let result = await SkillModule.findByIdAndDelete({
      _id: skillModuleId,
    });
    res.status(200).json({
      message: "Skill Module Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

export {
  createCollege,
  fetchCollege,
  fetchProfileById,
  updateCollege,
  deleteCollege,
  createCertificate,
  fetchCertificate,
  updateCertificate,
  deleteCertificate,
  createSkillModule,
  fetchSkillModule,
  updateSkillModule,
  deleteSkillModule,
};
