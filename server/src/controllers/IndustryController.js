
import * as industryService from "../services/IndustryService.js";
import { sendResponse } from "../utils/response.js";

// CREATE INDUSTRY
export const createIndustry = async (req, res) => {
  const industry = await industryService.createIndustry(req.body);

  return sendResponse(
    res,
    201,
    "Industry created successfully",
    industry
  );
};


// FETCH ALL INDUSTRIES
export const fetchIndustry = async (req, res) => {
  const industries = await industryService.fetchIndustry();

  return sendResponse(
    res,
    200,
    "Industry details fetched successfully",
    industries
  );
};


// FETCH INDUSTRY PROFILE BY CONTACT PERSON
export const fetchProfileById = async (req, res) => {
  const { industryId } = req.body;

  const industry = await industryService.fetchProfileById(industryId);

  return sendResponse(
    res,
    200,
    "Industry profile fetched successfully",
    industry
  );
};


// UPDATE INDUSTRY
export const updateIndustry = async (req, res) => {
  const { industryId, ...industryData } = req.body;

  const industry = await industryService.updateIndustry(
    industryId,
    industryData
  );

  return sendResponse(
    res,
    200,
    "Industry updated successfully",
    industry
  );
};


// VERIFY INDUSTRY
export const updateIndustryVerification = async (req, res) => {
  const { industryId, verified } = req.body;
  const industry = await industryService.updateIndustryVerification(industryId, verified);
  return sendResponse(res, 200, "Industry verification updated successfully", industry);
};

// DELETE INDUSTRY
export const deleteIndustry = async (req, res) => {
  const { industryId } = req.body;

  const industry = await industryService.deleteIndustry(industryId);

  return sendResponse(
    res,
    200,
    "Industry deleted successfully",
    industry
  );
};

// import * as industryService from "../services/IndustryService.js";
// import { sendResponse } from "../utils/response.js";

// // CREATE INDUSTRY
// export const createIndustry = async (req, res) => {
//   const industry = await industryService.createIndustry(req.body);

//   return sendResponse(
//     res,
//     201,
//     "Industry created successfully",
//     industry
//   );
// };


// // FETCH ALL INDUSTRIES
// export const fetchIndustry = async (req, res) => {
//   const industries = await industryService.fetchIndustry();

//   return sendResponse(
//     res,
//     200,
//     "Industry details fetched successfully",
//     industries
//   );
// };


// // FETCH INDUSTRY PROFILE BY CONTACT PERSON
// export const fetchProfileById = async (req, res) => {
//   const { industryId } = req.body;

//   const industry = await industryService.fetchProfileById(industryId);

//   return sendResponse(
//     res,
//     200,
//     "Industry profile fetched successfully",
//     industry
//   );
// };


// // UPDATE INDUSTRY
// export const updateIndustry = async (req, res) => {
//   const { industryId, ...industryData } = req.body;

//   const industry = await industryService.updateIndustry(
//     industryId,
//     industryData
//   );

//   return sendResponse(
//     res,
//     200,
//     "Industry updated successfully",
//     industry
//   );
// };


// // DELETE INDUSTRY
// export const deleteIndustry = async (req, res) => {
//   const { industryId } = req.body;

//   const industry = await industryService.deleteIndustry(industryId);

//   return sendResponse(
//     res,
//     200,
//     "Industry deleted successfully",
//     industry
//   );
// };
