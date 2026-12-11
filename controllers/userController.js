const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");
const bcrypt = require("bcrypt");

// ================= GET USER PROFILE =================

const getProfile = async (req, res) => {
    try {
        const db = getDB();
        const userId = req.user.userId;

        const user = await db.collection("users").findOne(
            { _id: new ObjectId(userId) },
            {
                projection: { password: 0 }
            }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Profile fetched successfully",
            user: user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= UPDATE USER PROFILE =================

const updateProfile = async (req, res) => {
    try {
        const { name } = req.body;

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "A valid name is required"
            });
        }

        const db = getDB();
        const userId = req.user.userId;

        const result = await db.collection("users").updateOne(
            { _id: new ObjectId(userId) },
            {
                $set: {
                    name: name.trim(),
                    updatedAt: new Date()
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Profile updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// ================= CHANGE PASSWORD =================

const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        // Check required fields
        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message: "Both current and new passwords are required"
            });
        }

        // Validate new password
        if (newPassword.length < 8) {
            return res.status(400).json({
                message: "New password must contain at least 8 characters"
            });
        }

        const db = getDB();
        const userId = req.user.userId;

        // Find logged-in user
        const user = await db.collection("users").findOne({
            _id: new ObjectId(userId)
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Verify current password
        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Current password is incorrect"
            });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update password in database
        await db.collection("users").updateOne(
            { _id: new ObjectId(userId) },
            {
                $set: {
                    password: hashedPassword,
                    passwordUpdatedAt: new Date()
                }
            }
        );

        res.status(200).json({
            message: "Password changed successfully"
        });
        
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= EXPORT =================

module.exports = {
    getProfile,
    updateProfile,
    changePassword
};
