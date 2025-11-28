import express from "express";
import { createAuditLog, createSurvey, createUser, deleteAuditLog, deleteSurvey, deleteUser, doLogin, fetchAuditLog, fetchSurvey, fetchUser, updateAuditLog, updateSurvey, updateUser } from "../controllers/AuthController.js";

const userRouter = express.Router();

userRouter.post("/createuser", createUser);
userRouter.post("/dologin", doLogin);
userRouter.get("/fetchuser", fetchUser);
userRouter.delete("/deleteuser", deleteUser);
userRouter.put("/updateuser", updateUser);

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
