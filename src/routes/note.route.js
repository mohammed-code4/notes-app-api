const express = require("express");
const {
  createNewNote,
  getAllNotes,
  getNoteById,
  deleteNoteById,
  updateNoteById,
} = require("../controllers/note.controller");
const { validate } = require("../middlewares/validate");
const {
  createNoteSchema,
  upadteNoteSchema,
} = require("../validations/note.validation");
const validateObjectId = require("../middlewares/validateObjectId");
const router = express.Router();

// create new note
router.post("/", validate(createNoteSchema), createNewNote);

// get all Notes
router.get("/", getAllNotes);

// get note by ID
router.get("/:id", validateObjectId, getNoteById);

// update note
router.patch(
  "/:id",
  validateObjectId,
  validate(upadteNoteSchema),
  updateNoteById,
);

// delete note
router.delete("/:id", validateObjectId, deleteNoteById);

module.exports = router;
