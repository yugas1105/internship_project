import logger from "../utils/logger.js";

// Turn library errors (Mongoose, Mongo, Multer, body-parser) into proper 4xx responses.
const normalizeError = (err) => {
  if (err.name === "ValidationError" && err.errors) {
    return {
      statusCode: 400,
      message: Object.values(err.errors).map((e) => e.message).join(", "),
    };
  }
  if (err.name === "CastError") {
    return { statusCode: 400, message: `Invalid value for ${err.path}` };
  }
  if (err.code === 11000) {
    const fields = Object.keys(err.keyPattern || err.keyValue || {});
    const message = fields.includes("email")
      ? "Email already exists"
      : `Duplicate value for ${fields.join(", ") || "a unique field"}`;
    return { statusCode: 409, message };
  }
  if (err.name === "MulterError") {
    if (err.code === "LIMIT_FILE_SIZE") return { statusCode: 413, message: "File is too large" };
    if (err.code === "LIMIT_UNEXPECTED_FILE") return { statusCode: 400, message: "Too many files or unexpected file field" };
    return { statusCode: 400, message: err.message };
  }
  const status = err.statusCode || err.status;
  if (Number.isInteger(status) && status >= 400 && status < 600) {
    return { statusCode: status, message: err.message };
  }
  return { statusCode: 500, message: "Internal Server Error" };
};

const errorHandler = (err, req, res, next) => {
  const { statusCode, message } = normalizeError(err);

  // 4xx = client mistakes (warn, no stack); 5xx = real faults (error + stack)
  if (statusCode >= 500) {
    logger.error("API Error", {
      method: req.method,
      url: req.originalUrl,
      statusCode,
      message: err.message,
      stack: err.stack,
    });
  } else {
    logger.warn("Request rejected", {
      method: req.method,
      url: req.originalUrl,
      statusCode,
      message,
    });
  }

  if (res.headersSent) return next(err);

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? "Internal Server Error" : message,
    data: null,
  });
};

export { errorHandler };
export default errorHandler;
