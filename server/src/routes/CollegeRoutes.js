import express from "express";
import {
  createCertificate,
  createCollege,
  createSkillModule,
  deleteCertificate,
  deleteCollege,
  deleteSkillModule,
  fetchCertificate,
  fetchCollege,
  fetchProfileById,
  fetchSkillModule,
  updateCertificate,
  updateCollege,
  updateSkillModule,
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
skillmoduleRouter.put("/updateskillmodule", updateSkillModule);
skillmoduleRouter.delete("/deleteskillmodule", deleteSkillModule);

export { collegeRouter, certificateRouter, skillmoduleRouter };
