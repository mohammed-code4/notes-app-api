const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const { ZodError } = require("zod");

const errorHandler = (err, req, res, next) => {
  console.error(err);

  // Zod Validation Error
  if (err instanceof ZodError) {
    return res.status(400).json({
      status: false,
      message: err.issues[0].message,
      errors: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  // JWT Expired Token
  if (err instanceof jwt.TokenExpiredError) {
    return res.status(401).json({
      status: false,
      message: "Token has expired.",
    });
  }

  // JWT Invalid Token
  if (err instanceof jwt.JsonWebTokenError) {
    return res.status(401).json({
      status: false,
      message: "Invalid token.",
    });
  }

  // Mongoose Validation Error
  if (err instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      status: false,
      message: Object.values(err.errors)[0].message,
      errors: Object.values(err.errors).map((error) => ({
        field: error.path,
        message: error.message,
      })),
    });
  }

  // Mongoose Cast Error
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      status: false,
      message: `Invalid value for ${err.path}.`,
    });
  }

  // MongoDB Duplicate Key Error
  if (err.code === 11000) {
    return res.status(409).json({
      status: false,
      message: `${Object.keys(err.keyPattern)[0]} exists.`,
    });
  }

  // Default Error
  return res.status(err.statusCode || 500).json({
    status: false,
    message:
      err.statusCode && err.statusCode < 500
        ? err.message
        : "Internal server error.",
  });
};

module.exports = errorHandler;
