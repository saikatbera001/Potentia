/**
 * POTENTIA API Client Service
 * Interacts with Node.js Express backend and Python DeepFace service
 */

const API_BASE = '/api/auth';
const MENTAL_IOT_BASE = '/api/mental-iot';

function getAuthHeaders(extra = {}) {
  const token = typeof localStorage !== 'undefined' ? localStorage.getItem('potentia_token') : '';
  return {
    ...extra,
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

export const api = {
  // Login with email and password
  async login(email, password) {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');
    return data;
  },

  // Register user (student or faculty)
  async register(userData) {
    const res = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Registration failed');
    return data;
  },

  // Verify 6-digit OTP
  async verifyOtp(email, otp) {
    const res = await fetch(`${API_BASE}/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Invalid OTP code');
    return data;
  },

  // Resend OTP
  async resendOtp(email) {
    const res = await fetch(`${API_BASE}/resend-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to resend OTP');
    return data;
  },

  // Backend Health status
  async checkHealth() {
    try {
      const res = await fetch('/api/health');
      return await res.json();
    } catch {
      return { status: 'offline', mongo: 'disconnected' };
    }
  },

  // DeepFace facial emotion analysis
  async analyzeFace(imageBlob) {
    const formData = new FormData();
    formData.append('image', imageBlob, 'capture.jpg');
    const res = await fetch('/face-service/analyze', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Face analysis failed');
    return data;
  },

  // Trigger hardware camera snapshot & analysis on backend
  async snapCamera() {
    const res = await fetch('/face-service/camera-snap', {
      method: 'POST'
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Hardware camera capture failed');
    return data;
  },

  // Fetch cohort with Mental Potentiality & IoT metrics
  async getMentalIotStudents() {
    const res = await fetch(`${MENTAL_IOT_BASE}/students`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch cohort telemetry');
    return data;
  },

  // Fetch single student Mental Potentiality & IoT logs
  async getStudentMentalIot(studentId) {
    const res = await fetch(`${MENTAL_IOT_BASE}/student/${encodeURIComponent(studentId)}`, {
      headers: getAuthHeaders()
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch student telemetry');
    return data;
  },

  // Save Mental Potentiality & IoT + Faculty Evaluation
  async saveStudentEvaluation(payload) {
    const res = await fetch(`${MENTAL_IOT_BASE}/evaluate`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to save evaluation');
    return data;
  },

  // Log ESP32 / RFID / Mental telemetry ping
  async recordIoTPing(payload) {
    const res = await fetch(`${MENTAL_IOT_BASE}/iot-ping`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to record IoT telemetry');
    return data;
  },

  // Save DeepFace emotion result to FaceAnalysisLog & update Mental Potentiality
  async saveFaceAnalysisLog(payload) {
    const res = await fetch(`${MENTAL_IOT_BASE}/face-log`, {
      method: 'POST',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to save face analysis log');
    return data;
  }
};
