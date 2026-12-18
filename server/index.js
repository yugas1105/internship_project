import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

import { connectToDatabase } from "./src/config/DBConnections.js";
import {
  auditlogRouter,
  surveyRouter,
  userRouter,
} from "./src/routes/AuthRoutes.js";
import {
  certificateRouter,
  collegeRouter,
  skillassignmentRouter,
  skillmoduleRouter,
  skillsubmissionRouter,
} from "./src/routes/CollegeRoutes.js";
import {
  assessmentRouter,
  industryRouter,
} from "./src/routes/IndustryRoutes.js";
import {
  applicationRouter,
  logbookEntryRouter,
  studentRouter,
} from "./src/routes/StudentRoutes.js";
import {
  internshipPostingRouter,
  internshipRouter,
} from "./src/routes/InternshipRoutes.js";
import { notificationRouter } from "./src/routes/NotificationRoutes.js";
import path from "path";
import { mousRouter } from "./src/routes/MousRoutes.js";
import { errorHandler } from "./src/middleware/errorHandler.js";

const serverApp = express();
serverApp.use(cors());
serverApp.use(bodyParser.json());

connectToDatabase();

serverApp.use("/api", userRouter);
serverApp.use("/api", collegeRouter);
serverApp.use("/api", industryRouter);
serverApp.use("/api", studentRouter);
serverApp.use("/api", auditlogRouter);
serverApp.use("/api", internshipPostingRouter);
serverApp.use("/api", applicationRouter);
serverApp.use("/api", assessmentRouter);
serverApp.use("/api", internshipRouter);
serverApp.use("/api", logbookEntryRouter);
serverApp.use("/api", certificateRouter);
serverApp.use("/api", notificationRouter);
serverApp.use("/api", skillmoduleRouter);
serverApp.use("/api", surveyRouter);
serverApp.use("/api", mousRouter);
serverApp.use("/api", skillassignmentRouter);
serverApp.use("/api", skillsubmissionRouter);

serverApp.use(errorHandler);

serverApp.use(
  "/Uploadimages",
  express.static(path.join(process.cwd(), "Uploadimages"))
);

serverApp.listen(5001, () => {
  console.log("Server is running on port 5001");
});
