const zod = require("zod");

const createNoteSchema = zod.object({
  title: zod.string().min(3, "title must be at latest 3 char"),
  content: zod.string().min(10, "title must be at latest 10 char"),
  status: zod
    .enum(["not-start", "in-progress", "done", "pending"])
    .default("not-start")
    .optional(),
});

// partial() make all fileds optional but not ignore vaidation
const upadteNoteSchema = createNoteSchema.partial();

module.exports = { createNoteSchema, upadteNoteSchema };
