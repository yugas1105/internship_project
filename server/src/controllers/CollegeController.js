
import * as collegeService from "../services/CollegeService.js";
import { sendResponse } from "../utils/response.js";


// CREATE COLLEGE
export const createCollege = async (req, res) => {
  const result = await collegeService.createCollege(req.body);

  return sendResponse(
    res,
    201,
    "College created successfully",
    result
  );
};

// FETCH COLLEGES
export const fetchCollege = async (req, res) => {
  const result = await collegeService.fetchCollege();

  return sendResponse(
    res,
    200,
    "College details fetched successfully",
    result
  );
};


// FETCH COLLEGE PROFILE BY FACULTY ID
export const fetchProfileById = async (req, res) => {
  const { facultyId } = req.body;

  const result = await collegeService.fetchProfileById(
    facultyId
  );

  return sendResponse(
    res,
    200,
    "Faculty profile fetched successfully",
    result
  );
};


// UPDATE COLLEGE
export const updateCollege = async (req, res) => {
  const { collegeId, ...collegeData } = req.body;

  const result = await collegeService.updateCollege(
    collegeId,
    collegeData
  );

  return sendResponse(
    res,
    200,
    "College updated successfully",
    result
  );
};


// APPROVE COLLEGE
export const updateCollegeApproval = async (req, res) => {
  const { collegeId, approved } = req.body;
  const result = await collegeService.updateCollegeApproval(collegeId, approved);
  return sendResponse(res, 200, "College approval updated successfully", result);
};

// DELETE COLLEGE
export const deleteCollege = async (req, res) => {
  const { collegeId } = req.body;

  const result = await collegeService.deleteCollege(collegeId);

  return sendResponse(
    res,
    200,
    "College deleted successfully",
    result
  );
};

// import * as collegeService from "../services/CollegeService.js";
// import { sendResponse } from "../utils/response.js";


// // CREATE COLLEGE
// export const createCollege = async (req, res) => {
//   const result = await collegeService.createCollege(req.body);

//   return sendResponse(
//     res,
//     201,
//     "College created successfully",
//     result
//   );
// };


// // FETCH COLLEGES
// export const fetchCollege = async (req, res) => {
//   const result = await collegeService.fetchCollege();

//   return sendResponse(
//     res,
//     200,
//     "College details fetched successfully",
//     result
//   );
// };


// // FETCH COLLEGE PROFILE BY FACULTY ID
// export const fetchProfileById = async (req, res) => {
//   const { facultyId } = req.body;

//   const result = await collegeService.fetchProfileById(
//     facultyId
//   );

//   return sendResponse(
//     res,
//     200,
//     "Faculty profile fetched successfully",
//     result
//   );
// };


// // UPDATE COLLEGE
// export const updateCollege = async (req, res) => {
//   const { collegeId, ...collegeData } = req.body;

//   const result = await collegeService.updateCollege(
//     collegeId,
//     collegeData
//   );

//   return sendResponse(
//     res,
//     200,
//     "College updated successfully",
//     result
//   );
// };


// // DELETE COLLEGE
// export const deleteCollege = async (req, res) => {
//   const { collegeId } = req.body;

//   const result = await collegeService.deleteCollege(collegeId);

//   return sendResponse(
//     res,
//     200,
//     "College deleted successfully",
//     result
//   );
// };
