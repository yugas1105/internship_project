import express from "express";
// Student routes
import {
  createStudentWithCollege,
  fetchStudent,
  fetchStudentsForFaculty,
  updateStudent,
  deleteStudent,
  uploadStudentDocumentsController,
} from "../controllers/StudentController.js";

// Application routes
import {
  createApplication,
  fetchApplication,
  updateApplication,
  deleteApplication,
} from "../controllers/ApplicationController.js";

// Logbook routes
import {
  createLogbookEntry,
  fetchLogbookEntry,
  updateLogbookEntry,
  deleteLogbookEntry,
} from "../controllers/LogbookEntryController.js";
import { uploadStudentDocs } from "../middleware/StudentUpload.js";

const studentRouter = express.Router();

studentRouter.post("/fetchstudent", fetchStudent);
studentRouter.post("/fetchstudentforfaculty", fetchStudentsForFaculty);
studentRouter.post("/createstudentwithcollege", createStudentWithCollege);
studentRouter.put("/updatestudent", updateStudent);
studentRouter.delete("/deletestudent", deleteStudent);
studentRouter.put(
  "/uploadstudentdocuments",
  uploadStudentDocs.array("documents", 8),
  uploadStudentDocumentsController,
);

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

export { studentRouter, applicationRouter, logbookEntryRouter };
