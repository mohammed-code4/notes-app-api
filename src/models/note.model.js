const mongoose = require("mongoose");

// title + content + status
const noteSchema = new mongoose.Schema( 
  {
    title: { type: String, trim: true },
    content: { type: String, trim: true },
    status: {
      type: String,
      trim: true,
      default: "not-start",
      enum: ["not-start", "in-progress", "done", "pending"],
    },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const NoteModel = mongoose.model("notes", noteSchema);

module.exports = NoteModel;
