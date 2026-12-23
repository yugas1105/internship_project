
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { User } from "../models/UserSchema.js";
import { Student } from "../models/StudentSchema.js";
import { College } from "../models/CollegeSchema.js";
import { Industry } from "../models/IndustrySchema.js";

import { AppError } from "../utils/AppError.js";
import { EMAIL_REGEX, escapeRegex } from "../utils/validate.js";
import { assertFileSignature } from "../middleware/UploadHelpers.js";

// Generate JWT
export const generateToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new AppError("JWT configuration is missing", 500);
  }

  return jwt.sign(
    {
      sub: user._id.toString(),
      userId: user._id.toString(), // read by authenticateToken
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      algorithm: "HS256",
      issuer: "prashikshan-api", // checked by authenticateToken
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    }
  );
};


// Get role-specific profile
export const getProfileByRole = async (role, userId, email) => {
  switch (role) {
    case "student":
      return Student.findOne({ user: userId });

    case "college":
      return (
        (await College.findOne({ facultyContacts: userId })) ||
        (email
          ? College.findOne({
              contactEmail: new RegExp(`^${escapeRegex(email)}$`, "i"),
            })
          : null)
      );

    case "industry":
      return Industry.findOne({ contactPerson: userId });

    case "faculty":
      // Faculty profile is represented by the User document
      return null;

    case "govt":
      return null;

    default:
      return null;
  }
};


// Register user
export const registerUser = async (data, file) => {
  const {
    name,
    email,
    password,
    phone,
    role,
    meta,
  } = data;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !password
  ) {
    throw new AppError(
      "Name, email and password are required",
      400
    );
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    throw new AppError("Invalid email format", 400);
  }

  if (password.length < 8) {
    throw new AppError(
      "Password must contain at least 8 characters",
      400
    );
  }

  // Public self-registration is limited to students.
  // Other roles should be created through authorized workflows.
  if (role && role !== "student") {
    throw new AppError(
      "This role cannot register through public registration",
      403
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    throw new AppError("Email already exists", 409);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await assertFileSignature(file, "image");

  const profileImage = file
    ? file.path.replace(/\\/g, "/")
    : "";

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    phone,
    role: "student",
    profileImage,
    meta,
  });

  const safeUser = user.toObject();
  delete safeUser.password;

  return safeUser;
};


// Login user
export const loginUser = async ({ email, password } = {}) => {
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    throw new AppError(
      "Email and password are required",
      400
    );
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
    softDeleted: false,
  }).select("+password");

  // Use the same error for unknown email and incorrect password.
  if (!user || !user.password) {
    throw new AppError("Invalid email or password", 401);
  }

  const isMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = generateToken(user);

  const profileData = await getProfileByRole(
    user.role,
    user._id,
    user.email
  );

  const safeUser = user.toObject();
  delete safeUser.password;

  return {
    token,
    user: {
      ...safeUser,
      profileKey: profileData
        ? profileData.toObject()
        : null,
    },
  };
};

// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// import { User } from "../models/UserSchema.js";
// import { Student } from "../models/StudentSchema.js";
// import { College } from "../models/CollegeSchema.js";
// import { Industry } from "../models/IndustrySchema.js";

// import { AppError } from "../utils/AppError.js";

// // Generate JWT
// export const generateToken = (user) => {
//   if (!process.env.JWT_SECRET) {
//     throw new AppError("JWT configuration is missing", 500);
//   }

//   return jwt.sign(
//     {
//       sub: user._id.toString(),
//       role: user.role,
//     },
//     process.env.JWT_SECRET,
//     {
//       expiresIn: process.env.JWT_EXPIRES_IN || "1d",
//     }
//   );
// };


// // Get role-specific profile
// export const getProfileByRole = async (role, userId) => {
//   switch (role) {
//     case "student":
//       return Student.findOne({ user: userId });

//     case "college":
//       return College.findOne({ facultyContacts: userId });

//     case "industry":
//       return Industry.findOne({ contactPerson: userId });

//     case "faculty":
//       // Faculty profile is represented by the User document
//       return null;

//     case "govt":
//       return null;

//     default:
//       return null;
//   }
// };


// // Register user
// export const registerUser = async (data, file) => {
//   const {
//     name,
//     email,
//     password,
//     phone,
//     role,
//     meta,
//   } = data;

//   if (!name?.trim() || !email?.trim() || !password) {
//     throw new AppError(
//       "Name, email and password are required",
//       400
//     );
//   }

//   if (password.length < 8) {
//     throw new AppError(
//       "Password must contain at least 8 characters",
//       400
//     );
//   }

//   // Public self-registration is limited to students.
//   // Other roles should be created through authorized workflows.
//   if (role && role !== "student") {
//     throw new AppError(
//       "This role cannot register through public registration",
//       403
//     );
//   }

//   const normalizedEmail = email.trim().toLowerCase();

//   const existingUser = await User.findOne({
//     email: normalizedEmail,
//   });

//   if (existingUser) {
//     throw new AppError("Email already exists", 409);
//   }

//   const hashedPassword = await bcrypt.hash(password, 10);

//   const profileImage = file
//     ? file.path.replace(/\\/g, "/")
//     : "";

//   const user = await User.create({
//     name: name.trim(),
//     email: normalizedEmail,
//     password: hashedPassword,
//     phone,
//     role: "student",
//     profileImage,
//     meta,
//   });

//   const safeUser = user.toObject();
//   delete safeUser.password;

//   return safeUser;
// };


// // Login user
// export const loginUser = async ({ email, password }) => {
//   if (!email?.trim() || !password) {
//     throw new AppError(
//       "Email and password are required",
//       400
//     );
//   }

//   const normalizedEmail = email.trim().toLowerCase();

//   const user = await User.findOne({
//     email: normalizedEmail,
//     softDeleted: false,
//   }).select("+password");

//   // Use the same error for unknown email and incorrect password.
//   if (!user || !user.password) {
//     throw new AppError("Invalid email or password", 401);
//   }

//   const isMatch = await bcrypt.compare(
//     password,
//     user.password
//   );

//   if (!isMatch) {
//     throw new AppError("Invalid email or password", 401);
//   }

//   const token = generateToken(user);

//   const profileData = await getProfileByRole(
//     user.role,
//     user._id
//   );

//   const safeUser = user.toObject();
//   delete safeUser.password;

//   return {
//     token,
//     user: {
//       ...safeUser,
//       profileKey: profileData
//         ? profileData.toObject()
//         : null,
//     },
//   };
// };
