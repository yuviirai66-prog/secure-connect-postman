const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createNote,
    getNotes,
    updateNote,
    deleteNote
} = require("../controllers/noteController");

// CREATE NOTE
router.post("/", authMiddleware, createNote);

// GET NOTES
router.get("/", authMiddleware, getNotes);

// UPDATE NOTE
router.put("/:id", authMiddleware, updateNote);

// DELETE NOTE
router.delete("/:id", authMiddleware, deleteNote);

module.exports = router;