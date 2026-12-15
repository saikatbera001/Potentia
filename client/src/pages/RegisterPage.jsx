import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import confetti from 'canvas-confetti';
import {
  Atom,
  User,
  Mail,
  Lock,
  Building2,
  IdCard,
  Calendar,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  School,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';

export default function RegisterPage() {
  const { role, selectRole } = useAuth();
  const navigate = useNavigate();

  // Step 1: form, Step 2: OTP
  const [step, setStep] = useState(1);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState('MCA');
  const [studentId, setStudentId] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [session, setSession] = useState('2024-2026');

  // OTP State (6 digits)
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = [useRef(), useRef(), useRef(), useRef(), useRef(), useRef()];

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Handle Step 1 Registration
  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const payload = {
        name,
        email: email.trim().toLowerCase(),
        password,
        role,
        department,
        studentId: role === 'student' ? studentId : undefined,
        facultyId: role === 'faculty' ? facultyId : undefined,
        session: role === 'student' ? session : undefined
      };

      await api.register(payload);
      setSuccess('Verification OTP sent to your email address!');
      setStep(2);
      setTimeout(() => inputRefs[0].current?.focus(), 200);
    } catch (err) {
      if (err.isOffline || err.isStaticHost) {
        setError('Live OTP registration requires the Express backend. Use Demo Student / Demo Faculty on the Sign In page to explore.');
      } else {
        setError(err.message || 'Registration failed. Please check inputs.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP digit changes
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-advance
    if (value && index < 5) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  // Handle Step 2 OTP Verification
  const handleVerifyOtp = async () => {
    const fullOtp = otp.join('');
    if (fullOtp.length !== 6) {
      setError('Please enter all 6 digits of the OTP code.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await api.verifyOtp(email, fullOtp);
      setSuccess('Email verified successfully! Welcome to POTENTIA.');

      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 }
      });

      setTimeout(() => {
        navigate('/login');
      }, 1400);
    } catch (err) {
      setError(err.message || 'Invalid or expired OTP code.');
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const handleResend = async () => {
    setError('');
    try {
      await api.resendOtp(email);
      setSuccess('A new 6-digit OTP code has been sent to your email.');
    } catch (err) {
      setError(err.message || 'Failed to resend code.');
    }
  };

  return (
    <div style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px'
    }}>
      
      {/* Ambient background glow */}
      <div className="ambient-glow-wrapper">
        <div className="ambient-orb-1"></div>
        <div className="ambient-orb-3"></div>
      </div>

      <Link
        to="/"
        style={{
          position: 'absolute',
          top: '28px',
          left: '28px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 14px',
          borderRadius: '999px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          color: 'var(--text-main)',
          textDecoration: 'none',
          fontSize: '0.9rem',
          fontWeight: '600',
          transition: 'all 0.2s',
          zIndex: 10,
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = '#4f46e5'}
        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
      >
        <ArrowLeft size={16} />
        <span>Back to Home</span>
      </Link>

      <div className="butter-card scroll-fade-up" style={{
        maxWidth: '480px',
        width: '100%',
        padding: '36px 30px',
        position: 'relative',
        zIndex: 1,
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        boxShadow: 'var(--shadow-card)'
      }}>
        
        {step === 1 ? (
          <div>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '999px',
                background: 'var(--bg-accent-indigo)',
                border: '1px solid var(--border-accent-indigo)',
                color: '#4f46e5',
                fontSize: '0.84rem',
                fontWeight: '600',
                marginBottom: '10px'
              }}>
                <Atom size={16} />
                <span>Join POTENTIA</span>
              </div>

              <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.5px', marginBottom: '4px' }}>
                Create Account
              </h2>
              <p style={{ color: 'var(--text-subtle)', fontSize: '0.9rem' }}>
                Start monitoring and discovering student potential
              </p>
            </div>

            {/* Role Switch */}
            <div style={{
              display: 'flex',
              background: 'var(--bg-surface)',
              padding: '4px',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle)',
              marginBottom: '20px'
            }}>
              <button
                type="button"
                onClick={() => selectRole('student')}
                style={{
                  flex: 1,
                  padding: '9px',
                  border: 'none',
                  borderRadius: '9px',
                  background: role === 'student' ? 'linear-gradient(135deg, #4f46e5, #6366f1)' : 'transparent',
                  color: role === 'student' ? '#ffffff' : 'var(--text-subtle)',
                  fontWeight: '600',
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: role === 'student' ? '0 4px 12px rgba(79, 70, 229, 0.25)' : 'none'
                }}
              >
                <GraduationCap size={16} />
                <span>Student</span>
              </button>

              <button
                type="button"
                onClick={() => selectRole('faculty')}
                style={{
                  flex: 1,
                  padding: '9px',
                  border: 'none',
                  borderRadius: '9px',
                  background: role === 'faculty' ? 'linear-gradient(135deg, #4f46e5, #6366f1)' : 'transparent',
                  color: role === 'faculty' ? '#ffffff' : 'var(--text-subtle)',
                  fontWeight: '600',
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: role === 'faculty' ? '0 4px 12px rgba(79, 70, 229, 0.25)' : 'none'
                }}
              >
                <School size={16} />
                <span>Faculty</span>
              </button>
            </div>

            {/* Error / Success alert */}
            {error && (
              <div style={{ padding: '12px 14px', borderRadius: '10px', background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <AlertCircle size={17} />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div style={{ padding: '12px 14px', borderRadius: '10px', background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#047857', fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <CheckCircle2 size={17} />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleRegisterSubmit}>
              
              <div className="butter-input-group">
                <label className="butter-input-label">Full Name</label>
                <div className="butter-input-wrap">
                  <User size={16} className="butter-input-icon" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="butter-input"
                    required
                  />
                </div>
              </div>

              <div className="butter-input-group">
                <label className="butter-input-label">College Email Address</label>
                <div className="butter-input-wrap">
                  <Mail size={16} className="butter-input-icon" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@college.edu"
                    className="butter-input"
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                {role === 'student' ? (
                  <div className="butter-input-group">
                    <label className="butter-input-label">Student ID</label>
                    <div className="butter-input-wrap">
                      <IdCard size={16} className="butter-input-icon" />
                      <input
                        type="text"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        placeholder="ST1001"
                        className="butter-input"
                        required
                      />
                    </div>
                  </div>
                ) : (
                  <div className="butter-input-group">
                    <label className="butter-input-label">Faculty ID</label>
                    <div className="butter-input-wrap">
                      <IdCard size={16} className="butter-input-icon" />
                      <input
                        type="text"
                        value={facultyId}
                        onChange={(e) => setFacultyId(e.target.value)}
                        placeholder="FAC201"
                        className="butter-input"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="butter-input-group">
                  <label className="butter-input-label">Department</label>
                  <div className="butter-input-wrap">
                    <Building2 size={16} className="butter-input-icon" />
                    <input
                      type="text"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      placeholder="MCA / CSE"
                      className="butter-input"
                      required
                    />
                  </div>
                </div>
              </div>

              {role === 'student' && (
                <div className="butter-input-group">
                  <label className="butter-input-label">Academic Session</label>
                  <div className="butter-input-wrap">
                    <Calendar size={16} className="butter-input-icon" />
                    <input
                      type="text"
                      value={session}
                      onChange={(e) => setSession(e.target.value)}
                      placeholder="2024-2026"
                      className="butter-input"
                    />
                  </div>
                </div>
              )}

              <div className="butter-input-group">
                <label className="butter-input-label">Password</label>
                <div className="butter-input-wrap">
                  <Lock size={16} className="butter-input-icon" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    minLength={6}
                    className="butter-input"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="butter-btn butter-btn-primary"
                style={{ width: '100%', padding: '13px', marginTop: '12px', cursor: 'pointer' }}
              >
                {loading ? <Loader2 size={18} className="fa-spin" /> : <span>Register &amp; Send OTP</span>}
                {!loading && <ArrowRight size={16} />}
              </button>

            </form>

            <div style={{ textAlign: 'center', marginTop: '22px', color: '#64748b', fontSize: '0.88rem' }}>
              Already registered?{' '}
              <Link to="/login" style={{ color: '#4f46e5', fontWeight: '600', textDecoration: 'none', cursor: 'pointer' }}>
                Sign in here
              </Link>
            </div>
          </div>
        ) : (
          /* Step 2: OTP Verification */
          <div style={{ textAlign: 'center' }}>
            
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: '#eef2ff',
              border: '1px solid #c7d2fe',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              color: '#4f46e5'
            }}>
              <ShieldCheck size={28} />
            </div>

            <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#0f172a', marginBottom: '6px' }}>
              Verify Email Address
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '24px' }}>
              We sent a 6-digit confirmation code to <strong style={{ color: '#0f172a' }}>{email}</strong>
            </p>

            {error && (
              <div style={{ padding: '12px 14px', borderRadius: '10px', background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <AlertCircle size={17} />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div style={{ padding: '12px 14px', borderRadius: '10px', background: '#ecfdf5', border: '1px solid #a7f3d0', color: '#047857', fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <CheckCircle2 size={17} />
                <span>{success}</span>
              </div>
            )}

            {/* 6 Digit OTP Input Grid */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '26px' }}>
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={inputRefs[idx]}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  style={{
                    width: '46px',
                    height: '54px',
                    textAlign: 'center',
                    fontSize: '1.45rem',
                    fontWeight: '700',
                    borderRadius: '12px',
                    border: '1.5px solid #cbd5e1',
                    background: '#ffffff',
                    color: '#0f172a',
                    outline: 'none',
                    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                    cursor: 'text'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#4f46e5';
                    e.target.style.boxShadow = '0 0 0 3px rgba(79, 70, 229, 0.15)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#cbd5e1';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              ))}
            </div>

            <button
              onClick={handleVerifyOtp}
              disabled={loading}
              className="butter-btn butter-btn-primary"
              style={{ width: '100%', padding: '13px', marginBottom: '14px', cursor: 'pointer' }}
            >
              {loading ? <Loader2 size={18} className="fa-spin" /> : <span>Verify OTP &amp; Complete Registration</span>}
            </button>

            <button
              onClick={handleResend}
              style={{
                background: 'none',
                border: 'none',
                color: '#4f46e5',
                fontWeight: '600',
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <RotateCcw size={15} />
              <span>Resend Verification Code</span>
            </button>

          </div>
        )}

      </div>

    </div>
  );
}
