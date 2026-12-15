const mongoose = require("mongoose");

const faceAnalysisLogSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },
        studentId: {
            type: String,
            trim: true,
            default: null
        },
        dominantEmotion: {
            type: String,
            required: true,
            trim: true
        },
        emotions: {
            happy: { type: Number, default: 0 },
            sad: { type: Number, default: 0 },
            angry: { type: Number, default: 0 },
            neutral: { type: Number, default: 0 },
            surprise: { type: Number, default: 0 },
            fear: { type: Number, default: 0 },
            disgust: { type: Number, default: 0 }
        },
        engagementLevel: {
            type: String,
            enum: ["High", "Moderate", "Low"],
            default: "Moderate"
        },
        focusIndex: {
            type: Number,
            min: 0,
            max: 100,
            default: 80
        },
        stressIndex: {
            type: Number,
            min: 0,
            max: 100,
            default: 18
        },
        mentalPotentialityScore: {
            type: Number,
            min: 0,
            max: 100,
            default: 80
        },
        source: {
            type: String,
            enum: ["webcam", "hardware_camera", "upload"],
            default: "webcam"
        }
    },
    {
        timestamps: true
    }
);

faceAnalysisLogSchema.index({ studentId: 1, createdAt: -1 });

const FaceAnalysisLog = mongoose.model("FaceAnalysisLog", faceAnalysisLogSchema);

module.exports = FaceAnalysisLog;

