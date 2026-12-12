const asyncHandler = require("./asyncHandler");
const jwt = require("jsonwebtoken");

const verifyToken = asyncHandler((req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      status: false,
      message: "Access denied. Token is required.",
    });
  }

  // get token
  const token = authHeader.split(" ")[1];

  // Verify token
  const decode = jwt.verify(token, process.env.JWT_SECRET);

  req.user_id = decode.id;

  next();
});

module.exports = verifyToken;
