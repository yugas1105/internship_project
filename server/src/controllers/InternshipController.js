import * as internshipService from "../services/InternshipService.js";
import { sendResponse } from "../utils/response.js";

// CREATE INTERNSHIP POSTING
export const createInternshipPosting = async (req, res) => {
  const result = await internshipService.createInternshipPosting(req.body);

  return sendResponse(
    res,
    201,
    "Internship posting created successfully",
    result
  );
};


// FETCH ALL POSTINGS
export const fetchInternshipPosting = async (req, res) => {
  const result = await internshipService.fetchInternshipPosting(req.query);

  return sendResponse(
    res,
    200,
    "Internship postings fetched successfully",
    result
  );
};


// FETCH POSTINGS BY COMPANY
export const fetchInternshipPostingByCompanyId = async (req, res) => {
  const { companyId } = req.body;

  const result =
    await internshipService.fetchInternshipPostingByCompanyId(companyId);

  return sendResponse(
    res,
    200,
    "Company internship postings fetched successfully",
    result
  );
};


// UPDATE POSTING
export const updateInternshipPosting = async (req, res) => {
  const { internshipPostingId, ...updateData } = req.body;

  const result = await internshipService.updateInternshipPosting(
    internshipPostingId,
    updateData
  );

  return sendResponse(
    res,
    200,
    "Internship posting updated successfully",
    result
  );
};


// UPDATE POSTING STATUS
export const updateInternshipPostingStatus = async (req, res) => {
  const { internshipPostingId, status } = req.body;

  const result = await internshipService.updateInternshipPostingStatus(
    internshipPostingId,
    status
  );

  return sendResponse(
    res,
    200,
    `Internship posting ${status} successfully`,
    result
  );
};


// DELETE POSTING
export const deleteInternshipPosting = async (req, res) => {
  const { internshipPostingId } = req.body;

  const result =
    await internshipService.deleteInternshipPosting(internshipPostingId);

  return sendResponse(
    res,
    200,
    "Internship posting deleted successfully",
    result
  );
};


// CREATE INTERNSHIP
export const createInternship = async (req, res) => {
  const result = await internshipService.createInternship(req.body);

  return sendResponse(
    res,
    201,
    "Internship created successfully",
    result
  );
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

  const result = await internshipService.updateInternship(
    internshipId,
    updateData
  );

  return sendResponse(
    res,
    200,
    "Internship updated successfully",
    result
  );
};


// DELETE INTERNSHIP
export const deleteInternship = async (req, res) => {
  const { internshipId } = req.body;

  const result = await internshipService.deleteInternship(internshipId);

  return sendResponse(
    res,
    200,
    "Internship deleted successfully",
    result
  );
};


// MY INTERNSHIP POSTINGS
export const getMyInternshipPostings = async (req, res) => {
  const companyId = req.user?.companyId || req.query.companyId;

  const result =
    await internshipService.fetchInternshipPostingByCompanyId(companyId);

  return sendResponse(
    res,
    200,
    "Your internship postings fetched successfully",
    result
  );
};

// import * as internshipService from "../services/InternshipService.js";
// import { sendResponse } from "../utils/response.js";

// // CREATE INTERNSHIP POSTING
// export const createInternshipPosting = async (req, res) => {
//   const result = await internshipService.createInternshipPosting(req.body);

//   return sendResponse(
//     res,
//     201,
//     "Internship posting created successfully",
//     result
//   );
// };


// // FETCH ALL POSTINGS
// export const fetchInternshipPosting = async (req, res) => {
//   const result = await internshipService.fetchInternshipPosting(req.query);

//   return sendResponse(
//     res,
//     200,
//     "Internship postings fetched successfully",
//     result
//   );
// };


// // FETCH POSTINGS BY COMPANY
// export const fetchInternshipPostingByCompanyId = async (req, res) => {
//   const { companyId } = req.body;

//   const result =
//     await internshipService.fetchInternshipPostingByCompanyId(companyId);

//   return sendResponse(
//     res,
//     200,
//     "Company internship postings fetched successfully",
//     result
//   );
// };


// // UPDATE POSTING
// export const updateInternshipPosting = async (req, res) => {
//   const { internshipPostingId, ...updateData } = req.body;

//   const result = await internshipService.updateInternshipPosting(
//     internshipPostingId,
//     updateData
//   );

//   return sendResponse(
//     res,
//     200,
//     "Internship posting updated successfully",
//     result
//   );
// };


// // UPDATE POSTING STATUS
// export const updateInternshipPostingStatus = async (req, res) => {
//   const { internshipPostingId, status } = req.body;

//   const result = await internshipService.updateInternshipPostingStatus(
//     internshipPostingId,
//     status
//   );

//   return sendResponse(
//     res,
//     200,
//     `Internship posting ${status} successfully`,
//     result
//   );
// };


// // DELETE POSTING
// export const deleteInternshipPosting = async (req, res) => {
//   const { internshipPostingId } = req.body;

//   const result =
//     await internshipService.deleteInternshipPosting(internshipPostingId);

//   return sendResponse(
//     res,
//     200,
//     "Internship posting deleted successfully",
//     result
//   );
// };


// // CREATE INTERNSHIP
// export const createInternship = async (req, res) => {
//   const result = await internshipService.createInternship(req.body);

//   return sendResponse(
//     res,
//     201,
//     "Internship created successfully",
//     result
//   );
// };


// // FETCH INTERNSHIPS
// export const fetchInternship = async (req, res) => {
//   const result = await internshipService.fetchInternship();

//   return sendResponse(
//     res,
//     200,
//     "Internships fetched successfully",
//     result
//   );
// };


// // UPDATE INTERNSHIP
// export const updateInternship = async (req, res) => {
//   const { internshipId, ...updateData } = req.body;

//   const result = await internshipService.updateInternship(
//     internshipId,
//     updateData
//   );

//   return sendResponse(
//     res,
//     200,
//     "Internship updated successfully",
//     result
//   );
// };


// // DELETE INTERNSHIP
// export const deleteInternship = async (req, res) => {
//   const { internshipId } = req.body;

//   const result = await internshipService.deleteInternship(internshipId);

//   return sendResponse(
//     res,
//     200,
//     "Internship deleted successfully",
//     result
//   );
// };


// // MY INTERNSHIP POSTINGS
// export const getMyInternshipPostings = async (req, res) => {
//   const companyId = req.user?.companyId || req.query.companyId;

//   const result =
//     await internshipService.fetchInternshipPostingByCompanyId(companyId);

//   return sendResponse(
//     res,
//     200,
//     "Your internship postings fetched successfully",
//     result
//   );
// };
