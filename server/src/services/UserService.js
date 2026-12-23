
import { isObjectId } from "../validators/validateObjectId.js";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import { User } from "../models/UserSchema.js";
import { College } from "../models/CollegeSchema.js";

import { AppError } from "../utils/AppError.js";
import { EMAIL_REGEX } from "../utils/validate.js";
import { assertFileSignature } from "../middleware/UploadHelpers.js";


// Helper: validate MongoDB ID
const validateId = (id, fieldName = "ID") => {
  if (!id || !isObjectId(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};


// Helper: remove password before returning user data
const getSafeUser = (user) => {
  if (!user) return null;

  const safeUser = user.toObject();
  delete safeUser.password;

  return safeUser;
};


// 1. FETCH USERS
export const fetchUsers = async () => {
  const users = await User.find({
    softDeleted: { $ne: true },
  })
    .select("-password")
    .sort({ createdAt: -1 })
    .lean();

  return users;
};


// 2. UPDATE USER
export const updateUser = async (userId, updateData) => {
  validateId(userId, "user ID");

  // Only allow safe profile fields here.
  // Role, verified, password and softDeleted must not
  // be changed through this general profile endpoint.
  const allowedFields = [
    "name",
    "phone",
    "meta",
    "FCMToken",
  ];

  const filteredData = {};

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(updateData, field)) {
      filteredData[field] = updateData[field];
    }
  }

  if (Object.keys(filteredData).length === 0) {
    throw new AppError("No valid fields provided for update", 400);
  }

  if (
    filteredData.name !== undefined &&
    (typeof filteredData.name !== "string" || !filteredData.name.trim())
  ) {
    throw new AppError("Name must be non-empty text", 400);
  }

  const updatedUser = await User.findOneAndUpdate(
    {
      _id: userId,
      softDeleted: { $ne: true },
    },
    {
      $set: filteredData,
    },
    {
      new: true,
      runValidators: true,
    }
  ).select("-password");

  if (!updatedUser) {
    throw new AppError("User not found", 404);
  }

  return updatedUser;
};


// 3. DELETE USER (SOFT DELETE)
export const deleteUser = async (userId) => {
  validateId(userId, "user ID");

  const deletedUser = await User.findOneAndUpdate(
    {
      _id: userId,
      softDeleted: { $ne: true },
    },
    {
      $set: {
        softDeleted: true,
      },
    },
    {
      new: true,
    }
  ).select("-password");

  if (!deletedUser) {
    throw new AppError("User not found", 404);
  }

  return {
    userId: deletedUser._id,
    message: "User deleted successfully",
  };
};


// 4. UPDATE PROFILE IMAGE
export const updateProfileImage = async (userId, file) => {
  validateId(userId, "user ID");

  if (!file) {
    throw new AppError("Please upload a profile image", 400);
  }

  await assertFileSignature(file, "image");

  const profileImage = file.path.replace(/\\/g, "/");

  const updatedUser = await User.findOneAndUpdate(
    {
      _id: userId,
      softDeleted: { $ne: true },
    },
    {
      $set: {
        profileImage,
      },
    },
    {
      new: true,
      runValidators: true,
    }
  ).select("-password");

  if (!updatedUser) {
    throw new AppError("User not found", 404);
  }

  return updatedUser;
};


// 5. CREATE FACULTY USER WITH COLLEGE
export const createFacultyUserWithCollege = async (data, file) => {
  const {
    name,
    email,
    password,
    collegeId,
  } = data;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !password ||
    !collegeId
  ) {
    throw new AppError(
      "Name, email, password and college ID are required",
      400
    );
  }

  validateId(collegeId, "college ID");

  if (password.length < 8) {
    throw new AppError(
      "Password must contain at least 8 characters",
      400
    );
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    throw new AppError("Invalid email format", 400);
  }

  await assertFileSignature(file, "image");

  const normalizedEmail = email.trim().toLowerCase();

  const hashedPassword = await bcrypt.hash(password, 10);

  const profileImage = file
    ? file.path.replace(/\\/g, "/")
    : "";

  const session = await mongoose.startSession();

  let result;

  try {
    await session.withTransaction(async () => {
      const college = await College.findById(collegeId)
        .session(session);

      if (!college) {
        throw new AppError("College not found", 404);
      }

      const existingUser = await User.findOne({
        email: normalizedEmail,
      }).session(session);

      if (existingUser) {
        throw new AppError("Email already exists", 409);
      }

      const facultyUser = new User({
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        role: "faculty",
        verified: true,
        profileImage,
      });

      await facultyUser.save({ session });

      college.facultyContacts.push(facultyUser._id);

      await college.save({ session });

      result = {
        faculty: getSafeUser(facultyUser),
        college: {
          _id: college._id,
          name: college.name,
          code: college.code,
        },
      };
    });
  } finally {
    await session.endSession();
  }

  return result;
};


// 6. FETCH FACULTY BY COLLEGE
export const fetchFacultyByCollege = async (collegeId) => {
  validateId(collegeId, "college ID");

  const college = await College.findById(collegeId)
    .select("name code facultyContacts");

  if (!college) {
    throw new AppError("College not found", 404);
  }

  const faculty = await User.find({
    _id: { $in: college.facultyContacts },
    role: "faculty",
    softDeleted: { $ne: true },
  })
    .select("name email phone profileImage meta FCMToken createdAt")
    .sort({ createdAt: -1 })
    .lean();

  return {
    college: {
      _id: college._id,
      name: college.name,
      code: college.code,
    },
    faculty,
  };
};

// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";

// import { User } from "../models/UserSchema.js";
// import { College } from "../models/CollegeSchema.js";

// import { AppError } from "../utils/AppError.js";


// // Helper: validate MongoDB ID
// const validateId = (id, fieldName = "ID") => {
//   if (!id || !mongoose.isValidObjectId(id)) {
//     throw new AppError(`Invalid ${fieldName}`, 400);
//   }
// };


// // Helper: remove password before returning user data
// const getSafeUser = (user) => {
//   if (!user) return null;

//   const safeUser = user.toObject();
//   delete safeUser.password;

//   return safeUser;
// };


// // 1. FETCH USERS
// export const fetchUsers = async () => {
//   const users = await User.find({
//     softDeleted: { $ne: true },
//   })
//     .select("-password")
//     .sort({ createdAt: -1 })
//     .lean();

//   return users;
// };


// // 2. UPDATE USER
// export const updateUser = async (userId, updateData) => {
//   validateId(userId, "user ID");

//   // Only allow safe profile fields here.
//   // Role, verified, password and softDeleted must not
//   // be changed through this general profile endpoint.
//   const allowedFields = [
//     "name",
//     "phone",
//     "meta",
//     "FCMToken",
//   ];

//   const filteredData = {};

//   for (const field of allowedFields) {
//     if (Object.prototype.hasOwnProperty.call(updateData, field)) {
//       filteredData[field] = updateData[field];
//     }
//   }

//   if (Object.keys(filteredData).length === 0) {
//     throw new AppError("No valid fields provided for update", 400);
//   }

//   const updatedUser = await User.findOneAndUpdate(
//     {
//       _id: userId,
//       softDeleted: { $ne: true },
//     },
//     {
//       $set: filteredData,
//     },
//     {
//       new: true,
//       runValidators: true,
//     }
//   ).select("-password");

//   if (!updatedUser) {
//     throw new AppError("User not found", 404);
//   }

//   return updatedUser;
// };


// // 3. DELETE USER (SOFT DELETE)
// export const deleteUser = async (userId) => {
//   validateId(userId, "user ID");

//   const deletedUser = await User.findOneAndUpdate(
//     {
//       _id: userId,
//       softDeleted: { $ne: true },
//     },
//     {
//       $set: {
//         softDeleted: true,
//       },
//     },
//     {
//       new: true,
//     }
//   ).select("-password");

//   if (!deletedUser) {
//     throw new AppError("User not found", 404);
//   }

//   return {
//     userId: deletedUser._id,
//     message: "User deleted successfully",
//   };
// };


// // 4. UPDATE PROFILE IMAGE
// export const updateProfileImage = async (userId, file) => {
//   validateId(userId, "user ID");

//   if (!file) {
//     throw new AppError("Please upload a profile image", 400);
//   }

//   const profileImage = file.path.replace(/\\/g, "/");

//   const updatedUser = await User.findOneAndUpdate(
//     {
//       _id: userId,
//       softDeleted: { $ne: true },
//     },
//     {
//       $set: {
//         profileImage,
//       },
//     },
//     {
//       new: true,
//       runValidators: true,
//     }
//   ).select("-password");

//   if (!updatedUser) {
//     throw new AppError("User not found", 404);
//   }

//   return updatedUser;
// };


// // 5. CREATE FACULTY USER WITH COLLEGE
// export const createFacultyUserWithCollege = async (data, file) => {
//   const {
//     name,
//     email,
//     password,
//     collegeId,
//   } = data;

//   if (
//     !name?.trim() ||
//     !email?.trim() ||
//     !password ||
//     !collegeId
//   ) {
//     throw new AppError(
//       "Name, email, password and college ID are required",
//       400
//     );
//   }

//   validateId(collegeId, "college ID");

//   if (password.length < 8) {
//     throw new AppError(
//       "Password must contain at least 8 characters",
//       400
//     );
//   }

//   const normalizedEmail = email.trim().toLowerCase();

//   const hashedPassword = await bcrypt.hash(password, 10);

//   const profileImage = file
//     ? file.path.replace(/\\/g, "/")
//     : "";

//   const session = await mongoose.startSession();

//   let result;

//   try {
//     await session.withTransaction(async () => {
//       const college = await College.findById(collegeId)
//         .session(session);

//       if (!college) {
//         throw new AppError("College not found", 404);
//       }

//       const existingUser = await User.findOne({
//         email: normalizedEmail,
//       }).session(session);

//       if (existingUser) {
//         throw new AppError("Email already exists", 409);
//       }

//       const facultyUser = new User({
//         name: name.trim(),
//         email: normalizedEmail,
//         password: hashedPassword,
//         role: "faculty",
//         verified: true,
//         profileImage,
//       });

//       await facultyUser.save({ session });

//       college.facultyContacts.push(facultyUser._id);

//       await college.save({ session });

//       result = {
//         faculty: getSafeUser(facultyUser),
//         college: {
//           _id: college._id,
//           name: college.name,
//           code: college.code,
//         },
//       };
//     });
//   } finally {
//     await session.endSession();
//   }

//   return result;
// };


// // 6. FETCH FACULTY BY COLLEGE
// export const fetchFacultyByCollege = async (collegeId) => {
//   validateId(collegeId, "college ID");

//   const college = await College.findById(collegeId)
//     .select("name code facultyContacts");

//   if (!college) {
//     throw new AppError("College not found", 404);
//   }

//   const faculty = await User.find({
//     _id: { $in: college.facultyContacts },
//     role: "faculty",
//     softDeleted: { $ne: true },
//   })
//     .select("name email phone profileImage meta FCMToken createdAt")
//     .sort({ createdAt: -1 })
//     .lean();

//   return {
//     college: {
//       _id: college._id,
//       name: college.name,
//       code: college.code,
//     },
//     faculty,
//   };
// };
