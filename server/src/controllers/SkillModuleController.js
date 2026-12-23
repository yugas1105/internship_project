
import * as skillModuleService from "../services/SkillModuleService.js";
import { sendResponse } from "../utils/response.js";


// CREATE SKILL MODULE
export const createSkillModule = async (req, res) => {
  const skillModule =
    await skillModuleService.createSkillModule(req.body);

  return sendResponse(
    res,
    201,
    "Skill module created successfully",
    skillModule
  );
};


// FETCH ALL SKILL MODULES
export const fetchSkillModule = async (req, res) => {
  const modules =
    await skillModuleService.fetchSkillModule(req.query);

  return sendResponse(
    res,
    200,
    "Skill modules fetched successfully",
    modules
  );
};


// FETCH MODULES BY FACULTY
export const fetchSkillModulesByFaculty = async (req, res) => {
  const { facultyId } = req.body;

  const modules =
    await skillModuleService.fetchSkillModulesByFaculty(facultyId);

  return sendResponse(
    res,
    200,
    "Faculty skill modules fetched successfully",
    modules
  );
};


// UPDATE SKILL MODULE
export const updateSkillModule = async (req, res) => {
  const { moduleId, ...updateData } = req.body;

  const skillModule =
    await skillModuleService.updateSkillModule(
      moduleId,
      updateData
    );

  return sendResponse(
    res,
    200,
    "Skill module updated successfully",
    skillModule
  );
};


// DELETE SKILL MODULE
export const deleteSkillModule = async (req, res) => {
  const { moduleId } = req.body;

  const skillModule =
    await skillModuleService.deleteSkillModule(moduleId);

  return sendResponse(
    res,
    200,
    "Skill module deleted successfully",
    skillModule
  );
};

// import * as skillModuleService from "../services/SkillModuleService.js";
// import { sendResponse } from "../utils/response.js";


// // CREATE SKILL MODULE
// export const createSkillModule = async (req, res) => {
//   const skillModule =
//     await skillModuleService.createSkillModule(req.body);

//   return sendResponse(
//     res,
//     201,
//     "Skill module created successfully",
//     skillModule
//   );
// };


// // FETCH ALL SKILL MODULES
// export const fetchSkillModule = async (req, res) => {
//   const modules =
//     await skillModuleService.fetchSkillModule(req.query);

//   return sendResponse(
//     res,
//     200,
//     "Skill modules fetched successfully",
//     modules
//   );
// };


// // FETCH MODULES BY FACULTY
// export const fetchSkillModulesByFaculty = async (req, res) => {
//   const { facultyId } = req.body;

//   const modules =
//     await skillModuleService.fetchSkillModulesByFaculty(facultyId);

//   return sendResponse(
//     res,
//     200,
//     "Faculty skill modules fetched successfully",
//     modules
//   );
// };


// // UPDATE SKILL MODULE
// export const updateSkillModule = async (req, res) => {
//   const { moduleId, ...updateData } = req.body;

//   const skillModule =
//     await skillModuleService.updateSkillModule(
//       moduleId,
//       updateData
//     );

//   return sendResponse(
//     res,
//     200,
//     "Skill module updated successfully",
//     skillModule
//   );
// };


// // DELETE SKILL MODULE
// export const deleteSkillModule = async (req, res) => {
//   const { moduleId } = req.body;

//   const skillModule =
//     await skillModuleService.deleteSkillModule(moduleId);

//   return sendResponse(
//     res,
//     200,
//     "Skill module deleted successfully",
//     skillModule
//   );
// };
