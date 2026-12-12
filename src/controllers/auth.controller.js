const asyncHandler = require("../middlewares/asyncHandler");
const bcrypt = require("bcrypt");
const AuthModel = require("../models/auth.model");

const registerController = asyncHandler(async (req, res) => {
  const { password, ...userData } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new AuthModel({
    ...userData,
    password: hashedPassword,
  });

  const data = await newUser.save();

  res.status(201).json({
    status: true,
    message: "Account created successfully.",
    user: {
      _id: data._id,
      name: data.name,
      email: data.email,
    },
  });
});

const loginController = asyncHandler(async (req, res) => {
  const reqBody = req.body;

  // check user in DB
  const user = await AuthModel.findOne({ email: reqBody.email });
  if (!user) {
    return res.status(400).json({
      status: false,
      message: "Invalid email or password",
    });
  }

  // check password
  const matchPassword = await bcrypt.compare(req.body.password, user.password);
  if (!matchPassword) {
    return res.status(400).json({
      status: false,
      message: "Invalid email or password ",
    });
  }

  // Generate Token
  const token = user.generateToken();

  res.status(200).json({
    status: true,
    message: "logging successfully.",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    token: token,
  });
});

module.exports = {
  registerController,
  loginController,
};
