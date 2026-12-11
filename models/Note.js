const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

// CREATE NOTE
const createNote = async (noteData) => {
    const db = getDB();

    const note = {
        ...noteData,
        createdAt: new Date(),
        updatedAt: new Date()
    };

    return await db.collection("notes").insertOne(note);
};

// GET USER NOTES
const getUserNotes = async (userId) => {
    const db = getDB();

    return await db.collection("notes")
        .find({ userId: userId })
        .sort({ createdAt: -1 })
        .toArray();
};

// UPDATE NOTE
const updateNote = async (noteId, userId, updateData) => {
    const db = getDB();

    return await db.collection("notes").updateOne(
        {
            _id: new ObjectId(noteId),
            userId: userId
        },
        {
            $set: {
                ...updateData,
                updatedAt: new Date()
            }
        }
    );
};

// DELETE NOTE
const deleteNote = async (noteId, userId) => {
    const db = getDB();

    return await db.collection("notes").deleteOne({
        _id: new ObjectId(noteId),
        userId: userId
    });
};

module.exports = {
    createNote,
    getUserNotes,
    updateNote,
    deleteNote
};