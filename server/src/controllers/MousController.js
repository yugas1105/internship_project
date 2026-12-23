
import {
  createMou as createMouService,
  fetchMou as fetchMouService,
  deleteMou as deleteMouService,
  updateMou as updateMouService,
  updateMouStatus as updateMouStatusService,
  fetchMOUsByCompany as fetchMOUsByCompanyService,
  uploadMouDocs as uploadMouDocsService,
  fetchMouByCollege as fetchMouByCollegeService
} from "../services/MouService.js";

// CREATE
export const createMou = async (req, res) => {
  const result = await createMouService(req.body);

  return res.status(201).json({
    data: result,
    message: "MOUs Created Successfully"
  });
};

// FETCH ALL
export const fetchMou = async (req, res) => {
  const result = await fetchMouService();

  return res.status(200).json(result);
};

// UPDATE
export const updateMou = async (req, res) => {
  // Both spellings are accepted: mousId (original) and mouId (used by the other MoU endpoints)
  const { mousId, mouId, ...mousData } = req.body;

  const result = await updateMouService(mousId ?? mouId, mousData);

  return res.status(200).json({
    data: result,
    message: "Mous updated successfully"
  });
};

// DELETE
export const deleteMou = async (req, res) => {
  const result = await deleteMouService(req.body.mousId ?? req.body.mouId);

  return res.status(200).json({
    data: result,
    message: "MOUs Deleted"
  });
};

// FETCH BY COMPANY
export const fetchMOUsByCompany = async (req, res) => {
  const result = await fetchMOUsByCompanyService(req.body.companyId);

  return res.status(200).json(result);
};

// FETCH BY COLLEGE
export const fetchMouByCollege = async (req, res) => {
  const result = await fetchMouByCollegeService(req.body.collegeId);

  return res.status(200).json(result);
};

// UPDATE STATUS
export const updateMouStatus = async (req, res) => {
  const { mouId, mousId, status } = req.body;

  const result = await updateMouStatusService(mouId ?? mousId, status);

  return res.status(200).json({
    message: "MoU status updated successfully",
    data: result
  });
};

// UPLOAD DOCUMENTS
export const uploadMouDocs = async (req, res) => {
  const { mouId, mousId, docNames } = req.body;

  const result = await uploadMouDocsService(
    mouId ?? mousId,
    req.files,
    docNames
  );

  return res.status(200).json({
    message: "Documents uploaded successfully",
    data: result
  });
};

// import {
//   createMou as createMouService,
//   fetchMou as fetchMouService,
//   deleteMou as deleteMouService,
//   updateMou as updateMouService,
//   updateMouStatus as updateMouStatusService,
//   fetchMOUsByCompany as fetchMOUsByCompanyService,
//   uploadMouDocs as uploadMouDocsService,
//   fetchMouByCollege as fetchMouByCollegeService
// } from "../services/MouService.js";

// // CREATE
// export const createMou = async (req, res) => {
//   const result = await createMouService(req.body);

//   return res.status(201).json({
//     data: result,
//     message: "MOUs Created Successfully"
//   });
// };

// // FETCH ALL
// export const fetchMou = async (req, res) => {
//   const result = await fetchMouService();

//   return res.status(200).json(result);
// };

// // UPDATE
// export const updateMou = async (req, res) => {
//   const { mousId, ...mousData } = req.body;

//   const result = await updateMouService(mousId, mousData);

//   return res.status(200).json({
//     data: result,
//     message: "Mous updated successfully"
//   });
// };

// // DELETE
// export const deleteMou = async (req, res) => {
//   const result = await deleteMouService(req.body.mousId);

//   return res.status(200).json({
//     data: result,
//     message: "MOUs Deleted"
//   });
// };

// // FETCH BY COMPANY
// export const fetchMOUsByCompany = async (req, res) => {
//   const result = await fetchMOUsByCompanyService(req.body.companyId);

//   return res.status(200).json(result);
// };

// // FETCH BY COLLEGE
// export const fetchMouByCollege = async (req, res) => {
//   const result = await fetchMouByCollegeService(req.body.collegeId);

//   return res.status(200).json(result);
// };

// // UPDATE STATUS
// export const updateMouStatus = async (req, res) => {
//   const { mouId, status } = req.body;

//   const result = await updateMouStatusService(mouId, status);

//   return res.status(200).json({
//     message: "MoU status updated successfully",
//     data: result
//   });
// };

// // UPLOAD DOCUMENTS
// export const uploadMouDocs = async (req, res) => {
//   const { mouId, docNames } = req.body;

//   const result = await uploadMouDocsService(
//     mouId,
//     req.files,
//     docNames
//   );

//   return res.status(200).json({
//     message: "Documents uploaded successfully",
//     data: result
//   });
// };
