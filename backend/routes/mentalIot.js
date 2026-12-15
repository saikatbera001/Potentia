const express = require("express");
const mongoose = require("mongoose");
const {
  User,
  Evaluation,
  IoTActivity,
  FaceAnalysisLog
} = require("../models");
const { optionalAuth } = require("../middleware/auth");
const {
  clampScore,
  computeMentalMetricsFromEmotions,
  computeMentalIoTScore,
  computeFacultyRubricScore,
  computeTotalPotentiality,
  deriveMentalStateLabel
} = require("../utils/potentiality");

const router = express.Router();

const DEFAULT_COHORT = [
  {
    studentId: "ST1001",
    rollNumber: "18771025001",
    studentName: "Rahul Sharma",
    department: "MCA",
    semester: 3,
    attendance: 92,
    mentorName: "Prof. Aripra Biswas",
    academicScore: 88,
    mentalHealthMetrics: {
      attentionFocus: 84,
      stressResilience: 82,
      iotLabPresence: 82,
      workstationActivity: 80,
      dominantEmotion: "happy",
      mentalState: "Balanced"
    },
    facultyRubric: {
      technical: 90,
      communication: 88,
      discipline: 92,
      participation: 88,
      projectViva: 92
    },
    remarks: "Strong systems grasp with balanced lab attention and low fatigue.",
    deviceId: "ESP32-LAB302-04",
    location: "MCA Lab 302 - Seat B12"
  },
  {
    studentId: "ST1002",
    rollNumber: "18771025002",
    studentName: "Priya Singh",
    department: "MCA",
    semester: 3,
    attendance: 95,
    mentorName: "Prof. Aripra Biswas",
    academicScore: 92,
    mentalHealthMetrics: {
      attentionFocus: 88,
      stressResilience: 84,
      iotLabPresence: 86,
      workstationActivity: 82,
      dominantEmotion: "happy",
      mentalState: "Focused"
    },
    facultyRubric: {
      technical: 94,
      communication: 92,
      discipline: 96,
      participation: 92,
      projectViva: 96
    },
    remarks: "Consistent high focus across lab practicals and vivas.",
    deviceId: "ESP32-LAB302-02",
    location: "MCA Lab 302 - Seat A04"
  },
  {
    studentId: "ST1003",
    rollNumber: "18771025003",
    studentName: "Amit Roy",
    department: "CSE",
    semester: 3,
    attendance: 71,
    mentorName: "Dr. S. K. Roy",
    academicScore: 74,
    mentalHealthMetrics: {
      attentionFocus: 68,
      stressResilience: 66,
      iotLabPresence: 70,
      workstationActivity: 68,
      dominantEmotion: "neutral",
      mentalState: "Moderate"
    },
    facultyRubric: {
      technical: 76,
      communication: 72,
      discipline: 74,
      participation: 75,
      projectViva: 78
    },
    remarks: "Needs steadier lab attendance and stress pacing during midterms.",
    deviceId: "ESP32-LAB104-09",
    location: "CSE Lab 104 - Seat C08"
  },
  {
    studentId: "ST1004",
    rollNumber: "18771025004",
    studentName: "Sneha Patel",
    department: "IT",
    semester: 3,
    attendance: 88,
    mentorName: "Prof. Aripra Biswas",
    academicScore: 81,
    mentalHealthMetrics: {
      attentionFocus: 80,
      stressResilience: 78,
      iotLabPresence: 80,
      workstationActivity: 78,
      dominantEmotion: "neutral",
      mentalState: "Balanced"
    },
    facultyRubric: {
      technical: 84,
      communication: 86,
      discipline: 85,
      participation: 80,
      projectViva: 84
    },
    remarks: "Steady participation and calm problem-solving approach.",
    deviceId: "ESP32-LAB302-11",
    location: "MCA Lab 302 - Seat B07"
  },
  {
    studentId: "ST1005",
    rollNumber: "18771025005",
    studentName: "Vikram Das",
    department: "MCA",
    semester: 3,
    attendance: 64,
    mentorName: "Prof. M. Chatterjee",
    academicScore: 65,
    mentalHealthMetrics: {
      attentionFocus: 62,
      stressResilience: 58,
      iotLabPresence: 60,
      workstationActivity: 60,
      dominantEmotion: "sad",
      mentalState: "Needs Support"
    },
    facultyRubric: {
      technical: 70,
      communication: 68,
      discipline: 68,
      participation: 72,
      projectViva: 72
    },
    remarks: "Elevated fatigue indicators; recommend mentoring check-in.",
    deviceId: "ESP32-LAB302-15",
    location: "MCA Lab 302 - Seat D03"
  },
  {
    studentId: "ST1006",
    rollNumber: "18771025006",
    studentName: "Ananya Bose",
    department: "CSE",
    semester: 3,
    attendance: 98,
    mentorName: "Prof. Aripra Biswas",
    academicScore: 95,
    mentalHealthMetrics: {
      attentionFocus: 93,
      stressResilience: 90,
      iotLabPresence: 92,
      workstationActivity: 89,
      dominantEmotion: "happy",
      mentalState: "Focused"
    },
    facultyRubric: {
      technical: 96,
      communication: 95,
      discipline: 98,
      participation: 94,
      projectViva: 97
    },
    remarks: "Exemplary mental resilience, focus, and research leadership.",
    deviceId: "ESP32-LAB104-01",
    location: "CSE Lab 104 - Seat A01"
  },
  {
    studentId: "ST1007",
    rollNumber: "18771025007",
    studentName: "Rohan Mehra",
    department: "IT",
    semester: 3,
    attendance: 58,
    mentorName: "Prof. Aripra Biswas",
    academicScore: 58,
    mentalHealthMetrics: {
      attentionFocus: 60,
      stressResilience: 56,
      iotLabPresence: 65,
      workstationActivity: 68,
      dominantEmotion: "sad",
      mentalState: "Needs Support"
    },
    facultyRubric: {
      technical: 62,
      communication: 58,
      discipline: 56,
      participation: 62,
      projectViva: 62
    },
    remarks: "Shortage alert and elevated stress load; schedule counseling.",
    deviceId: "ESP32-LAB201-06",
    location: "IT Lab 201 - Seat B02"
  }
];

function ensureMongoConnected(res) {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      success: false,
      offline: true,
      message: "Database not connected yet"
    });
    return false;
  }
  return true;
}

async function seedDefaultCohortIfEmpty() {
  const existingCount = await Evaluation.countDocuments();
  if (existingCount > 0) return;

  const evalDocs = [];
  const iotDocs = [];

  for (const row of DEFAULT_COHORT) {
    const iotScore = computeMentalIoTScore(row.mentalHealthMetrics);
    const facultyScore = computeFacultyRubricScore(row.facultyRubric);
    const totals = computeTotalPotentiality(row.academicScore, iotScore, facultyScore);

    evalDocs.push({
      studentId: row.studentId,
      studentName: row.studentName,
      rollNumber: row.rollNumber,
      department: row.department,
      semester: row.semester,
      attendance: row.attendance,
      mentorName: row.mentorName,
      facultyId: "FAC-201",
      academicScore: totals.academicScore,
      iotScore: totals.iotScore,
      mentalHealthMetrics: row.mentalHealthMetrics,
      facultyDirectScore: totals.facultyDirectScore,
      facultyRubric: row.facultyRubric,
      totalPotentialityScore: totals.totalPotentialityScore,
      potentialCategory: totals.potentialCategory,
      remarks: row.remarks
    });

    iotDocs.push({
      studentId: row.studentId,
      deviceId: row.deviceId,
      location: row.location,
      sessionType: "lab_session",
      durationMinutes: 75,
      attentionScore: row.mentalHealthMetrics.attentionFocus,
      activityScore: row.mentalHealthMetrics.workstationActivity,
      mentalFocusScore: row.mentalHealthMetrics.attentionFocus,
      stressResilience: row.mentalHealthMetrics.stressResilience,
      stressLevel: row.mentalHealthMetrics.stressResilience >= 78 ? "Low" : row.mentalHealthMetrics.stressResilience >= 58 ? "Moderate" : "Elevated",
      dominantEmotion: row.mentalHealthMetrics.dominantEmotion,
      mentalPotentialityScore: totals.iotScore,
      status: "Completed"
    });
  }

  await Evaluation.insertMany(evalDocs);
  await IoTActivity.insertMany(iotDocs);
}

function formatEvaluationToStudent(doc) {
  const obj = doc.toObject ? doc.toObject() : doc;
  const acad = obj.academicScore ?? 80;
  const iot = obj.iotScore ?? 80;
  const evalScore = obj.facultyDirectScore ?? 80;
  const total = obj.totalPotentialityScore ?? computeTotalPotentiality(acad, iot, evalScore).totalPotentialityScore;
  const status = total >= 80 ? "High" : total >= 65 ? "Moderate" : "Needs Improvement";
  const metrics = obj.mentalHealthMetrics || {};

  return {
    id: obj.studentId,
    roll: obj.rollNumber || obj.studentId,
    name: obj.studentName || `Student ${obj.studentId}`,
    dept: obj.department || "MCA",
    sem: obj.semester || 3,
    attendance: obj.attendance ?? 85,
    mentor: obj.mentorName || "Prof. Aripra Biswas",
    isMyMentee: (obj.mentorName || "").toLowerCase().includes("aripra"),
    acad,
    iot,
    mentalHealthMetrics: {
      attentionFocus: metrics.attentionFocus ?? Math.round(iot),
      stressResilience: metrics.stressResilience ?? Math.round(iot),
      iotLabPresence: metrics.iotLabPresence ?? Math.round(iot),
      workstationActivity: metrics.workstationActivity ?? Math.round(iot),
      dominantEmotion: metrics.dominantEmotion || "neutral",
      mentalState: metrics.mentalState || deriveMentalStateLabel(iot)
    },
    eval: evalScore,
    facultyRubric: obj.facultyRubric || {
      technical: 85,
      communication: 80,
      discipline: 85,
      participation: 85,
      projectViva: 85
    },
    total,
    status,
    remarks: obj.remarks || "",
    updatedAt: obj.updatedAt || obj.evaluationDate
  };
}

/**
 * GET /api/mental-iot/students
 * Returns latest evaluation & Mental Potentiality/IoT summary per student.
 */
router.get("/students", optionalAuth, async (req, res) => {
  if (!ensureMongoConnected(res)) return;
  try {
    await seedDefaultCohortIfEmpty();

    const latestEvals = await Evaluation.aggregate([
      { $sort: { evaluationDate: -1, createdAt: -1 } },
      { $group: { _id: "$studentId", doc: { $first: "$$ROOT" } } },
      { $replaceRoot: { newRoot: "$doc" } },
      { $sort: { studentId: 1 } }
    ]);

    const recentLogs = await IoTActivity.find().sort({ createdAt: -1 }).limit(15).lean();
    const recentFaceLogs = await FaceAnalysisLog.find().sort({ createdAt: -1 }).limit(10).lean();

    return res.json({
      success: true,
      students: latestEvals.map(formatEvaluationToStudent),
      recentIotLogs: recentLogs,
      recentFaceLogs
    });
  } catch (err) {
    console.error("Error fetching mental-iot students:", err);
    return res.status(500).json({ success: false, message: "Failed to load mental & IoT cohort" });
  }
});

/**
 * GET /api/mental-iot/student/:studentId
 * Returns Mental Potentiality, IoT logs, and Face analysis history for one student.
 */
router.get("/student/:studentId", optionalAuth, async (req, res) => {
  if (!ensureMongoConnected(res)) return;
  try {
    await seedDefaultCohortIfEmpty();
    const studentId = req.params.studentId.trim();

    let latestEval = await Evaluation.findOne({ studentId }).sort({ evaluationDate: -1, createdAt: -1 }).lean();
    if (!latestEval) {
      // Fallback to ST1001 if newly registered student has no evaluation yet
      latestEval = await Evaluation.findOne({ studentId: "ST1001" }).sort({ evaluationDate: -1, createdAt: -1 }).lean();
    }

    const iotLogs = await IoTActivity.find({ studentId }).sort({ createdAt: -1 }).limit(15).lean();
    const faceLogs = await FaceAnalysisLog.find({ studentId }).sort({ createdAt: -1 }).limit(10).lean();

    return res.json({
      success: true,
      student: latestEval ? formatEvaluationToStudent(latestEval) : null,
      iotLogs,
      faceLogs
    });
  } catch (err) {
    console.error("Error fetching student mental-iot:", err);
    return res.status(500).json({ success: false, message: "Failed to fetch student telemetry" });
  }
});

/**
 * POST /api/mental-iot/evaluate
 * Saves Mental Potentiality & IoT + Faculty Rubric evaluation for a student.
 */
router.post("/evaluate", optionalAuth, async (req, res) => {
  if (!ensureMongoConnected(res)) return;
  try {
    const {
      studentId,
      studentName,
      rollNumber,
      department,
      semester,
      attendance,
      mentorName,
      academicScore,
      iotScore,
      mentalHealthMetrics,
      facultyDirectScore,
      facultyRubric,
      remarks,
      recordIotSnapshot
    } = req.body;

    if (!studentId) {
      return res.status(400).json({ success: false, message: "studentId is required" });
    }

    const cleanId = studentId.trim();
    const prev = await Evaluation.findOne({ studentId: cleanId }).sort({ evaluationDate: -1, createdAt: -1 }).lean();
    const userDoc = await User.findOne({ studentId: cleanId }).select("_id name department").lean();

    // Mental Fitness & IoT (30%) is sensor/AI-vision driven: preserve existing metrics
    // on faculty/admin evaluations so manual tampering is blocked.
    const nextMetrics = prev?.mentalHealthMetrics
      ? {
          attentionFocus: clampScore(prev.mentalHealthMetrics.attentionFocus ?? 80),
          stressResilience: clampScore(prev.mentalHealthMetrics.stressResilience ?? 80),
          iotLabPresence: clampScore(prev.mentalHealthMetrics.iotLabPresence ?? 80),
          workstationActivity: clampScore(prev.mentalHealthMetrics.workstationActivity ?? 80),
          dominantEmotion: prev.mentalHealthMetrics.dominantEmotion || "neutral",
          mentalState: prev.mentalHealthMetrics.mentalState || deriveMentalStateLabel(prev.iotScore ?? 80)
        }
      : {
          attentionFocus: clampScore(mentalHealthMetrics?.attentionFocus ?? 80),
          stressResilience: clampScore(mentalHealthMetrics?.stressResilience ?? 80),
          iotLabPresence: clampScore(mentalHealthMetrics?.iotLabPresence ?? 80),
          workstationActivity: clampScore(mentalHealthMetrics?.workstationActivity ?? 80),
          dominantEmotion: mentalHealthMetrics?.dominantEmotion || "neutral",
          mentalState: ""
        };

    const computedIot = prev
      ? clampScore(prev.iotScore ?? computeMentalIoTScore(nextMetrics))
      : (mentalHealthMetrics ? computeMentalIoTScore(nextMetrics) : clampScore(iotScore ?? 80));

    const stressLvl = nextMetrics.stressResilience >= 78 ? "Low" : nextMetrics.stressResilience >= 58 ? "Moderate" : "Elevated";
    if (!nextMetrics.mentalState) {
      nextMetrics.mentalState = deriveMentalStateLabel(computedIot, stressLvl);
    }

    const nextRubric = facultyRubric
      ? {
          technical: clampScore(facultyRubric.technical ?? 85),
          communication: clampScore(facultyRubric.communication ?? 80),
          discipline: clampScore(facultyRubric.discipline ?? 85),
          participation: clampScore(facultyRubric.participation ?? 85),
          projectViva: clampScore(facultyRubric.projectViva ?? 85)
        }
      : prev?.facultyRubric || { technical: 85, communication: 80, discipline: 85, participation: 85, projectViva: 85 };

    const computedFaculty = facultyRubric
      ? computeFacultyRubricScore(nextRubric)
      : clampScore(facultyDirectScore ?? prev?.facultyDirectScore ?? 85);

    const nextAcad = clampScore(academicScore ?? prev?.academicScore ?? 80);
    const totals = computeTotalPotentiality(nextAcad, computedIot, computedFaculty);

    const createdEval = await Evaluation.create({
      student: userDoc?._id || prev?.student || null,
      studentId: cleanId,
      studentName: studentName || userDoc?.name || prev?.studentName || cleanId,
      rollNumber: rollNumber || prev?.rollNumber || cleanId,
      department: department || userDoc?.department || prev?.department || "MCA",
      semester: semester || prev?.semester || 3,
      attendance: clampScore(attendance ?? prev?.attendance ?? 85),
      mentorName: mentorName || prev?.mentorName || "Prof. Aripra Biswas",
      faculty: req.user?.userId || prev?.faculty || null,
      facultyId: req.user?.email || prev?.facultyId || "FAC-201",
      academicScore: totals.academicScore,
      iotScore: totals.iotScore,
      mentalHealthMetrics: nextMetrics,
      facultyDirectScore: totals.facultyDirectScore,
      facultyRubric: nextRubric,
      totalPotentialityScore: totals.totalPotentialityScore,
      potentialCategory: totals.potentialCategory,
      remarks: remarks !== undefined ? String(remarks) : (prev?.remarks || "")
    });

    return res.status(201).json({
      success: true,
      message: "Faculty Rubric saved to MongoDB (Mental & IoT kept read-only)",
      student: formatEvaluationToStudent(createdEval)
    });
  } catch (err) {
    console.error("Error saving evaluation:", err);
    return res.status(500).json({ success: false, message: "Failed to save evaluation" });
  }
});

/**
 * POST /api/mental-iot/iot-ping
 * Records an IoT ESP32 / RFID / mental telemetry ping and updates student iotScore.
 */
router.post("/iot-ping", optionalAuth, async (req, res) => {
  if (!ensureMongoConnected(res)) return;
  try {
    const {
      studentId,
      deviceId = "ESP32-LAB302-04",
      location = "MCA Lab 302 - Workstation",
      sessionType = "lab_session",
      attentionScore = 84,
      activityScore = 82,
      mentalFocusScore,
      stressResilience = 82,
      iotLabPresence = 88,
      dominantEmotion = "neutral",
      durationMinutes = 60
    } = req.body;

    if (!studentId) {
      return res.status(400).json({ success: false, message: "studentId is required" });
    }

    const cleanId = studentId.trim();
    const prev = await Evaluation.findOne({ studentId: cleanId }).sort({ evaluationDate: -1, createdAt: -1 }).lean();
    const userDoc = await User.findOne({ studentId: cleanId }).select("_id name department").lean();

    const focus = clampScore(mentalFocusScore ?? attentionScore);
    const resilience = clampScore(stressResilience);
    const presence = clampScore(iotLabPresence);
    const activity = clampScore(activityScore);
    const stressLevel = resilience >= 78 ? "Low" : resilience >= 58 ? "Moderate" : "Elevated";

    const newIotScore = computeMentalIoTScore({
      attentionFocus: focus,
      stressResilience: resilience,
      iotLabPresence: presence,
      workstationActivity: activity
    });

    const mentalState = deriveMentalStateLabel(newIotScore, stressLevel);

    const iotLog = await IoTActivity.create({
      student: userDoc?._id || prev?.student || null,
      studentId: cleanId,
      deviceId,
      location,
      sessionType,
      durationMinutes: Number(durationMinutes) || 60,
      attentionScore: focus,
      activityScore: activity,
      mentalFocusScore: focus,
      stressResilience: resilience,
      stressLevel,
      dominantEmotion,
      mentalPotentialityScore: newIotScore,
      status: "Active"
    });

    const totals = computeTotalPotentiality(
      prev?.academicScore ?? 85,
      newIotScore,
      prev?.facultyDirectScore ?? 85
    );

    const updatedEval = await Evaluation.create({
      student: userDoc?._id || prev?.student || null,
      studentId: cleanId,
      studentName: prev?.studentName || userDoc?.name || cleanId,
      rollNumber: prev?.rollNumber || cleanId,
      department: prev?.department || userDoc?.department || "MCA",
      semester: prev?.semester || 3,
      attendance: prev?.attendance ?? 85,
      mentorName: prev?.mentorName || "Prof. Aripra Biswas",
      faculty: prev?.faculty || req.user?.userId || null,
      facultyId: prev?.facultyId || "FAC-201",
      academicScore: totals.academicScore,
      iotScore: totals.iotScore,
      mentalHealthMetrics: {
        attentionFocus: focus,
        stressResilience: resilience,
        iotLabPresence: presence,
        workstationActivity: activity,
        dominantEmotion,
        mentalState
      },
      facultyDirectScore: totals.facultyDirectScore,
      facultyRubric: prev?.facultyRubric || {
        technical: 85,
        communication: 80,
        discipline: 85,
        participation: 85,
        projectViva: 85
      },
      totalPotentialityScore: totals.totalPotentialityScore,
      potentialCategory: totals.potentialCategory,
      remarks: prev?.remarks || ""
    });

    return res.status(201).json({
      success: true,
      iotLog,
      student: formatEvaluationToStudent(updatedEval)
    });
  } catch (err) {
    console.error("Error recording IoT ping:", err);
    return res.status(500).json({ success: false, message: "Failed to record IoT telemetry" });
  }
});

/**
 * POST /api/mental-iot/face-log
 * Logs DeepFace emotion prediction and updates student's Mental Potentiality & IoT score.
 */
router.post("/face-log", optionalAuth, async (req, res) => {
  if (!ensureMongoConnected(res)) return;
  try {
    const {
      studentId,
      dominantEmotion = "neutral",
      emotions = {},
      source = "webcam"
    } = req.body;

    const cleanId = studentId ? studentId.trim() : null;
    const derived = computeMentalMetricsFromEmotions(emotions, dominantEmotion);
    const userDoc = cleanId ? await User.findOne({ studentId: cleanId }).select("_id name department").lean() : null;

    const faceLog = await FaceAnalysisLog.create({
      student: userDoc?._id || null,
      studentId: cleanId,
      dominantEmotion,
      emotions: {
        happy: Number(emotions.happy || 0),
        sad: Number(emotions.sad || 0),
        angry: Number(emotions.angry || 0),
        neutral: Number(emotions.neutral || 0),
        surprise: Number(emotions.surprise || 0),
        fear: Number(emotions.fear || 0),
        disgust: Number(emotions.disgust || 0)
      },
      engagementLevel: derived.engagementLevel,
      focusIndex: derived.focusIndex,
      stressIndex: derived.stressIndex,
      mentalPotentialityScore: derived.mentalPotentialityScore,
      source
    });

    let updatedStudent = null;
    if (cleanId) {
      const prev = await Evaluation.findOne({ studentId: cleanId }).sort({ evaluationDate: -1, createdAt: -1 }).lean();
      const presence = prev?.mentalHealthMetrics?.iotLabPresence ?? 84;
      const activity = prev?.mentalHealthMetrics?.workstationActivity ?? 82;
      const newIotScore = computeMentalIoTScore({
        attentionFocus: derived.focusIndex,
        stressResilience: derived.stressResilience,
        iotLabPresence: presence,
        workstationActivity: activity
      });
      const mentalState = deriveMentalStateLabel(newIotScore, derived.stressLevel);
      const totals = computeTotalPotentiality(
        prev?.academicScore ?? 85,
        newIotScore,
        prev?.facultyDirectScore ?? 85
      );

      const createdEval = await Evaluation.create({
        student: userDoc?._id || prev?.student || null,
        studentId: cleanId,
        studentName: prev?.studentName || userDoc?.name || cleanId,
        rollNumber: prev?.rollNumber || cleanId,
        department: prev?.department || userDoc?.department || "MCA",
        semester: prev?.semester || 3,
        attendance: prev?.attendance ?? 85,
        mentorName: prev?.mentorName || "Prof. Aripra Biswas",
        faculty: prev?.faculty || req.user?.userId || null,
        facultyId: prev?.facultyId || "FAC-201",
        academicScore: totals.academicScore,
        iotScore: totals.iotScore,
        mentalHealthMetrics: {
          attentionFocus: derived.focusIndex,
          stressResilience: derived.stressResilience,
          iotLabPresence: presence,
          workstationActivity: activity,
          dominantEmotion,
          mentalState
        },
        facultyDirectScore: totals.facultyDirectScore,
        facultyRubric: prev?.facultyRubric || {
          technical: 85,
          communication: 80,
          discipline: 85,
          participation: 85,
          projectViva: 85
        },
        totalPotentialityScore: totals.totalPotentialityScore,
        potentialCategory: totals.potentialCategory,
        remarks: prev?.remarks || ""
      });

      updatedStudent = formatEvaluationToStudent(createdEval);
    }

    return res.status(201).json({
      success: true,
      faceLog,
      derivedMetrics: derived,
      student: updatedStudent
    });
  } catch (err) {
    console.error("Error saving face analysis log:", err);
    return res.status(500).json({ success: false, message: "Failed to persist face analysis" });
  }
});

module.exports = router;
