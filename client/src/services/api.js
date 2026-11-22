/**
 * POTENTIA API Client Service
 * Interacts with Node.js Express backend and Python DeepFace service
 */

const API_BASE = '/api/auth';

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
  }
};
