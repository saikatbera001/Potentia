const mongoose = require("mongoose");

const academicRecordSchema = new mongoose.Schema(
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
        semester: {
            type: String,
            default: "Semester 3",
            trim: true
        },
        courseName: {
            type: String,
            required: true,
            trim: true
        },
        courseCode: {
            type: String,
            required: true,
            trim: true
        },
        internalMarks: {
            type: Number,
            min: 0,
            max: 100,
            default: 0
        },
        assessmentType: {
            type: String,
            enum: ["Internal", "Mid-Term", "Final", "Assignment", "Project"],
            default: "Internal"
        },
        score: {
            type: Number,
            required: true,
            min: 0,
            max: 100
        },
        grade: {
            type: String,
            enum: ["O", "A+", "A", "B+", "B", "C", "P", "F"],
            default: "A"
        },
        assessmentDate: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

academicRecordSchema.index({ student: 1, courseCode: 1 });
academicRecordSchema.index({ studentId: 1 });

const AcademicRecord = mongoose.model("AcademicRecord", academicRecordSchema);

module.exports = AcademicRecord;

