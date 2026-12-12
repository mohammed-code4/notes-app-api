const asyncHandler = require("../middlewares/asyncHandler");
const NoteModel = require("../models/note.route");

const createNewNote = asyncHandler(async (req, res) => {
  const newNote = new NoteModel({ ...req.body, user_id: req.user_id });

  const note = await newNote.save();

  res.status(201).json({
    status: true,
    message: "Note created successfully.",
    data: note,
  });
});

const getAllNotes = asyncHandler(async (req, res) => {
  const notes = await NoteModel.find({ user_id: req.user_id });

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
