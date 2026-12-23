
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";

import { Auditlog } from "../models/AuditlogSchema.js";
import { AppError } from "../utils/AppError.js";


// Validate MongoDB ID
const validateId = (id, fieldName = "ID") => {
  if (!id || !isObjectId(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};

// 1. CREATE AUDIT LOG
export const createAuditLog = async (data, requestContext = {}) => {
  const {
    action,
    resourceType,
    resourceId,
    details,
  } = data;

  if (!action || !resourceType) {
    throw new AppError(
      "Action and resource type are required",
      400
    );
  }

  if (resourceId && !isObjectId(resourceId)) {
    throw new AppError("Invalid resource ID", 400);
  }

  const auditLog = await Auditlog.create({
    // Actor information comes from authenticated request,
    // never from the frontend request body.
    actor: requestContext.userId || undefined,
    actorRole: requestContext.userRole || undefined,

    action,
    resourceType,
    resourceId: resourceId || undefined,
    details: details || {},

    ip: requestContext.ip || "",
    userAgent: requestContext.userAgent || "",
  });

  return auditLog;
};


// 2. FETCH AUDIT LOGS
export const fetchAuditLog = async (filters = {}) => {
  const {
    resourceType,
    resourceId,
    actor,
    action,
  } = filters;

  const query = {};

  if (resourceType) {
    query.resourceType = resourceType;
  }

  if (resourceId) {
    validateId(resourceId, "resource ID");
    query.resourceId = resourceId;
  }

  if (actor) {
    validateId(actor, "actor ID");
    query.actor = actor;
  }

  if (action) {
    query.action = action;
  }

  const logs = await Auditlog.find(query)
    .populate("actor", "name email role")
    .sort({ createdAt: -1 })
    .limit(100)
    .lean();

  return logs;
};


// 3. UPDATE AUDIT LOG
export const updateAuditLog = async (auditLogId, updateData) => {
  validateId(auditLogId, "audit log ID");

  // Audit history should not allow actor, IP,
  // timestamp or action identity to be rewritten.
  const allowedFields = [
    "details",
  ];

  const filteredData = {};

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(updateData, field)) {
      filteredData[field] = updateData[field];
    }
  }

  if (Object.keys(filteredData).length === 0) {
    throw new AppError(
      "No valid fields provided for update",
      400
    );
  }

  const updatedLog = await Auditlog.findByIdAndUpdate(
    auditLogId,
    {
      $set: filteredData,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!updatedLog) {
    throw new AppError("Audit log not found", 404);
  }

  return updatedLog;
};


// 4. DELETE AUDIT LOG
export const deleteAuditLog = async (auditLogId) => {
  validateId(auditLogId, "audit log ID");

  const deletedLog = await Auditlog.findByIdAndDelete(
    auditLogId
  );

  if (!deletedLog) {
    throw new AppError("Audit log not found", 404);
  }

  return {
    auditLogId: deletedLog._id,
    message: "Audit log deleted successfully",
  };
};

// import mongoose from "mongoose";

// import { Auditlog } from "../models/AuditlogSchema.js";
// import { AppError } from "../utils/AppError.js";


// // Validate MongoDB ID
// const validateId = (id, fieldName = "ID") => {
//   if (!id || !mongoose.isValidObjectId(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };


// // 1. CREATE AUDIT LOG
// export const createAuditLog = async (data, requestContext = {}) => {
//   const {
//     action,
//     resourceType,
//     resourceId,
//     details,
//   } = data;

//   if (!action || !resourceType) {
//     throw new AppError(
//       "Action and resource type are required",
//       400
//     );
//   }

//   if (resourceId && !mongoose.isValidObjectId(resourceId)) {
//     throw new AppError("Invalid resource ID", 400);
//   }

//   const auditLog = await Auditlog.create({
//     // Actor information comes from authenticated request,
//     // never from the frontend request body.
//     actor: requestContext.userId || undefined,
//     actorRole: requestContext.userRole || undefined,

//     action,
//     resourceType,
//     resourceId: resourceId || undefined,
//     details: details || {},

//     ip: requestContext.ip || "",
//     userAgent: requestContext.userAgent || "",
//   });

//   return auditLog;
// };


// // 2. FETCH AUDIT LOGS
// export const fetchAuditLog = async (filters = {}) => {
//   const {
//     resourceType,
//     resourceId,
//     actor,
//     action,
//   } = filters;

//   const query = {};

//   if (resourceType) {
//     query.resourceType = resourceType;
//   }

//   if (resourceId) {
//     validateId(resourceId, "resource ID");
//     query.resourceId = resourceId;
//   }

//   if (actor) {
//     validateId(actor, "actor ID");
//     query.actor = actor;
//   }

//   if (action) {
//     query.action = action;
//   }

//   const logs = await Auditlog.find(query)
//     .populate("actor", "name email role")
//     .sort({ createdAt: -1 })
//     .limit(100)
//     .lean();

//   return logs;
// };


// // 3. UPDATE AUDIT LOG
// export const updateAuditLog = async (auditLogId, updateData) => {
//   validateId(auditLogId, "audit log ID");

//   // Audit history should not allow actor, IP,
//   // timestamp or action identity to be rewritten.
//   const allowedFields = [
//     "details",
//   ];

//   const filteredData = {};

//   for (const field of allowedFields) {
//     if (Object.prototype.hasOwnProperty.call(updateData, field)) {
//       filteredData[field] = updateData[field];
//     }
//   }

//   if (Object.keys(filteredData).length === 0) {
//     throw new AppError(
//       "No valid fields provided for update",
//       400
//     );
//   }

//   const updatedLog = await Auditlog.findByIdAndUpdate(
//     auditLogId,
//     {
//       $set: filteredData,
//     },
//     {
//       new: true,
//       runValidators: true,
//     }
//   );

//   if (!updatedLog) {
//     throw new AppError("Audit log not found", 404);
//   }

//   return updatedLog;
// };


// // 4. DELETE AUDIT LOG
// export const deleteAuditLog = async (auditLogId) => {
//   validateId(auditLogId, "audit log ID");

//   const deletedLog = await Auditlog.findByIdAndDelete(
//     auditLogId
//   );

//   if (!deletedLog) {
//     throw new AppError("Audit log not found", 404);
//   }

//   return {
//     auditLogId: deletedLog._id,
//     message: "Audit log deleted successfully",
//   };
// };
