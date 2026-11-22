const mongoose = require("mongoose");

const evaluationSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        studentId: {
            type: String,
            required: true,
            trim: true
        },
        faculty: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        facultyId: {
            type: String,
            trim: true
        },
        academicScore: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },
        iotScore: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },
        facultyDirectScore: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },
        totalPotentialityScore: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },
        potentialCategory: {
            type: String,
            enum: ["High Potential", "Moderate Potential", "Needs Improvement"],
            default: "Moderate Potential"
        },
        remarks: {
            type: String,
            trim: true,
            default: ""
        },
        evaluationDate: {
            type: Date,
            default: Date.now
        },
        nextCycleDate: {
            type: Date
        }
    },
    {
        timestamps: true
    }
);

evaluationSchema.index({ studentId: 1, evaluationDate: -1 });

const Evaluation = mongoose.model("Evaluation", evaluationSchema);

module.exports = Evaluation;

