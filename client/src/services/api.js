/**
 * POTENTIA API Client Service
 * Interacts with Node.js Express backend and Python DeepFace service
 */

const API_ORIGIN = import.meta.env.VITE_API_ORIGIN || '';
const API_BASE = `${API_ORIGIN}/api/auth`;
const MENTAL_IOT_BASE = `${API_ORIGIN}/api/mental-iot`;
const FACE_BASE = import.meta.env.VITE_FACE_SERVICE_URL || `${API_ORIGIN}/face-service`;

function getAuthHeaders(extra = {}) {
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('potentia_token') : '';
  return {
    ...extra,
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

function makeOfflineError(message = 'Backend service is unavailable in static demo mode.') {
  const err = new Error(message);
  err.isOffline = true;
  err.isStaticHost = true;
  return err;
}

async function parseJsonSafe(res) {
  const contentType = res.headers.get('content-type') || '';
  const text = await res.text();
  const trimmed = text.trim();

  // GitHub Pages / static hosts return HTML (404.html / index.html) for API routes
  if (!contentType.includes('application/json') || trimmed.startsWith('<')) {
    throw makeOfflineError('Backend API is not connected on this static site.');
  }

  try {
    return trimmed ? JSON.parse(trimmed) : {};
  } catch {
    throw makeOfflineError('Received non-JSON response from server.');
  }
}

async function safeFetchJson(url, options) {
  let res;
  try {
    res = await fetch(url, options);
  } catch {
    throw makeOfflineError('Unable to reach backend server.');
  }
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.message || data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  // Login with email and password
  async login(email, password) {
    return safeFetchJson(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
  },

  // Register user (student or faculty)
  async register(userData) {
    return safeFetchJson(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
  },

  // Verify 6-digit OTP
  async verifyOtp(email, otp) {
    return safeFetchJson(`${API_BASE}/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp })
    });
  },

  // Resend OTP
  async resendOtp(email) {
    return safeFetchJson(`${API_BASE}/resend-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
  },

  // Backend Health status
  async checkHealth() {
    try {
      const data = await safeFetchJson(`${API_ORIGIN}/api/health`);
      return data;
    } catch {
      return { status: 'offline', mongo: 'disconnected' };
    }
  },

  // DeepFace facial emotion analysis
  async analyzeFace(imageBlob) {
    const formData = new FormData();
    formData.append('image', imageBlob, 'capture.jpg');
    return safeFetchJson(`${FACE_BASE}/analyze`, {
      method: 'POST',
      body: formData
    });
  },

  // Trigger hardware camera snapshot & analysis on backend
  async snapCamera() {
    return safeFetchJson(`${FACE_BASE}/camera-snap`, {
      method: 'POST'
    });
  },

  // Fetch cohort with Mental Potentiality & IoT metrics
  async getMentalIotStudents() {
    return safeFetchJson(`${MENTAL_IOT_BASE}/students`, {
      headers: getAuthHeaders()
    });
  },

  // Fetch single student Mental Potentiality & IoT logs
  async getStudentMentalIot(studentId) {
    return safeFetchJson(`${MENTAL_IOT_BASE}/student/${encodeURIComponent(studentId)}`, {
      headers: getAuthHeaders()
    });
  },

  // Save Mental Potentiality & IoT + Faculty Evaluation
  async saveStudentEvaluation(payload) {
    return safeFetchJson(`${MENTAL_IOT_BASE}/evaluate`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload)
    });
  },

  // Log ESP32 / RFID / Mental telemetry ping
  async recordIoTPing(payload) {
    return safeFetchJson(`${MENTAL_IOT_BASE}/iot-ping`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload)
    });
  },

  // Save DeepFace emotion result to FaceAnalysisLog & update Mental Potentiality
  async saveFaceAnalysisLog(payload) {
    return safeFetchJson(`${MENTAL_IOT_BASE}/face-log`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload)
    });
  }
};
