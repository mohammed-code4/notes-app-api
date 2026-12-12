const mongoose = require("mongoose");

const validateObjectId = (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      status: false,
      message: "Invalid note ID. Please provide a valid ID.",
    });
  }

  next();
};

module.exports = validateObjectId;
