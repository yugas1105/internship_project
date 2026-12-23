import * as auditLogService from "../services/AuditlogService.js";
import { sendResponse } from "../utils/response.js";


// CREATE AUDIT LOG
export const createAuditLog = async (req, res) => {
  const requestContext = {
    userId: req.user?._id || req.user?.id,
    userRole: req.user?.role,
    ip: req.ip,
    userAgent: req.get("user-agent"),
  };

  const result = await auditLogService.createAuditLog(
    req.body,
    requestContext
  );

  return sendResponse(
    res,
    201,
    "Audit log created successfully",
    result
  );
};


// FETCH AUDIT LOGS
export const fetchAuditLog = async (req, res) => {
  const result = await auditLogService.fetchAuditLog(
    req.query
  );

  return sendResponse(
    res,
    200,
    "Audit logs fetched successfully",
    result
  );
};


// UPDATE AUDIT LOG
export const updateAuditLog = async (req, res) => {
  const { auditLogId } = req.body;

  const result = await auditLogService.updateAuditLog(
    auditLogId,
    req.body
  );

  return sendResponse(
    res,
    200,
    "Audit log updated successfully",
    result
  );
};


// DELETE AUDIT LOG
export const deleteAuditLog = async (req, res) => {
  const { auditLogId } = req.body;

  const result = await auditLogService.deleteAuditLog(
    auditLogId
  );

  return sendResponse(
    res,
    200,
    "Audit log deleted successfully",
    result
  );
};

// import * as auditLogService from "../services/AuditlogService.js";
// import { sendResponse } from "../utils/response.js";


// // CREATE AUDIT LOG
// export const createAuditLog = async (req, res) => {
//   const requestContext = {
//     userId: req.user?._id || req.user?.id,
//     userRole: req.user?.role,
//     ip: req.ip,
//     userAgent: req.get("user-agent"),
//   };

//   const result = await auditLogService.createAuditLog(
//     req.body,
//     requestContext
//   );

//   return sendResponse(
//     res,
//     201,
//     "Audit log created successfully",
//     result
//   );
// };


// // FETCH AUDIT LOGS
// export const fetchAuditLog = async (req, res) => {
//   const result = await auditLogService.fetchAuditLog(
//     req.query
//   );

//   return sendResponse(
//     res,
//     200,
//     "Audit logs fetched successfully",
//     result
//   );
// };


// // UPDATE AUDIT LOG
// export const updateAuditLog = async (req, res) => {
//   const { auditLogId } = req.body;

//   const result = await auditLogService.updateAuditLog(
//     auditLogId,
//     req.body
//   );

//   return sendResponse(
//     res,
//     200,
//     "Audit log updated successfully",
//     result
//   );
// };


// // DELETE AUDIT LOG
// export const deleteAuditLog = async (req, res) => {
//   const { auditLogId } = req.body;

//   const result = await auditLogService.deleteAuditLog(
//     auditLogId
//   );

//   return sendResponse(
//     res,
//     200,
//     "Audit log deleted successfully",
//     result
//   );
// };
