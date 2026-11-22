const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        // Common name field
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        password: {
            type: String,
            required: function() {
                return this.authProvider === "local";
            }
        },

        role: {
            type: String,
            enum: ["student", "faculty"],
            required: true
        },

        // Student ID
        studentId: {
            type: String,
            trim: true,
            default: null
        },

        // Faculty ID
        facultyId: {
            type: String,
            trim: true,
            default: null
        },

        isVerified: {
            type: Boolean,
            default: false
        },

        otp: {
            type: String,
            default: null
        },

        otpExpires: {
            type: Date,
            default: null
        },

        department: {
            type: String,
            default: "MCA",
            trim: true
        },

        session: {
            type: String,
            default: "2024-2026",
            trim: true
        },

        profilePhoto: {
            type: String,
            default: null
        },

        googleId: {
            type: String,
            unique: true,
            sparse: true
        },

        authProvider: {
            type: String,
            enum: ["local", "google"],
            default: "local"
        },
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);

module.exports = User;