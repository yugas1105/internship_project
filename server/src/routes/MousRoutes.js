import express from "express";
import {uploadMouDocsMiddleware} from "../middleware/MOUsUpload.js";
import {
  createMou,
  deleteMou,
  fetchMou,
  fetchMouByCollege,
  fetchMOUsByCompany,
  updateMou,
  updateMouStatus,
  uploadMouDocs,
} from "../controllers/MousController.js";

const mousRouter = express.Router();

mousRouter.get("/fetchmou", fetchMou);
mousRouter.post("/createmou", createMou);
mousRouter.put("/updatemou", updateMou);
mousRouter.put("/updatemoustatus", updateMouStatus);
mousRouter.delete("/deletemou", deleteMou);
mousRouter.post("/fetchmousbycompany", fetchMOUsByCompany);
mousRouter.post("/fetchmousbycollege", fetchMouByCollege);

mousRouter.put(
  "/uploadmoudocs",
  uploadMouDocsMiddleware.array("mouDocs", 5),
  uploadMouDocs
);

export { mousRouter };
