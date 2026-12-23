import fs from "fs";
import path from "path";
import crypto from "crypto";
import { AppError } from "../utils/AppError.js";

// Folder for files that have been received but not yet validated (never served publicly).
export const TMP_UPLOAD_DIR = path.join(process.cwd(), "tmp_uploads");
fs.mkdirSync(TMP_UPLOAD_DIR, { recursive: true });

export const safeFileName = (originalname) => {
  const cleaned = String(originalname).replace(/[^A-Za-z0-9._-]/g, "_").slice(-120);
  return `${Date.now()}-${crypto.randomBytes(4).toString("hex")}-${cleaned}`;
};

export const IMAGE_MIME = ["image/png", "image/jpeg", "image/jpg", "image/webp", "image/gif"];

const startsWith = (buf, bytes) => bytes.every((b, i) => buf[i] === b);

const SIGNATURES = {
  image: (b) =>
    startsWith(b, [0x89, 0x50, 0x4e, 0x47]) || // png
    startsWith(b, [0xff, 0xd8, 0xff]) || // jpeg
    startsWith(b, [0x47, 0x49, 0x46, 0x38]) || // gif
    (startsWith(b, [0x52, 0x49, 0x46, 0x46]) && b.slice(8, 12).toString() === "WEBP"), // webp
  pdf: (b) => startsWith(b, [0x25, 0x50, 0x44, 0x46]), // %PDF
};

// Checks the real file content, not just the MIME type sent by the client.
export const assertFileSignature = async (file, kind) => {
  if (!file) return;
  const fh = await fs.promises.open(file.path, "r");
  try {
    const buf = Buffer.alloc(12);
    await fh.read(buf, 0, 12, 0);
    if (!SIGNATURES[kind](buf)) {
      throw new AppError(`"${file.originalname}" is not a valid ${kind === "pdf" ? "PDF" : "image"} file`, 400);
    }
  } finally {
    await fh.close();
  }
};

export const removeFiles = async (files = []) => {
  await Promise.all(
    files.filter(Boolean).map((f) => fs.promises.unlink(f.path).catch(() => {}))
  );
};

export const moveFile = async (from, to) => {
  await fs.promises.mkdir(path.dirname(to), { recursive: true });
  try {
    await fs.promises.rename(from, to);
  } catch (e) {
    if (e.code !== "EXDEV") throw e;
    await fs.promises.copyFile(from, to);
    await fs.promises.unlink(from);
  }
};

// Wrap an upload controller: if it throws, delete the files multer already saved.
export const withUploadCleanup = (handler) => async (req, res, next) => {
  try {
    return await handler(req, res, next);
  } catch (err) {
    await removeFiles([req.file, ...(Array.isArray(req.files) ? req.files : [])]);
    throw err;
  }
};
