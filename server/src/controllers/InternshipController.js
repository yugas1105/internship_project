import { InternshipPosting } from "../models/InternshipPostingSchema.js";
import { Internship } from "../models/InternshipSchema.js";

//InternshipPosting Controller
const createInternshipPosting = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await InternshipPosting.create(reqdata);
    res.status(200).json({
      data: result,
      message: "Internship Posts Added Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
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

const updateInternshipPosting = async (req, res) => {
  try {
    const { internshipPostingId, ...updateData } = req.body;

    const result = await InternshipPosting.findByIdAndUpdate(
      internshipPostingId,
      { $set: updateData },
      { new: true, runValidators: true }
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

let deleteInternshipPosting = async (req, res) => {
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


// FETCH INTERNSHIPS
export const fetchInternship = async (req, res) => {
  const result = await internshipService.fetchInternship();

  return sendResponse(
    res,
    200,
    "Internships fetched successfully",
    result
  );
};


// UPDATE INTERNSHIP
export const updateInternship = async (req, res) => {
  const { internshipId, ...updateData } = req.body;

    const result = await Internship.findByIdAndUpdate(
      internshipId,
      { $set: internshipData },
      { new: true, runValidators: true }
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

export {
  createInternshipPosting,
  fetchInternshipPosting,
  deleteInternshipPosting,
  updateInternshipPosting,
  createInternship,
  fetchInternship,
  deleteInternship,
  updateInternship,
};
