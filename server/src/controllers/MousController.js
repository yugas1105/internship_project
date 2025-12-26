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
      .populate(
        "collegeId",
        "name contactEmail contactPhone code address district state"
      )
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
      .populate(
        "collegeId",
        "name contactEmail contactPhone address district state"
      )
      .populate("companyId", "name contactEmail website")
      .populate("uploadedBy", "name email")
      .sort({ approachDate: -1 });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// fetch MOUs by college
const fetchMouByCollege = async (req, res) => {
  try {
    const { collegeId } = req.body;

    if (!collegeId) {
      return res.status(400).json({ message: "collegeId is required" });
    }

    const mous = await MOUs.find({ collegeId })
      .populate("companyId", "name contactEmail website")
      .populate(
        "collegeId",
        "name contactEmail contactPhone address district state"
      )
      .sort({ approachDate: -1 });

    res.status(200).json(mous);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateMouStatus = async (req, res) => {
  try {
    const { mouId, status } = req.body;

    if (!mouId || !status) {
      return res.status(400).json({
        message: "mouId and status are required",
      });
    }

    const updateData = { status };

    if (status === "Accepted") {
      updateData.signedAt = new Date();
    }

    const result = await MOUs.findByIdAndUpdate(mouId, updateData, {
      new: true,
    })
      .populate("collegeId")
      .populate("companyId")
      .populate("uploadedBy", "name email");

    res.status(200).json({
      message: "MoU status updated successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update MoU status",
      error: error.message,
    });
  }
};

const uploadMouDocs = async (req, res) => {
  try {
    const { mouId, docName } = req.body;

    if (!mouId) {
      return res.status(400).json({ message: "mouId is required" });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    // Get uploaded file names
    const uploadedFiles = req.files.map((file) => file.filename);

    const result = await MOUs.findByIdAndUpdate(
      mouId,
      {
        docName,
        $push: { mouDocs: { $each: uploadedFiles } },
        status: "Accepted",
      },
      { new: true }
    );

    res.status(200).json({
      message: "MoU documents uploaded successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to upload MoU documents",
      error: error.message,
    });
  }
};

export {
  createMou,
  fetchMou,
  deleteMou,
  updateMou,
  updateMouStatus,
  fetchMOUsByCompany,
  uploadMouDocs,
  fetchMouByCollege,
};
