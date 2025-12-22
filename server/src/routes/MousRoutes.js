import express from "express";
import {
  createMou,
  deleteMou,
  fetchMou,
  fetchMOUsByCompany,
  updateMou,
} from "../controllers/MousController.js";

const mousRouter = express.Router();

mousRouter.get("/fetchmou", fetchMou);
mousRouter.post("/createmou", createMou);
mousRouter.put("/updatemou", updateMou);
mousRouter.delete("/deletemou", deleteMou);
mousRouter.post("/fetchmousbycompany", fetchMOUsByCompany);

export { mousRouter };
