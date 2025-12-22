import { MOUs } from "../models/MousSchema.js";

const createMou = async (req, res) => {
  let reqdata = req.body;
  try {
    let result = await MOUs.create(reqdata);
    res.status(200).json({
      data: result,
      message: "MOUs Created Successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const fetchMou = async (req, res) => {
  try {
    let result = await MOUs.find()
      .populate("collegeId", "name contactEmail contactPhone")
      .populate("companyId", "name contactEmail website")
      .populate("uploadedBy", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateMou = async (req, res) => {
  try {
    const { mousId, ...mousData } = req.body;

    const result = await MOUs.findByIdAndUpdate(
      mousId,
      { $set: mousData },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      data: result,
      message: "Mous updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Updating Mous",
      error: error.message,
    });
  }
};

let deleteMou = async (req, res) => {
  try {
    let { mousId } = req.body;
    let result = await MOUs.findByIdAndDelete({
      _id: mousId,
    });
    res.status(200).json({
      message: "MOUs Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

let fetchMOUsByCompany = async (req, res) => {
  let { companyId } = req.body;
  try {
    
    if (!companyId) {
      return res.status(400).json({ message: "companyId is required" });
    }

     const result = await MOUs.find({ companyId })
      .populate("collegeId", "name contactEmail contactPhone")
      .populate("companyId", "name contactEmail website")
      .populate("uploadedBy", "name email")
      .sort({ approachDate: -1 });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

export { createMou, fetchMou, deleteMou, updateMou , fetchMOUsByCompany};
