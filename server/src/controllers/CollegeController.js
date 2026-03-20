import { College } from "../models/CollegeSchema.js";
import { Certification } from "../models/CertificateSchema.js";
import { SkillModule } from "../models/SkillModuleSchema.js";
import { SkillAssignment } from "../models/SkillAssignmentSchema.js";
import { SkillSubmission } from "../models/SkillSubmissionSchema.js";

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


const fetchSkillModulesByFaculty = async (req, res) => {
  try {
    const { facultyId } = req.body;

    const result = await SkillModule.find({ author: facultyId });

    res.status(200).json({
      data: result,
      message: "Faculty Skill Modules Fetched!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching modules",
      error,
    });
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

// Skill Assignment Controllers

const createSkillAssignment = async (req, res) => {
  let reqData = req.body;
  try {
    let result = await SkillAssignment.create(reqData);
    res.status(200).json({
      data: result,
      message: "Skill Assigned!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchSkillAssignment = async (req, res) => {
  try {
    let result = await SkillAssignment.find();
    res.status(200).json({
      data: result,
      message: "SkillModule Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchSkillAssignmentByStudent = async (req, res) => {
  try {
    const { studentId } = req.body;

    console.log(studentId);
    const result = await SkillAssignment.find({ student: studentId })
      .populate("skillModule")
      .populate("assignedBy");

    res.status(200).json({
      data: result,
      message: "Assigned Skills Fetched!",
    });

  } catch (error) {
    res.status(500).json(error);
  }
};

const updateSkillAssignment = async (req, res) => {
  try {
    const { skillAssignmentId, ...skillAssignmentData } = req.body;

    const result = await SkillAssignment.findByIdAndUpdate(
      skillAssignmentId,
      { $set: skillAssignmentData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      data: result,
      message: "Assigned Skills updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating Skill Assignments",
      error: error.message,
    });
  }
};

let deleteSkillAssignment = async (req, res) => {
  try {
    let { skillAssignmentId } = req.body;
    let result = await SkillAssignment.findByIdAndDelete({
      _id: skillAssignmentId,
    });
    res.status(200).json({
      message: "Skill Assignment Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

// Skill Submission Controllers

const createSkillSubmission = async (req, res) => {
   let reqData = req.body;
  try {
    let result = await SkillSubmission.create(reqData);
    res.status(200).json({
      data: result,
      message: "Skill Submitted!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
}

const fetchSkillSubmission = async (req, res) => {
  try {
    let result = await SkillSubmission.find();
    res.status(200).json({
      data: result,
      message: "Skill Submission Details Fetched!",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateSkillSubmission = async (req, res) => {
  try {
    const { skillSubmissionId, ...skillSubmissionData } = req.body;

    const result = await SkillSubmission.findByIdAndUpdate(
      skillSubmissionId,
      { $set: skillSubmissionData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      data: result,
      message: "Skills Submitted updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating Skill Submission",
      error: error.message,
    });
  }
};

let deleteSkillSubmission = async (req, res) => {
  try {
    let { skillSubmissionId } = req.body;
    let result = await SkillSubmission.findByIdAndDelete({
      _id: skillSubmissionId,
    });
    res.status(200).json({
      message: "Skill Submission Deleted",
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
  fetchSkillModulesByFaculty,
  updateSkillModule,
  deleteSkillModule,
  createSkillAssignment,
  fetchSkillAssignment,
  fetchSkillAssignmentByStudent,
  updateSkillAssignment,
  deleteSkillAssignment,
  createSkillSubmission,
  fetchSkillSubmission,
  updateSkillSubmission,
  deleteSkillSubmission
};
