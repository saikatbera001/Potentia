/**
 * Shared Tri-Metric & Mental Potentiality scoring helpers.
 */

const clampScore = (val, min = 0, max = 100) => {
  const num = Number(val);
  if (Number.isNaN(num)) return min;
  return Math.min(max, Math.max(min, num));
};

const round1 = (val) => Math.round(val * 10) / 10;

/**
 * Derive Mental Potentiality metrics from DeepFace 7-emotion percentages.
 */
function computeMentalMetricsFromEmotions(emotions = {}, dominantEmotion = "neutral") {
  const happy = clampScore(emotions.happy ?? (dominantEmotion === "happy" ? 75 : 10));
  const neutral = clampScore(emotions.neutral ?? (dominantEmotion === "neutral" ? 70 : 15));
  const surprise = clampScore(emotions.surprise ?? (dominantEmotion === "surprise" ? 65 : 5));
  const sad = clampScore(emotions.sad ?? (dominantEmotion === "sad" ? 65 : 2));
  const angry = clampScore(emotions.angry ?? (dominantEmotion === "angry" ? 65 : 2));
  const fear = clampScore(emotions.fear ?? (dominantEmotion === "fear" ? 65 : 2));
  const disgust = clampScore(emotions.disgust ?? (dominantEmotion === "disgust" ? 65 : 1));

  const totalWeight = happy + neutral + surprise + sad + angry + fear + disgust || 100;
  const norm = 100 / totalWeight;

  const focusMood = (happy * 0.96 + neutral * 0.88 + surprise * 0.78) * norm;
  const stressLoad = (sad * 0.85 + angry * 1.0 + fear * 0.95 + disgust * 0.9) * norm;

  const focusIndex = Math.round(clampScore(focusMood - stressLoad * 0.3, 25, 98));
  const stressResilience = Math.round(clampScore(100 - stressLoad * 0.88, 20, 99));
  const mentalPotentialityScore = Math.round(clampScore(focusIndex * 0.55 + stressResilience * 0.45, 25, 98));

  const engagementLevel =
    mentalPotentialityScore >= 78 ? "High" : mentalPotentialityScore >= 58 ? "Moderate" : "Low";

  const stressLevel =
    stressResilience >= 78 ? "Low" : stressResilience >= 55 ? "Moderate" : "Elevated";

  return {
    focusIndex,
    stressIndex: Math.round(clampScore(stressLoad, 0, 100)),
    stressResilience,
    mentalPotentialityScore,
    engagementLevel,
    stressLevel
  };
}

/**
 * Compute composite Mental Potentiality & IoT (30% pillar) score from 4 sub-metrics.
 */
function computeMentalIoTScore({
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

/**
 * Compute 5-pillar Faculty Direct score (30% pillar).
 */
function computeFacultyRubricScore({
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

/**
 * Compute final 40:30:30 Tri-Metric Potentiality Index and classification.
 */
function computeTotalPotentiality(academicScore, iotScore, facultyDirectScore) {
  const acad = clampScore(academicScore);
  const iot = clampScore(iotScore);
  const fac = clampScore(facultyDirectScore);
  const totalPotentialityScore = round1(acad * 0.40 + iot * 0.30 + fac * 0.30);

  let potentialCategory = "Needs Improvement";
  let status = "Needs Improvement";
  if (totalPotentialityScore >= 80) {
    potentialCategory = "High Potential";
    status = "High";
  } else if (totalPotentialityScore >= 65) {
    potentialCategory = "Moderate Potential";
    status = "Moderate";
  }

  return {
    academicScore: round1(acad),
    iotScore: round1(iot),
    facultyDirectScore: round1(fac),
    totalPotentialityScore,
    potentialCategory,
    status
  };
}

function deriveMentalStateLabel(iotScore, stressLevel = "Low") {
  if (stressLevel === "Elevated" || iotScore < 65) return "Needs Support";
  if (iotScore >= 85) return "Focused";
  if (iotScore >= 72) return "Balanced";
  return "Moderate";
}

module.exports = {
  clampScore,
  round1,
  computeMentalMetricsFromEmotions,
  computeMentalIoTScore,
  computeFacultyRubricScore,
  computeTotalPotentiality,
  deriveMentalStateLabel
};
