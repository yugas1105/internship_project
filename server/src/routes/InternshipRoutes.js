import express from "express";
import {
    createInternship,
  createInternshipPosting,
  deleteInternship,
  deleteInternshipPosting,
  fetchInternship,
  fetchInternshipPosting,
  updateInternship,
  updateInternshipPosting,
} from "../controllers/InternshipController.js";

const internshipPostingRouter = express.Router();

internshipPostingRouter.post(
  "/createinternshiposting",
  createInternshipPosting
);
internshipPostingRouter.get("/fetchinternshiposting", fetchInternshipPosting);
internshipPostingRouter.put("/updateinternshiposting", updateInternshipPosting);
internshipPostingRouter.delete(
  "/deleteinternshiposting",
  deleteInternshipPosting
);

const internshipRouter = express.Router();

internshipRouter.post("/createinternship", createInternship);
internshipRouter.get("/fetchinternship", fetchInternship);
internshipRouter.put("/updateinternship", updateInternship);
internshipRouter.delete("/deleteinternship", deleteInternship);

export { internshipPostingRouter, internshipRouter };
