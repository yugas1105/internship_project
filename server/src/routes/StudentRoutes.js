import express from "express";
import { createApplication, createLogbookEntry,  createStudentWithCollege,  deleteApplication, deleteLogbookEntry, deleteStudent, fetchApplication, fetchLogbookEntry, fetchProfileById, fetchStudent,  updateApplication, updateLogbookEntry, updateStudent } from "../controllers/StudentController.js";

const studentRouter = express.Router();

studentRouter.get("/fetchstudent", fetchStudent);
// studentRouter.post("/createstudent", createStudent);
studentRouter.post("/createstudentwithcollege", createStudentWithCollege
);

studentRouter.put("/updatestudent", updateStudent);
studentRouter.delete("/deletestudent", deleteStudent);
studentRouter.post("/fetchstudentprofilebyid", fetchProfileById);

const applicationRouter = express.Router();

applicationRouter.get("/fetchapplication", fetchApplication);
applicationRouter.post("/createapplication", createApplication);
applicationRouter.put("/updateapplication", updateApplication);
applicationRouter.delete("/deleteapplication", deleteApplication);

const logbookEntryRouter = express.Router();

logbookEntryRouter.get("/fetchlogbookentry", fetchLogbookEntry);
logbookEntryRouter.post("/createlogbookentry", createLogbookEntry);
logbookEntryRouter.put("/updatelogbookentry", updateLogbookEntry);
logbookEntryRouter.delete("/deletelogbookentry", deleteLogbookEntry);

export { studentRouter, applicationRouter, logbookEntryRouter }
