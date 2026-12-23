import multer from "multer";
import { AppError } from "../utils/AppError.js";
import { TMP_UPLOAD_DIR, IMAGE_MIME, safeFileName } from "./UploadHelpers.js";

// Files land in a private temp folder first. The service validates the request
// and only then moves them to Uploadimages/students/<enrollmentNumber>/.
// (The client-sent enrollmentNumber is never used to build a path here.)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, TMP_UPLOAD_DIR),
  filename: (req, file, cb) => cb(null, safeFileName(file.originalname)),
});

const fileFilter = (req, file, cb) => {
  const allowed = ["image/png", "image/jpg", "image/jpeg"];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new AppError("Only PNG, JPG, JPEG allowed", 415), false);
};

export const uploadStudentDocs = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024, files: 8 },
});
export { IMAGE_MIME };



// import fs from "fs";
// import path from "path";
// import multer from "multer";

// // base directory
// const baseUploadDir = path.join(
//   process.cwd(),
//   "Uploadimages",
//   "students"
// );

// // ensure base folder exists
// if (!fs.existsSync(baseUploadDir)) {
//   fs.mkdirSync(baseUploadDir, { recursive: true });
// }

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
    
//     const { enrollmentNumber } = req.body;

//     if (!enrollmentNumber) {
//       return cb(new Error("enrollmentNumber is required"));
//     }

//     // create folder per enrollment number
//     const studentDir = path.join(baseUploadDir, enrollmentNumber);

//     if (!fs.existsSync(studentDir)) {
//       fs.mkdirSync(studentDir, { recursive: true });
//     }

//     cb(null, studentDir);
//   },

//   filename: (req, file, cb) => {
//     cb(
//       null,
//       `${Date.now()}-${file.originalname.replace(/\s+/g, "_")}`
//     );
//   },
// });

// const fileFilter = (req, file, cb) => {
//   const allowed = ["image/png", "image/jpg", "image/jpeg"];
//   if (allowed.includes(file.mimetype)) cb(null, true);
//   else cb(new Error("Only PNG, JPG, JPEG allowed"), false);
// };

// export const uploadStudentDocs = multer({
//   storage,
//   fileFilter,
// });
