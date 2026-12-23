import mongoose from "mongoose";
import { AppError } from "../utils/AppError.js";

const HEX_24 = /^[0-9a-fA-F]{24}$/;

// Strict check: mongoose.isValidObjectId() also accepts ANY 12-character string.
export const isObjectId = (value) =>
  (typeof value === "string" && HEX_24.test(value)) ||
  value instanceof mongoose.Types.ObjectId;

export const validateObjectId = (id, fieldName = "ID") => {
  if (!isObjectId(id)) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
};