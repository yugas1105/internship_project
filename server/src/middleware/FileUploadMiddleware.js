import fs from "fs";
import multer from "multer";
import path from "path";
import crypto from "crypto";
import { AppError } from "../utils/AppError.js";
import { IMAGE_MIME } from "./UploadHelpers.js";

fs.mkdirSync("Uploadimages", { recursive: true });

const imageStorage = multer.diskStorage({
  destination: (req, file, next) => next(null, "Uploadimages"),
  filename: (req, file, next) => {
    const ext = path.extname(file.originalname).toLowerCase().replace(/[^.a-z0-9]/g, "").slice(0, 6);
    next(null, `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`);
  },
});

// Profile images: images only, max 5 MB
export const upload = multer({
  storage: imageStorage,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) =>
    IMAGE_MIME.includes(file.mimetype)
      ? cb(null, true)
      : cb(new AppError("Only PNG, JPG, WEBP or GIF images are allowed", 415)),
});
