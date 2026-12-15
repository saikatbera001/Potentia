const mongoose = require("mongoose");

const iotActivitySchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },
        studentId: {
            type: String,
            required: true,
            trim: true
        },
        deviceId: {
            type: String,
            default: "IOT-LAB-01",
            trim: true
        },
        location: {
            type: String,
            default: "IoT Embedded Systems Lab",
            trim: true
        },
        sessionType: {
            type: String,
            enum: ["lab_session", "lecture", "project_work", "seminar"],
            default: "lab_session"
        },
        entryTime: {
            type: Date,
            default: Date.now
        },
        exitTime: {
            type: Date,
            default: null
        },
        durationMinutes: {
            type: Number,
            default: 60
        },
        attentionScore: {
            type: Number,
            min: 0,
            max: 100,
            default: 75
        },
        activityScore: {
            type: Number,
            min: 0,
            max: 100,
            default: 80
        },
        mentalFocusScore: {
            type: Number,
            min: 0,
            max: 100,
            default: 78
        },
        stressResilience: {
            type: Number,
            min: 0,
            max: 100,
            default: 80
        },
        stressLevel: {
            type: String,
            enum: ["Low", "Moderate", "Elevated"],
            default: "Low"
        },
        dominantEmotion: {
            type: String,
            trim: true,
            default: "neutral"
        },
        mentalPotentialityScore: {
            type: Number,
            min: 0,
            max: 100,
            default: 79
        },
        status: {
            type: String,
            enum: ["Active", "Completed", "Absent"],
            default: "Completed"
        }
    },
    {
        timestamps: true
    }
);

iotActivitySchema.index({ studentId: 1, createdAt: -1 });

const IoTActivity = mongoose.model("IoTActivity", iotActivitySchema);

module.exports = IoTActivity;

