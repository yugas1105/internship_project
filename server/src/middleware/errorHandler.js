
import logger from "../utils/logger.js";

const errorHandler = (err, req, res, next) => {

  const statusCode = err.statusCode || 500;

  logger.error("API Error", {
    method: req.method,
    url: req.originalUrl,
    statusCode,
    message: err.message,
    stack: err.stack
  });

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500
      ? "Internal Server Error"
      : err.message,
    data: null
  });
};

export default errorHandler;
