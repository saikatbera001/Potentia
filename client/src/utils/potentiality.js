/**
 * Shared Tri-Metric & Mental Potentiality helpers for React client.
 * Mirrors backend/utils/potentiality.js for seamless online/offline sync.
 */

const STORAGE_COHORT_KEY = 'potentia_mental_iot_cohort_v1';
const STORAGE_IOT_LOGS_KEY = 'potentia_mental_iot_logs_v1';

export const clampScore = (val, min = 0, max = 100) => {
  const num = Number(val);
  if (Number.isNaN(num)) return min;
  return Math.min(max, Math.max(min, num));
};

export const round1 = (val) => Math.round(val * 10) / 10;

export function computeMentalMetricsFromEmotions(emotions = {}, dominantEmotion = 'neutral') {
  const happy = clampScore(emotions.happy ?? (dominantEmotion === 'happy' ? 75 : 10));
  const neutral = clampScore(emotions.neutral ?? (dominantEmotion === 'neutral' ? 70 : 15));
  const surprise = clampScore(emotions.surprise ?? (dominantEmotion === 'surprise' ? 65 : 5));
  const sad = clampScore(emotions.sad ?? (dominantEmotion === 'sad' ? 65 : 2));
  const angry = clampScore(emotions.angry ?? (dominantEmotion === 'angry' ? 65 : 2));
  const fear = clampScore(emotions.fear ?? (dominantEmotion === 'fear' ? 65 : 2));
  const disgust = clampScore(emotions.disgust ?? (dominantEmotion === 'disgust' ? 65 : 1));

  const totalWeight = happy + neutral + surprise + sad + angry + fear + disgust || 100;
  const norm = 100 / totalWeight;

  const focusMood = (happy * 0.96 + neutral * 0.88 + surprise * 0.78) * norm;
  const stressLoad = (sad * 0.85 + angry * 1.0 + fear * 0.95 + disgust * 0.9) * norm;

  const focusIndex = Math.round(clampScore(focusMood - stressLoad * 0.3, 25, 98));
  const stressResilience = Math.round(clampScore(100 - stressLoad * 0.88, 20, 99));
  const mentalPotentialityScore = Math.round(clampScore(focusIndex * 0.55 + stressResilience * 0.45, 25, 98));

  const engagementLevel =
    mentalPotentialityScore >= 78 ? 'High' : mentalPotentialityScore >= 58 ? 'Moderate' : 'Low';
  const stressLevel =
    stressResilience >= 78 ? 'Low' : stressResilience >= 55 ? 'Moderate' : 'Elevated';

  return {
    focusIndex,
    stressIndex: Math.round(clampScore(stressLoad, 0, 100)),
    stressResilience,
    mentalPotentialityScore,
    engagementLevel,
    stressLevel
  };
}

export function computeMentalIoTScore({
  attentionFocus = 80,
  stressResilience = 80,
  iotLabPresence = 80,
  workstationActivity = 80
} = {}) {
  const score =
    clampScore(attentionFocus) * 0.30 +
    clampScore(stressResilience) * 0.25 +
    clampScore(iotLabPresence) * 0.25 +
    clampScore(workstationActivity) * 0.20;
  return round1(score);
}

export function computeFacultyRubricScore({
  technical = 85,
  communication = 80,
  discipline = 85,
  participation = 85,
  projectViva = 85
} = {}) {
  const score =
    clampScore(technical) * 0.25 +
    clampScore(communication) * 0.20 +
    clampScore(discipline) * 0.20 +
    clampScore(participation) * 0.15 +
    clampScore(projectViva) * 0.20;
  return round1(score);
}

export function computeTotalPotentiality(academicScore, iotScore, facultyDirectScore) {
  const acad = clampScore(academicScore);
  const iot = clampScore(iotScore);
  const fac = clampScore(facultyDirectScore);
  const total = round1(acad * 0.40 + iot * 0.30 + fac * 0.30);

  let status = 'Needs Improvement';
  let potentialCategory = 'Needs Improvement';
  if (total >= 80) {
    status = 'High';
    potentialCategory = 'High Potential';
  } else if (total >= 65) {
    status = 'Moderate';
    potentialCategory = 'Moderate Potential';
  }

  return { acad: round1(acad), iot: round1(iot), eval: round1(fac), total, status, potentialCategory };
}

export function deriveMentalStateLabel(iotScore, stressLevel = 'Low') {
  if (stressLevel === 'Elevated' || iotScore < 65) return 'Needs Support';
  if (iotScore >= 85) return 'Focused';
  if (iotScore >= 72) return 'Balanced';
  return 'Moderate';
}

export const DEFAULT_COHORT_STUDENTS = [
  {
    id: 'ST1001', roll: '18771025001', name: 'Rahul Sharma', dept: 'MCA', sem: 3, attendance: 92,
    mentor: 'Prof. Aripra Biswas', isMyMentee: true, acad: 88, iot: 82.2, eval: 90, total: 86.9, status: 'High',
    mentalHealthMetrics: { attentionFocus: 84, stressResilience: 82, iotLabPresence: 82, workstationActivity: 80, dominantEmotion: 'happy', mentalState: 'Balanced' },
    facultyRubric: { technical: 90, communication: 88, discipline: 92, participation: 88, projectViva: 92 }
  },
  {
    id: 'ST1002', roll: '18771025002', name: 'Priya Singh', dept: 'MCA', sem: 3, attendance: 95,
    mentor: 'Prof. Aripra Biswas', isMyMentee: true, acad: 92, iot: 85.3, eval: 94, total: 90.6, status: 'High',
    mentalHealthMetrics: { attentionFocus: 88, stressResilience: 84, iotLabPresence: 86, workstationActivity: 82, dominantEmotion: 'happy', mentalState: 'Focused' },
    facultyRubric: { technical: 94, communication: 92, discipline: 96, participation: 92, projectViva: 96 }
  },
  {
    id: 'ST1003', roll: '18771025003', name: 'Amit Roy', dept: 'CSE', sem: 3, attendance: 71,
    mentor: 'Dr. S. K. Roy', isMyMentee: false, acad: 74, iot: 68.0, eval: 75, total: 72.5, status: 'Moderate',
    mentalHealthMetrics: { attentionFocus: 68, stressResilience: 66, iotLabPresence: 70, workstationActivity: 68, dominantEmotion: 'neutral', mentalState: 'Moderate' },
    facultyRubric: { technical: 76, communication: 72, discipline: 74, participation: 75, projectViva: 78 }
  },
  {
    id: 'ST1004', roll: '18771025004', name: 'Sneha Patel', dept: 'IT', sem: 3, attendance: 88,
    mentor: 'Prof. Aripra Biswas', isMyMentee: true, acad: 81, iot: 79.1, eval: 84, total: 81.3, status: 'High',
    mentalHealthMetrics: { attentionFocus: 80, stressResilience: 78, iotLabPresence: 80, workstationActivity: 78, dominantEmotion: 'neutral', mentalState: 'Balanced' },
    facultyRubric: { technical: 84, communication: 86, discipline: 85, participation: 80, projectViva: 84 }
  },
  {
    id: 'ST1005', roll: '18771025005', name: 'Vikram Das', dept: 'MCA', sem: 3, attendance: 64,
    mentor: 'Prof. M. Chatterjee', isMyMentee: false, acad: 65, iot: 60.1, eval: 70, total: 65.0, status: 'Moderate',
    mentalHealthMetrics: { attentionFocus: 62, stressResilience: 58, iotLabPresence: 60, workstationActivity: 60, dominantEmotion: 'sad', mentalState: 'Needs Support' },
    facultyRubric: { technical: 70, communication: 68, discipline: 68, participation: 72, projectViva: 72 }
  },
  {
    id: 'ST1006', roll: '18771025006', name: 'Ananya Bose', dept: 'CSE', sem: 3, attendance: 98,
    mentor: 'Prof. Aripra Biswas', isMyMentee: true, acad: 95, iot: 91.2, eval: 96, total: 94.2, status: 'High',
    mentalHealthMetrics: { attentionFocus: 93, stressResilience: 90, iotLabPresence: 92, workstationActivity: 89, dominantEmotion: 'happy', mentalState: 'Focused' },
    facultyRubric: { technical: 96, communication: 95, discipline: 98, participation: 94, projectViva: 97 }
  },
  {
    id: 'ST1007', roll: '18771025007', name: 'Rohan Mehra', dept: 'IT', sem: 3, attendance: 58,
    mentor: 'Prof. Aripra Biswas', isMyMentee: true, acad: 58, iot: 61.9, eval: 60, total: 59.8, status: 'Needs Improvement',
    mentalHealthMetrics: { attentionFocus: 60, stressResilience: 56, iotLabPresence: 65, workstationActivity: 68, dominantEmotion: 'sad', mentalState: 'Needs Support' },
    facultyRubric: { technical: 62, communication: 58, discipline: 56, participation: 62, projectViva: 62 }
  }
];

export const DEFAULT_IOT_LOGS = [
  { studentId: 'ST1001', deviceId: 'NodeMCU-ESP32 #04', location: 'MCA Lab 302 - Seat B12', dominantEmotion: 'happy', mentalFocusScore: 84, stressResilience: 82, mentalPotentialityScore: 82.2, stressLevel: 'Low', status: 'Online', createdAt: new Date(Date.now() - 120000).toISOString() },
  { studentId: 'ST1002', deviceId: 'RFID Reader Door Gateway', location: 'Main Computing Block Entrance', dominantEmotion: 'happy', mentalFocusScore: 88, stressResilience: 84, mentalPotentialityScore: 85.3, stressLevel: 'Low', status: 'Verified', createdAt: new Date(Date.now() - 600000).toISOString() },
  { studentId: 'ST1007', deviceId: 'DeepFace Microservice', location: 'IT Lab 201 - Seat B02', dominantEmotion: 'sad', mentalFocusScore: 60, stressResilience: 56, mentalPotentialityScore: 61.9, stressLevel: 'Elevated', status: 'Synced', createdAt: new Date(Date.now() - 900000).toISOString() }
];

export function loadStoredCohort() {
  try {
    const raw = localStorage.getItem(STORAGE_COHORT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch { /* ignore */ }
  return DEFAULT_COHORT_STUDENTS;
}

export function saveStoredCohort(list) {
  try {
    localStorage.setItem(STORAGE_COHORT_KEY, JSON.stringify(list));
  } catch { /* ignore */ }
}

export function upsertStoredStudent(student) {
  if (!student?.id) return loadStoredCohort();
  const list = loadStoredCohort();
  const idx = list.findIndex((s) => s.id === student.id);
  const next = idx >= 0 ? list.map((s) => (s.id === student.id ? { ...s, ...student } : s)) : [student, ...list];
  saveStoredCohort(next);
  return next;
}

export function loadStoredIotLogs() {
  try {
    const raw = localStorage.getItem(STORAGE_IOT_LOGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch { /* ignore */ }
  return DEFAULT_IOT_LOGS;
}

export function appendStoredIotLog(entry) {
  const prev = loadStoredIotLogs();
  const next = [entry, ...prev].slice(0, 25);
  try {
    localStorage.setItem(STORAGE_IOT_LOGS_KEY, JSON.stringify(next));
  } catch { /* ignore */ }
  return next;
}
