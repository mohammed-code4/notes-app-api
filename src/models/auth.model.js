const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

const authModelSchema = new mongoose.Schema({
  name: { type: String, trim: true, required: true },
  email: { type: String, trim: true, required: true, unique: true },
  password: { type: String, trim: true, required: true },
});

authModelSchema.method("generateToken", function () {
  const token = jwt.sign(
    {
      name: this.name,
      id: this._id,
    },
    process.env.JWT_SECRET,
  );
  return token;
});

const AuthModel = mongoose.model("users", authModelSchema);

module.exports = AuthModel;
