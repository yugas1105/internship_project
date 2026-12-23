
import * as userService from "../services/UserService.js";
import { sendResponse } from "../utils/response.js";


// FETCH USERS
export const fetchUser = async (req, res) => {
  const result = await userService.fetchUsers();

  return sendResponse(
    res,
    200,
    "Users fetched successfully",
    result
  );
};


// UPDATE USER
export const updateUser = async (req, res) => {
  const { userId } = req.body;

  const result = await userService.updateUser(
    userId,
    req.body
  );

  return sendResponse(
    res,
    200,
    "User updated successfully",
    result
  );
};


// DELETE USER
export const deleteUser = async (req, res) => {
  const { userId } = req.body;

  const result = await userService.deleteUser(userId);

  return sendResponse(
    res,
    200,
    "User deleted successfully",
    result
  );
};


// UPDATE PROFILE IMAGE
export const updateProfileImage = async (req, res) => {
  const { userId } = req.body;

  const result = await userService.updateProfileImage(
    userId,
    req.file
  );

  return sendResponse(
    res,
    200,
    "Profile image updated successfully",
    result
  );
};


// CREATE FACULTY USER WITH COLLEGE
export const createFacultyUserWithCollege = async (req, res) => {
  const result = await userService.createFacultyUserWithCollege(
    req.body,
    req.file
  );

  return sendResponse(
    res,
    201,
    "Faculty user created successfully",
    result
  );
};


// FETCH FACULTY BY COLLEGE
export const fetchFacultyByCollege = async (req, res) => {
  const { collegeId } = req.body;

  const result = await userService.fetchFacultyByCollege(
    collegeId
  );

  return sendResponse(
    res,
    200,
    "Faculty fetched successfully",
    result
  );
};

// import * as userService from "../services/UserService.js";
// import { sendResponse } from "../utils/response.js";


// // FETCH USERS
// export const fetchUser = async (req, res) => {
//   const result = await userService.fetchUsers();

//   return sendResponse(
//     res,
//     200,
//     "Users fetched successfully",
//     result
//   );
// };


// // UPDATE USER
// export const updateUser = async (req, res) => {
//   const { userId } = req.body;

//   const result = await userService.updateUser(
//     userId,
//     req.body
//   );

//   return sendResponse(
//     res,
//     200,
//     "User updated successfully",
//     result
//   );
// };


// // DELETE USER
// export const deleteUser = async (req, res) => {
//   const { userId } = req.body;

//   const result = await userService.deleteUser(userId);

//   return sendResponse(
//     res,
//     200,
//     "User deleted successfully",
//     result
//   );
// };


// // UPDATE PROFILE IMAGE
// export const updateProfileImage = async (req, res) => {
//   const { userId } = req.body;

//   const result = await userService.updateProfileImage(
//     userId,
//     req.file
//   );

//   return sendResponse(
//     res,
//     200,
//     "Profile image updated successfully",
//     result
//   );
// };


// // CREATE FACULTY USER WITH COLLEGE
// export const createFacultyUserWithCollege = async (req, res) => {
//   const result = await userService.createFacultyUserWithCollege(
//     req.body,
//     req.file
//   );

//   return sendResponse(
//     res,
//     201,
//     "Faculty user created successfully",
//     result
//   );
// };


// // FETCH FACULTY BY COLLEGE
// export const fetchFacultyByCollege = async (req, res) => {
//   const { collegeId } = req.body;

//   const result = await userService.fetchFacultyByCollege(
//     collegeId
//   );

//   return sendResponse(
//     res,
//     200,
//     "Faculty fetched successfully",
//     result
//   );
// };
