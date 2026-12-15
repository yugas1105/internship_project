import express from "express";
import {
  createInternship,
  createInternshipPosting,
  deleteInternship,
  deleteInternshipPosting,
  fetchInternship,
  fetchInternshipPosting,
  fetchInternshipPostingByCompanyId,
  getMyInternshipPostings,
  updateInternship,
  updateInternshipPosting,
  updateInternshipPostingStatus,
} from "../controllers/InternshipController.js";

const internshipPostingRouter = express.Router();

internshipPostingRouter.post(
  "/createinternshiposting",
  createInternshipPosting,
);
internshipPostingRouter.post(
  "/fetchinternshippostingbycompanyid",
  fetchInternshipPostingByCompanyId,
);
internshipPostingRouter.get("/fetchinternshiposting", fetchInternshipPosting);
internshipPostingRouter.put("/updateinternshiposting", updateInternshipPosting);
internshipPostingRouter.put(
  "/updateinternshippostingstatus",
  updateInternshipPostingStatus
);
internshipPostingRouter.delete(
  "/deleteinternshiposting",
  deleteInternshipPosting,
);

const internshipRouter = express.Router();

internshipRouter.post("/createinternship", createInternship);
internshipRouter.get("/fetchinternship", fetchInternship);
internshipRouter.put("/updateinternship", updateInternship);
internshipRouter.delete("/deleteinternship", deleteInternship);

internshipRouter.get("/my-internship-postings", getMyInternshipPostings);

export { internshipPostingRouter, internshipRouter };
