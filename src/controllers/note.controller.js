const { regex } = require("zod");
const asyncHandler = require("../middlewares/asyncHandler");
const NoteModel = require("../models/note.model");

const createNewNote = asyncHandler(async (req, res) => {
  const newNote = new NoteModel({ ...req.body, user_id: req.user_id });

  const note = await newNote.save();

  res.status(201).json({
    status: true,
    message: "Note created successfully.",
    data: note,
  });
});

// makes user text safe to use inside a regex
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const getAllNotes = asyncHandler(async (req, res) => {
  let filter = { user_id: req.user_id };

  const search = typeof req.query.q === "string" ? req.query.q.trim() : "";

  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = [{ title: regex }, { content: regex }];
  }

  if (typeof req.query.status === "string") {
    filter.status = req.query.status;
  }

  const notes = await NoteModel.find(filter).sort({ createdAt: -1 });

  res.status(200).json({
    status: true,
    message: "Notes retrieved successfully.",
    data: notes,
  });
});

const getNoteById = asyncHandler(async (req, res) => {
  const note = await NoteModel.findById(req.params.id);
  if (!note) {
    res.status(404).json({
      status: false,
      message: "Note not Found.",
    });
  }
  res.status(200).json({
    status: true,
    message: "Note retrieved successfully.",
    data: note,
  });
});

const deleteNoteById = asyncHandler(async (req, res) => {
  const note = await NoteModel.findByIdAndDelete(req.params.id);
  res.status(200).json({
    status: true,
    message: "Note deleted successfully.",
    data: note,
  });
});

const updateNoteById = asyncHandler(async (req, res) => {
  const note = await NoteModel.findByIdAndUpdate(req.params.id, {
    ...req.body,
  });

  res.status(200).json({
    status: true,
    message: "Note upadte successfully.",
    data: note,
  });
});

module.exports = {
  getAllNotes,
  createNewNote,
  getNoteById,
  deleteNoteById,
  updateNoteById,
};
