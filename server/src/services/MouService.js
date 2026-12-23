
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { MOUs } from "../models/MousSchema.js";
import { College } from "../models/CollegeSchema.js";
import { Industry } from "../models/IndustrySchema.js";

import path from "path";
import { AppError } from "../utils/AppError.js";
import { assertFileSignature, moveFile } from "../middleware/UploadHelpers.js";

const validateId = (id, fieldName = "ID") => {
  if (!id || !isObjectId(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};

const MOU_STATUSES = [
  "Pending",
  "Processing",
  "Rejected",
  "Accepted"
];

const MOU_POPULATE = [
  {
    path: "collegeId",
    select: "name contactEmail contactPhone code address district state"
  },
  {
    path: "companyId",
    select: "name contactEmail website address tags"
  },
  {
    path: "uploadedBy",
    select: "name email"
  }
];

// CREATE MOU
export const createMou = async (data) => {
  const { collegeId, companyId, uploadedBy, approachDate } = data;

  if (!collegeId || !companyId) {
    throw new AppError("College and company are required", 400);
  }

  validateId(collegeId, "collegeId");
  validateId(companyId, "companyId");

  if (uploadedBy) {
    validateId(uploadedBy, "uploadedBy");
  }

  const [college, company] = await Promise.all([
    College.findById(collegeId),
    Industry.findById(companyId)
  ]);

  if (!college) {
    throw new AppError("College not found", 404);
  }

  if (!company) {
    throw new AppError("Company not found", 404);
  }

  const mouData = {
    collegeId,
    companyId,
    uploadedBy
  };

  if (approachDate !== undefined) {
    const parsedDate = new Date(approachDate);

    if (Number.isNaN(parsedDate.getTime())) {
      throw new AppError("Invalid approach date", 400);
    }

    mouData.approachDate = parsedDate;
  }

  const duplicate = await MOUs.findOne({
    collegeId,
    companyId,
    status: { $in: ["Pending", "Processing", "Accepted"] }
  });

  if (duplicate) {
    throw new AppError(
      `An MoU between this college and company already exists (status: ${duplicate.status})`,
      409
    );
  }

  const mou = await MOUs.create(mouData);

  return mou;
};

// FETCH ALL MOUS
export const fetchMou = async () => {
  return MOUs.find()
    .populate(MOU_POPULATE)
    .sort({ createdAt: -1 });
};

// FETCH MOUS BY COMPANY
export const fetchMOUsByCompany = async (companyId) => {
  validateId(companyId, "companyId");

  const company = await Industry.findById(companyId);

  if (!company) {
    throw new AppError("Company not found", 404);
  }

  return MOUs.find({ companyId })
    .populate(MOU_POPULATE)
    .sort({ approachDate: -1 });
};

// FETCH MOUS BY COLLEGE
export const fetchMouByCollege = async (collegeId) => {
  validateId(collegeId, "collegeId");

  const college = await College.findById(collegeId);

  if (!college) {
    throw new AppError("College not found", 404);
  }

  return MOUs.find({ collegeId })
    .populate(MOU_POPULATE)
    .sort({ approachDate: -1 });
};

// UPDATE MOU DETAILS
export const updateMou = async (mouId, data) => {
  validateId(mouId, "mouId");

  // Do not allow status or signedAt through this endpoint.
  const allowedFields = [
    "approachDate"
  ];

  const updateData = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  if (updateData.approachDate !== undefined) {
    updateData.approachDate = new Date(updateData.approachDate);

    if (Number.isNaN(updateData.approachDate.getTime())) {
      throw new AppError("Invalid approach date", 400);
    }
  }

  if (Object.keys(updateData).length === 0) {
    throw new AppError("No valid fields provided for update", 400);
  }

  const mou = await MOUs.findByIdAndUpdate(
    mouId,
    { $set: updateData },
    {
      new: true,
      runValidators: true
    }
  ).populate(MOU_POPULATE);

  if (!mou) {
    throw new AppError("MoU not found", 404);
  }

  return mou;
};

// DELETE MOU
export const deleteMou = async (mouId) => {
  validateId(mouId, "mouId");

  const mou = await MOUs.findByIdAndDelete(mouId);

  if (!mou) {
    throw new AppError("MoU not found", 404);
  }

  return mou;
};

// UPDATE MOU STATUS
export const updateMouStatus = async (mouId, status) => {
  validateId(mouId, "mouId");

  if (!MOU_STATUSES.includes(status)) {
    throw new AppError("Invalid MoU status", 400);
  }

  const updateData = { status };

  if (status === "Accepted") {
    updateData.signedAt = new Date();
  } else {
    updateData.signedAt = null;
  }

  const mou = await MOUs.findByIdAndUpdate(
    mouId,
    { $set: updateData },
    {
      new: true,
      runValidators: true
    }
  ).populate(MOU_POPULATE);

  if (!mou) {
    throw new AppError("MoU not found", 404);
  }

  return mou;
};

// UPLOAD MOU DOCUMENTS
export const uploadMouDocs = async (mouId, files, docNames) => {
  validateId(mouId, "mouId");

  if (!files || files.length === 0) {
    throw new AppError("No documents uploaded", 400);
  }

  const names = Array.isArray(docNames)
    ? docNames
    : docNames
      ? [docNames]
      : [];

  if (names.length !== files.length) {
    throw new AppError(
      "Provide one document name for each uploaded file",
      400
    );
  }

  const hasInvalidName = names.some(
    (name) => typeof name !== "string" || !name.trim()
  );

  if (hasInvalidName) {
    throw new AppError("Every document must have a valid name", 400);
  }

  const mou = await MOUs.findById(mouId);

  if (!mou) {
    throw new AppError("MoU not found", 404);
  }

  for (const file of files) {
    await assertFileSignature(file, "pdf");
  }

  // Everything is valid: move the files from the private temp folder into the public one
  const mouDir = path.join(process.cwd(), "Uploadimages", "MOUs");

  for (const file of files) {
    await moveFile(file.path, path.join(mouDir, file.filename));
  }

  const docs = files.map((file, index) => ({
    uploadedDocs: file.filename,
    docName: names[index].trim(),
    docURL: `/Uploadimages/MOUs/${file.filename}`
  }));

  mou.mouDocs.push(...docs);

  await mou.save();

  return mou;
};

// import mongoose from "mongoose";

// import { MOUs } from "../models/MousSchema.js";
// import { College } from "../models/CollegeSchema.js";
// import { Industry } from "../models/IndustrySchema.js";

// import { AppError } from "../utils/AppError.js";

// const validateId = (id, fieldName = "ID") => {
//   if (!id || !mongoose.Types.ObjectId.isValid(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };

// const MOU_STATUSES = [
//   "Pending",
//   "Processing",
//   "Rejected",
//   "Accepted"
// ];

// const MOU_POPULATE = [
//   {
//     path: "collegeId",
//     select: "name contactEmail contactPhone code address district state"
//   },
//   {
//     path: "companyId",
//     select: "name contactEmail website address tags"
//   },
//   {
//     path: "uploadedBy",
//     select: "name email"
//   }
// ];

// // CREATE MOU
// export const createMou = async (data) => {
//   const { collegeId, companyId, uploadedBy, approachDate } = data;

//   if (!collegeId || !companyId) {
//     throw new AppError("College and company are required", 400);
//   }

//   validateId(collegeId, "collegeId");
//   validateId(companyId, "companyId");

//   if (uploadedBy) {
//     validateId(uploadedBy, "uploadedBy");
//   }

//   const [college, company] = await Promise.all([
//     College.findById(collegeId),
//     Industry.findById(companyId)
//   ]);

//   if (!college) {
//     throw new AppError("College not found", 404);
//   }

//   if (!company) {
//     throw new AppError("Company not found", 404);
//   }

//   const mouData = {
//     collegeId,
//     companyId,
//     uploadedBy
//   };

//   if (approachDate !== undefined) {
//     const parsedDate = new Date(approachDate);

//     if (Number.isNaN(parsedDate.getTime())) {
//       throw new AppError("Invalid approach date", 400);
//     }

//     mouData.approachDate = parsedDate;
//   }

//   const mou = await MOUs.create(mouData);

//   return mou;
// };

// // FETCH ALL MOUS
// export const fetchMou = async () => {
//   return MOUs.find()
//     .populate(MOU_POPULATE)
//     .sort({ createdAt: -1 });
// };

// // FETCH MOUS BY COMPANY
// export const fetchMOUsByCompany = async (companyId) => {
//   validateId(companyId, "companyId");

//   const company = await Industry.findById(companyId);

//   if (!company) {
//     throw new AppError("Company not found", 404);
//   }

//   return MOUs.find({ companyId })
//     .populate(MOU_POPULATE)
//     .sort({ approachDate: -1 });
// };

// // FETCH MOUS BY COLLEGE
// export const fetchMouByCollege = async (collegeId) => {
//   validateId(collegeId, "collegeId");

//   const college = await College.findById(collegeId);

//   if (!college) {
//     throw new AppError("College not found", 404);
//   }

//   return MOUs.find({ collegeId })
//     .populate(MOU_POPULATE)
//     .sort({ approachDate: -1 });
// };

// // UPDATE MOU DETAILS
// export const updateMou = async (mouId, data) => {
//   validateId(mouId, "mouId");

//   // Do not allow status or signedAt through this endpoint.
//   const allowedFields = [
//     "approachDate"
//   ];

//   const updateData = {};

//   for (const field of allowedFields) {
//     if (data[field] !== undefined) {
//       updateData[field] = data[field];
//     }
//   }

//   if (updateData.approachDate !== undefined) {
//     updateData.approachDate = new Date(updateData.approachDate);

//     if (Number.isNaN(updateData.approachDate.getTime())) {
//       throw new AppError("Invalid approach date", 400);
//     }
//   }

//   const mou = await MOUs.findByIdAndUpdate(
//     mouId,
//     { $set: updateData },
//     {
//       new: true,
//       runValidators: true
//     }
//   ).populate(MOU_POPULATE);

//   if (!mou) {
//     throw new AppError("MoU not found", 404);
//   }

//   return mou;
// };

// // DELETE MOU
// export const deleteMou = async (mouId) => {
//   validateId(mouId, "mouId");

//   const mou = await MOUs.findByIdAndDelete(mouId);

//   if (!mou) {
//     throw new AppError("MoU not found", 404);
//   }

//   return mou;
// };

// // UPDATE MOU STATUS
// export const updateMouStatus = async (mouId, status) => {
//   validateId(mouId, "mouId");

//   if (!MOU_STATUSES.includes(status)) {
//     throw new AppError("Invalid MoU status", 400);
//   }

//   const updateData = { status };

//   if (status === "Accepted") {
//     updateData.signedAt = new Date();
//   } else {
//     updateData.signedAt = null;
//   }

//   const mou = await MOUs.findByIdAndUpdate(
//     mouId,
//     { $set: updateData },
//     {
//       new: true,
//       runValidators: true
//     }
//   ).populate(MOU_POPULATE);

//   if (!mou) {
//     throw new AppError("MoU not found", 404);
//   }

//   return mou;
// };

// // UPLOAD MOU DOCUMENTS
// export const uploadMouDocs = async (mouId, files, docNames) => {
//   validateId(mouId, "mouId");

//   if (!files || files.length === 0) {
//     throw new AppError("No documents uploaded", 400);
//   }

//   const names = Array.isArray(docNames)
//     ? docNames
//     : docNames
//       ? [docNames]
//       : [];

//   if (names.length !== files.length) {
//     throw new AppError(
//       "Provide one document name for each uploaded file",
//       400
//     );
//   }

//   const hasInvalidName = names.some(
//     (name) => typeof name !== "string" || !name.trim()
//   );

//   if (hasInvalidName) {
//     throw new AppError("Every document must have a valid name", 400);
//   }

//   const mou = await MOUs.findById(mouId);

//   if (!mou) {
//     throw new AppError("MoU not found", 404);
//   }

//   const docs = files.map((file, index) => ({
//     uploadedDocs: file.filename,
//     docName: names[index].trim(),
//     docURL: `/Uploadimages/MOUs/${file.filename}`
//   }));

//   mou.mouDocs.push(...docs);

//   await mou.save();

//   return mou;
// };
