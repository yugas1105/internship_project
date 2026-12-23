import multer from "multer";
import { AppError } from "../utils/AppError.js";
import { TMP_UPLOAD_DIR, safeFileName } from "./UploadHelpers.js";

// Files land in a private temp folder first; the service moves them to
// Uploadimages/MOUs/ only after the whole request has been validated.
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, TMP_UPLOAD_DIR),
  filename: (req, file, cb) => cb(null, safeFileName(file.originalname)),
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") cb(null, true);
  else cb(new AppError("Only PDF files are allowed", 415), false);
};

export const uploadMouDocsMiddleware = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024, files: 10 },
});

// import fs from "fs";
// import path from "path";
// import multer from "multer";

// // Base directory: Uploadimages/MOUs
// const baseUploadDir = path.join(
//   process.cwd(),
//   "Uploadimages",
//   "MOUs"
// );

// // Ensure base folder exists
// if (!fs.existsSync(baseUploadDir)) {
//   fs.mkdirSync(baseUploadDir, { recursive: true });
// }

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     // ⬅️ Always store directly in MOUs folder
//     cb(null, baseUploadDir);
//   },

//   filename: (req, file, cb) => {
//     cb(
//       null,
//       `${Date.now()}-${file.originalname.replace(/\s+/g, "_")}`
//     );
//   },
// });

// // ✅ Allow PDF only
// const fileFilter = (req, file, cb) => {
//   if (file.mimetype === "application/pdf") {
//     cb(null, true);
//   } else {
//     cb(new Error("Only PDF files are allowed"), false);
//   }
// };

// export const uploadMouDocsMiddleware = multer({
//   storage,
//   fileFilter,
// });
