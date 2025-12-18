import fs from "fs";
import path from "path";
import multer from "multer";

// base directory
const baseUploadDir = path.join(
  process.cwd(),
  "Uploadimages",
  "students"
);

// ensure base folder exists
if (!fs.existsSync(baseUploadDir)) {
  fs.mkdirSync(baseUploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    
    const { enrollmentNumber } = req.body;

    if (!enrollmentNumber) {
      return cb(new Error("enrollmentNumber is required"));
    }

    // create folder per enrollment number
    const studentDir = path.join(baseUploadDir, enrollmentNumber);

    if (!fs.existsSync(studentDir)) {
      fs.mkdirSync(studentDir, { recursive: true });
    }

    cb(null, studentDir);
  },

  filename: (req, file, cb) => {
    cb(
      null,
      `${Date.now()}-${file.originalname.replace(/\s+/g, "_")}`
    );
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = ["image/png", "image/jpg", "image/jpeg"];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only PNG, JPG, JPEG allowed"), false);
};

export const uploadStudentDocs = multer({
  storage,
  fileFilter,
});
