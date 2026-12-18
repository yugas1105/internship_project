import express from "express";
import { createUser, doLogin } from "../controllers/AuthController.js";
import { upload } from "../middleware/FileUploadMiddleware.js";
import {
  createFacultyUserWithCollege,
  fetchFacultyByCollege,
  fetchUser,
  updateUser,
  deleteUser,
  updateProfileImage,
} from "../controllers/UserController.js";
import {
  createAuditLog,
  deleteAuditLog,
  fetchAuditLog,
  updateAuditLog,
} from "../controllers/AuditlogController.js";
import {
  createSurvey,
  deleteSurvey,
  fetchSurvey,
  updateSurvey,
} from "../controllers/SurveyController.js";
const userRouter = express.Router();

userRouter.post("/createuser", upload.single("profileImage"), createUser);
userRouter.post("/dologin", doLogin);
userRouter.post(
  "/createfacultyuserwithcollege",
  upload.single("profileImage"),
  createFacultyUserWithCollege,
);
userRouter.post("/fetchfacultybycollege", fetchFacultyByCollege);
userRouter.get("/fetchuser", fetchUser);
userRouter.delete("/deleteuser", deleteUser);
userRouter.put("/updateuser", updateUser);
userRouter.put(
  "/updateprofileimage",
  upload.single("profileImage"),
  updateProfileImage,
);

const auditlogRouter = express.Router();

auditlogRouter.post("/createauditlog", createAuditLog);
auditlogRouter.get("/fetchauditlog", fetchAuditLog);
auditlogRouter.delete("/deleteauditlog", deleteAuditLog);
auditlogRouter.put("/updateauditlog", updateAuditLog);

const surveyRouter = express.Router();

surveyRouter.post("/createsurvey", createSurvey);
surveyRouter.get("/fetchsurvey", fetchSurvey);
surveyRouter.delete("/deletesurvey", deleteSurvey);
surveyRouter.put("/updatesurvey", updateSurvey);

export { userRouter, auditlogRouter, surveyRouter };
