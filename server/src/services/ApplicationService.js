
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { Application } from "../models/ApplicationSchema.js";
import { Student } from "../models/StudentSchema.js";
import { InternshipPosting } from "../models/InternshipPostingSchema.js";

import { AppError } from "../utils/AppError.js";

const validateId = (id, fieldName = "ID") => {
  if (!id || !isObjectId(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};

// CREATE APPLICATION
export const createApplication = async (data) => {
  const {
    student,
    posting,
    resumeFileId,
    coverLetter
  } = data;

  if (!student || !posting) {
    throw new AppError("Student and posting are required", 400);
  }

  validateId(student, "student ID");
  validateId(posting, "posting ID");

  const studentExists = await Student.findOne({
    _id: student,
    softDeleted: { $ne: true }
  });

  if (!studentExists) {
    throw new AppError("Student not found", 404);
  }

  const postingDoc = await InternshipPosting.findById(posting);

  if (!postingDoc) {
    throw new AppError("Internship posting not found", 404);
  }

  if (postingDoc.status !== "published") {
    throw new AppError("This internship posting is not open for applications", 400);
  }

  if (postingDoc.applicationDeadline && postingDoc.applicationDeadline < new Date()) {
    throw new AppError("The application deadline for this posting has passed", 400);
  }

  const application = await Application.create({
    student,
    posting,
    resumeFileId,
    coverLetter
  });

  return application;
};

// FETCH APPLICATIONS
export const fetchApplication = async (filters = {}) => {
  const query = {};

  if (filters.student) {
    validateId(filters.student, "student ID");
    query.student = filters.student;
  }

  if (filters.posting) {
    validateId(filters.posting, "posting ID");
    query.posting = filters.posting;
  }

  if (filters.status) {
    const allowedStatuses = [
      "applied",
      "faculty_shortlisted",
      "company_shortlisted",
      "interview",
      "offered",
      "accepted",
      "rejected",
      "withdrawn"
    ];

    if (!allowedStatuses.includes(filters.status)) {
      throw new AppError("Invalid application status", 400);
    }

    query.status = filters.status;
  }

  return Application.find(query)
    .populate({
      path: "student",
      populate: {
        path: "user",
        select: "name email phone profileImage"
      }
    })
    .populate("posting")
    .sort({ createdAt: -1 });
};

// UPDATE APPLICATION
export const updateApplication = async (applicationId, data) => {
  validateId(applicationId, "applicationId");

  const allowedFields = [
    "resumeFileId",
    "coverLetter"
  ];

  const updateData = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updateData[field] = data[field];
    }
  }

  if (Object.keys(updateData).length === 0) {
    throw new AppError(
      "No valid fields provided for update (use /updateapplicationstatus to change the status)",
      400
    );
  }

  const application = await Application.findByIdAndUpdate(
    applicationId,
    { $set: updateData },
    {
      new: true,
      runValidators: true
    }
  );

  if (!application) {
    throw new AppError("Application not found", 404);
  }

  return application;
};

// DELETE APPLICATION
export const deleteApplication = async (applicationId) => {
  validateId(applicationId, "applicationId");

  const application = await Application.findByIdAndDelete(applicationId);

  if (!application) {
    throw new AppError("Application not found", 404);
  }

  return application;
};


// UPDATE APPLICATION STATUS (shortlist / interview / offer ...)
const STATUS_FLOW = {
  applied: ["faculty_shortlisted", "company_shortlisted", "rejected", "withdrawn"],
  faculty_shortlisted: ["company_shortlisted", "rejected", "withdrawn"],
  company_shortlisted: ["interview", "offered", "rejected", "withdrawn"],
  interview: ["offered", "rejected", "withdrawn"],
  offered: ["accepted", "rejected", "withdrawn"],
  accepted: ["withdrawn"],
  rejected: [],
  withdrawn: []
};

export const updateApplicationStatus = async (applicationId, data = {}) => {
  validateId(applicationId, "applicationId");

  const { status, note, by, role, feedbackFromCompany } = data;

  if (!Object.prototype.hasOwnProperty.call(STATUS_FLOW, status)) {
    throw new AppError("Invalid application status", 400);
  }

  if (by !== undefined && by !== null && by !== "") {
    validateId(by, "by (user ID)");
  }

  const application = await Application.findById(applicationId);

  if (!application) {
    throw new AppError("Application not found", 404);
  }

  if (!STATUS_FLOW[application.status].includes(status)) {
    throw new AppError(
      `Cannot change status from '${application.status}' to '${status}'`,
      400
    );
  }

  application.history.push({
    by: by || undefined,
    role: typeof role === "string" ? role : undefined,
    action: `${application.status} -> ${status}`,
    at: new Date(),
    note: typeof note === "string" ? note : undefined
  });

  application.status = status;

  if (typeof feedbackFromCompany === "string") {
    application.feedbackFromCompany = feedbackFromCompany;
  }

  await application.save();

  return application;
};

// import mongoose from "mongoose";

// import { Application } from "../models/ApplicationSchema.js";
// import { Student } from "../models/StudentSchema.js";

// import { AppError } from "../utils/AppError.js";

// const validateId = (id, fieldName = "ID") => {
//   if (!id || !mongoose.Types.ObjectId.isValid(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };

// // CREATE APPLICATION
// export const createApplication = async (data) => {
//   const {
//     student,
//     posting,
//     resumeFileId,
//     coverLetter
//   } = data;

//   if (!student || !posting) {
//     throw new AppError("Student and posting are required", 400);
//   }

//   validateId(student, "student ID");
//   validateId(posting, "posting ID");

//   const studentExists = await Student.findOne({
//     _id: student,
//     softDeleted: { $ne: true }
//   });

//   if (!studentExists) {
//     throw new AppError("Student not found", 404);
//   }

//   const application = await Application.create({
//     student,
//     posting,
//     resumeFileId,
//     coverLetter
//   });

//   return application;
// };

// // FETCH APPLICATIONS
// export const fetchApplication = async (filters = {}) => {
//   const query = {};

//   if (filters.student) {
//     validateId(filters.student, "student ID");
//     query.student = filters.student;
//   }

//   if (filters.posting) {
//     validateId(filters.posting, "posting ID");
//     query.posting = filters.posting;
//   }

//   if (filters.status) {
//     const allowedStatuses = [
//       "applied",
//       "faculty_shortlisted",
//       "company_shortlisted",
//       "interview",
//       "offered",
//       "accepted",
//       "rejected",
//       "withdrawn"
//     ];

//     if (!allowedStatuses.includes(filters.status)) {
//       throw new AppError("Invalid application status", 400);
//     }

//     query.status = filters.status;
//   }

//   return Application.find(query)
//     .populate({
//       path: "student",
//       populate: {
//         path: "user",
//         select: "name email phone profileImage"
//       }
//     })
//     .populate("posting")
//     .sort({ createdAt: -1 });
// };

// // UPDATE APPLICATION
// export const updateApplication = async (applicationId, data) => {
//   validateId(applicationId, "applicationId");

//   const allowedFields = [
//     "resumeFileId",
//     "coverLetter"
//   ];

//   const updateData = {};

//   for (const field of allowedFields) {
//     if (data[field] !== undefined) {
//       updateData[field] = data[field];
//     }
//   }

//   const application = await Application.findByIdAndUpdate(
//     applicationId,
//     { $set: updateData },
//     {
//       new: true,
//       runValidators: true
//     }
//   );

//   if (!application) {
//     throw new AppError("Application not found", 404);
//   }

//   return application;
// };

// // DELETE APPLICATION
// export const deleteApplication = async (applicationId) => {
//   validateId(applicationId, "applicationId");

//   const application = await Application.findByIdAndDelete(applicationId);

//   if (!application) {
//     throw new AppError("Application not found", 404);
//   }

//   return application;
// };
