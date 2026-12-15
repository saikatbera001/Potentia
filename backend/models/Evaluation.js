const mongoose = require("mongoose");

const evaluationSchema = new mongoose.Schema(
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
        studentName: {
            type: String,
            trim: true,
            default: ""
        },
        rollNumber: {
            type: String,
            trim: true,
            default: ""
        },
        department: {
            type: String,
            trim: true,
            default: "MCA"
        },
        semester: {
            type: Number,
            default: 3
        },
        attendance: {
            type: Number,
            min: 0,
            max: 100,
            default: 85
        },
        mentorName: {
            type: String,
            trim: true,
            default: "Prof. Aripra Biswas"
        },
        faculty: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },
        facultyId: {
            type: String,
            trim: true,
            default: "FAC-201"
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
        mentalHealthMetrics: {
            attentionFocus: { type: Number, min: 0, max: 100, default: 80 },
            stressResilience: { type: Number, min: 0, max: 100, default: 80 },
            iotLabPresence: { type: Number, min: 0, max: 100, default: 82 },
            workstationActivity: { type: Number, min: 0, max: 100, default: 80 },
            dominantEmotion: { type: String, trim: true, default: "neutral" },
            mentalState: { type: String, trim: true, default: "Balanced" }
        },
        facultyDirectScore: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },
        facultyRubric: {
            technical: { type: Number, min: 0, max: 100, default: 85 },
            communication: { type: Number, min: 0, max: 100, default: 80 },
            discipline: { type: Number, min: 0, max: 100, default: 85 },
            participation: { type: Number, min: 0, max: 100, default: 85 },
            projectViva: { type: Number, min: 0, max: 100, default: 85 }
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

