const zod = require("zod");

const registerSchema = zod.object({
  name: zod.string().trim().min(2, "Name must be at least 2 characters"),
  email: zod.string().trim().pipe(zod.email("Invalid email address")),
  password: zod.string().min(6, "Password must be at least 6 characters"),
});

const loginSchema = zod.object({
  email: zod.string().trim().pipe(zod.email("Invalid email address")),
  password: zod.string().min(6, "Password must be at least 6 characters"),
});

module.exports = { registerSchema, loginSchema };
