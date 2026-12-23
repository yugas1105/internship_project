import * as authService from "../services/AuthService.js";
import { sendResponse } from "../utils/response.js";

export const createUser = async (req, res) => {
  const result = await authService.registerUser(req.body, req.file);

  return sendResponse(
    res,
    201,
    "User registered successfully",
    result
  );
};

export const doLogin = async (req, res) => {
  const result = await authService.loginUser(req.body);

  return sendResponse(
    res,
    200,
    "Login successful",
    result
  );
};

// import * as authService from "../services/AuthService.js";
// import { sendResponse } from "../utils/response.js";

// export const createUser = async (req, res) => {
//   const result = await authService.registerUser(req.body, req.file);

//   return sendResponse(
//     res,
//     201,
//     "User registered successfully",
//     result
//   );
// };

// export const doLogin = async (req, res) => {
//   const result = await authService.loginUser(req.body);

//   return sendResponse(
//     res,
//     200,
//     "Login successful",
//     result
//   );
// };