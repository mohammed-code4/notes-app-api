const express = require("express");
const {
  registerController,
  loginController,
} = require("../controllers/auth.controller");
const { validate } = require("../middlewares/validate");

const {
  registerSchema,
  loginSchema,
} = require("../validations/auth.validation");

const { registerMiddleware } = require("../middlewares/auth.middleware");
const router = express.Router();

router.post(
  "/register",
  validate(registerSchema),
  registerMiddleware,
  registerController,
);

router.post("/login", validate(loginSchema), loginController);

module.exports = router;
