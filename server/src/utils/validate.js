import { AppError } from "./AppError.js";

export const isNonEmptyString = (v) => typeof v === "string" && v.trim().length > 0;

// Throws 400 unless value is a non-empty string; returns the trimmed value.
export const requireString = (value, message) => {
  if (!isNonEmptyString(value)) throw new AppError(message, 400);
  return value.trim();
};

// Throws 400 if a value was supplied but is not a string.
export const optionalString = (value, fieldName) => {
  if (value !== undefined && value !== null && typeof value !== "string") {
    throw new AppError(`${fieldName} must be text`, 400);
  }
  return value;
};

export const isValidDate = (v) => !Number.isNaN(new Date(v).getTime());

export const parseDateField = (value, fieldName) => {
  const d = new Date(value);
  if (value === null || value === "" || Number.isNaN(d.getTime())) {
    throw new AppError(`Invalid ${fieldName}`, 400);
  }
  return d;
};

export const assertNonNegativeNumber = (value, fieldName) => {
  const n = Number(value);
  if (value === null || value === "" || typeof value === "boolean" || !Number.isFinite(n) || n < 0) {
    throw new AppError(`${fieldName} must be a number of 0 or more`, 400);
  }
  return n;
};

export const assertDateOrder = (start, end, startName = "startDate", endName = "endDate") => {
  if (start && end && new Date(start) > new Date(end)) {
    throw new AppError(`${endName} cannot be before ${startName}`, 400);
  }
};

export const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
export const USER_ROLES = ["student", "faculty", "college", "industry", "govt"];