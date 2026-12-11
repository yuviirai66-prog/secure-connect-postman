const Note = require("../models/Note");
const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

// ================= CREATE NOTE =================

const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        const note = await Note.createNote({
            title,
            content,
            userId: req.user.userId
        });

        res.status(201).json({
            message: "Note created successfully",
            noteId: note.insertedId
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating note",
            error: error.message
        });
    }
};


// ================= GET NOTES =================

const getNotes = async (req, res) => {
    try {
        const notes = await Note.getUserNotes(req.user.userId);

        res.status(200).json({
            message: "Notes fetched successfully",
            notes
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching notes",
            error: error.message
        });
    }
};


// ================= UPDATE NOTE =================

const updateNote = async (req, res) => {
    try {
        const { title, content } = req.body;
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        if (!title && !content) {
            return res.status(400).json({
                message: "Provide title or content to update"
            });
        }

        const updateData = {};

        if (title !== undefined) updateData.title = title;
        if (content !== undefined) updateData.content = content;

        const result = await Note.updateNote(
            id,
            req.user.userId,
            updateData
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating note",
            error: error.message
        });
    }
};


// ================= DELETE NOTE =================

const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid note ID"
            });
        }

        const db = getDB();

        const result = await db.collection("notes").deleteOne({
            _id: new ObjectId(id),
            userId: req.user.userId
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Note not found or unauthorized"
            });
        }

        res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting note",
            error: error.message
        });
    }
};


// ================= EXPORT FUNCTIONS =================

module.exports = {
    createNote,
    getNotes,
    updateNote,
    deleteNote
};