import express from "express";
import {
  createCertificate,
  createCollege,
  createSkillAssignment,
  createSkillModule,
  createSkillSubmission,
  deleteCertificate,
  deleteCollege,
  deleteSkillAssignment,
  deleteSkillModule,
  deleteSkillSubmission,
  fetchCertificate,
  fetchCollege,
  fetchProfileById,
  fetchSkillAssignment,
  fetchSkillAssignmentByStudent,
  fetchSkillModule,
  fetchSkillModulesByFaculty,
  fetchSkillSubmission,
  fetchSkillSubmissionByStudent,
  updateCertificate,
  updateCollege,
  updateSkillAssignment,
  updateSkillModule,
  updateSkillSubmission,
} from "../controllers/CollegeController.js";

const collegeRouter = express.Router();

collegeRouter.post("/createcollege", createCollege);
collegeRouter.get("/fetchcollege", fetchCollege);
collegeRouter.put("/updatecollege", updateCollege);
collegeRouter.delete("/deletecollege", deleteCollege);
collegeRouter.post("/fetchcollegeprofilebyid", fetchProfileById);

const certificateRouter = express.Router();

certificateRouter.post("/createcertificate", createCertificate);
certificateRouter.get("/fetchcertificate", fetchCertificate);
certificateRouter.put("/updatecertificate", updateCertificate);
certificateRouter.delete("/deletecertificate", deleteCertificate);

const skillmoduleRouter = express.Router();

skillmoduleRouter.post("/createskillmodule", createSkillModule);
skillmoduleRouter.get("/fetchskillmodule", fetchSkillModule);
skillmoduleRouter.post("/fetchskillmodulesbyfaculty", fetchSkillModulesByFaculty);
skillmoduleRouter.put("/updateskillmodule", updateSkillModule);
skillmoduleRouter.delete("/deleteskillmodule", deleteSkillModule);

const skillassignmentRouter = express.Router();

skillassignmentRouter.post("/createskillassignment", createSkillAssignment);
skillassignmentRouter.get("/fetchskillassignment", fetchSkillAssignment);
skillassignmentRouter.post("/fetchskillassignmentbystudent", fetchSkillAssignmentByStudent);
skillassignmentRouter.delete("/deleteskillassignment", deleteSkillAssignment);
skillassignmentRouter.put("/updateskillassignment", updateSkillAssignment);

const skillsubmissionRouter = express.Router();

skillsubmissionRouter.post("/createskillsubmission", createSkillSubmission);
skillsubmissionRouter.get("/fetchskillsubmission", fetchSkillSubmission);
skillsubmissionRouter.post("/fetchskillsubmissionbystudent", fetchSkillSubmissionByStudent);
skillsubmissionRouter.delete("/deleteskillsubmission", deleteSkillSubmission);
skillsubmissionRouter.put("/updateskillsubmission", updateSkillSubmission);

export { collegeRouter, certificateRouter, skillmoduleRouter, skillassignmentRouter, skillsubmissionRouter };
