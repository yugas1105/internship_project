import express from "express";
import { createAssessment, createIndustry, deleteAssessment, deleteIndustry, fetchAssessment, fetchIndustry, fetchProfileById, updateAssessment, updateIndustry } from "../controllers/IndustryController.js";

const industryRouter = express.Router();

industryRouter.get("/fetchindustry", fetchIndustry);
industryRouter.post("/createindustry", createIndustry);
industryRouter.put("/updateindustry", updateIndustry);
industryRouter.delete("/deleteindustry", deleteIndustry);
industryRouter.post("/fetchindustryprofilebyid", fetchProfileById);

const assessmentRouter = express.Router();

assessmentRouter.get("/fetchassessment", fetchAssessment);
assessmentRouter.post("/createassessment", createAssessment);
assessmentRouter.put("/updateassessment", updateAssessment);
assessmentRouter.delete("/deleteassessment", deleteAssessment);

export { industryRouter, assessmentRouter }
