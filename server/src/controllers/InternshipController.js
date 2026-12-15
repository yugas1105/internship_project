import mongoose from "mongoose";
import { Industry } from "../models/IndustrySchema.js";
import { InternshipPosting } from "../models/InternshipPostingSchema.js";
import { Internship } from "../models/InternshipSchema.js";

//InternshipPosting Controller
// const createInternshipPosting = async (req, res) => {
//   let reqdata = req.body;
//   try {
//     let result = await InternshipPosting.create(reqdata);
//     res.status(200).json({
//       data: result,
//       message: "Internship Posts Added Successfully",
//     });
//   } catch (error) {
//     res.status(500).json(error);
//   }
// };

const createInternshipPosting = async (req, res) => {
  try {
    const {
      companyId,
      title,
      description,
      collegeFacing,
      location,
      remote,
      slots,
      durationWeeks,
      startDate,
      endDate,
      creditPoints,
      stipend,
      applicationDeadline,
      additionalDocsRequired,
      workflow,
      status,
      tags,
    } = req.body;

    // Validate companyId
    if (!companyId || !mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(400).json({
        success: false,
        message: "Valid companyId is required",
      });
    }

    // Check whether Industry exists
    const companyExists = await Industry.findById(companyId);

    if (!companyExists) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    // Create posting
    const result = await InternshipPosting.create({
      company: companyId,
      title,
      description,
      collegeFacing: collegeFacing || undefined,
      location,
      remote,
      slots,
      durationWeeks,
      startDate,
      endDate,
      creditPoints,
      stipend,
      applicationDeadline,
      additionalDocsRequired,
      workflow,
      status: status || "draft",
      tags,
    });

    return res.status(201).json({
      success: true,
      message: "Internship posting created successfully",
      data: result,
    });
  } catch (error) {
    console.error("Create Internship Posting Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const fetchInternshipPosting = async (req, res) => {
  try {
    let result = await InternshipPosting.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchInternshipPostingByCompanyId = async (req, res) => {
  try {
    const { companyId } = req.body;

    if (!companyId) {
      return res.status(400).json({
        success: false,
        message: "Company ID is required",
      });
    }

    const postings = await InternshipPosting.find({
      company: companyId,
    })
      .populate("company", "name")
      .populate("collegeFacing", "name code")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: postings,
    });
  } catch (error) {
    console.error("Fetch postings error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateInternshipPosting = async (req, res) => {
  try {
    const { internshipPostingId, ...updateData } = req.body;

    const result = await InternshipPosting.findByIdAndUpdate(
      internshipPostingId,
      { $set: updateData },
      { new: true, runValidators: true },
    );

    if (!result) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      data: result,
      message: "Internship Posting updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating user",
      error: error.message,
    });
  }
};

const updateInternshipPostingStatus = async (req, res) => {
  try {
    const { internshipPostingId, status } = req.body;

    // Validate required fields
    if (!internshipPostingId || !status) {
      return res.status(400).json({
        success: false,
        message: "Internship Posting ID and status are required",
      });
    }

    // Validate status
    const allowedStatus = ["draft", "published", "closed", "archived"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    // Update status
    const result = await InternshipPosting.findByIdAndUpdate(
      internshipPostingId,
      { $set: { status } },
      { new: true, runValidators: true },
    );

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Internship posting not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: `Internship posting ${status} successfully`,
      data: result,
    });
  } catch (error) {
    console.error("Update Posting Status Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteInternshipPosting = async (req, res) => {
  try {
    let { internshipPostingId } = req.body;
    let result = await InternshipPosting.findByIdAndDelete({
      _id: internshipPostingId,
    });
    res.status(200).json({
      message: "Internship Posts Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

//Internship Controller
const createInternship = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await Internship.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Internship Added Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchInternship = async (req, res) => {
  try {
    let result = await Internship.find();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateInternship = async (req, res) => {
  try {
    const { internshipId, ...internshipData } = req.body;

    const result = await Internship.findByIdAndUpdate(
      internshipId,
      { $set: internshipData },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      data: result,
      message: "Internship updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Updating Internship",
      error: error.message,
    });
  }
};

let deleteInternship = async (req, res) => {
  try {
    let { internshipId } = req.body;
    let result = await Internship.findByIdAndDelete({
      _id: internshipId,
    });
    res.status(200).json({
      message: "Internships Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const getMyInternshipPostings = async (req, res) => {
  try {
    const { companyId } = req.body;

    if (!companyId) {
      return res.status(400).json({
        success: false,
        message: "Company ID is required",
      });
    }

    const postings = await InternshipPosting.find({
      company: companyId,
    })
      .populate("company", "name")
      .populate("collegeFacing", "name code")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: postings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export {
  createInternshipPosting,
  fetchInternshipPosting,
  deleteInternshipPosting,
  updateInternshipPosting,
  createInternship,
  fetchInternship,
  deleteInternship,
  updateInternship,
  updateInternshipPostingStatus,
  fetchInternshipPostingByCompanyId,
  getMyInternshipPostings,
};
