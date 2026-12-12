const AuthModel = require("../models/auth.model");
const asyncHandler = require("./asyncHandler");

const registerMiddleware = asyncHandler(async (req, res, next) => {
  const { email, password, name } = req.body;
  // check if email not used
  const user = await AuthModel.findOne({ email: email });
  if (user) {
    return res.status(400).json({
      status: false,
      message: "email is already used",
    });
  }

  next();
});

module.exports = { registerMiddleware };
