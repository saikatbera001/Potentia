import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import confetti from 'canvas-confetti';
import {
  Atom,
  Mail,
  Lock,
  ArrowRight,
  GraduationCap,
  School,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ArrowLeft
} from 'lucide-react';

export default function LoginPage() {
  const { role, selectRole, loginUser } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleDemoLogin = (demoRole) => {
    const isFac = demoRole === 'faculty';
    loginUser({
      token: 'demo-static-session',
      user: isFac
        ? { id: 'demo-fac', name: 'Prof. Aripra Biswas', email: 'faculty@potentia.edu', role: 'faculty', facultyId: 'FAC-201', department: 'MCA' }
        : { id: 'demo-stu', name: 'Aarav Sharma', email: 'aarav.sharma@potentia.edu', role: 'student', studentId: 'ST1001', department: 'MCA', session: '2024-2026' }
    });
    navigate(isFac ? '/faculty/dashboard' : '/student/dashboard');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const data = await api.login(email, password);
      loginUser(data);
      setSuccess('Login successful! Redirecting to dashboard...');

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });

      const userRole = (data.user?.role || role).toLowerCase();
      setTimeout(() => {
        if (userRole === 'faculty') {
          navigate('/faculty/dashboard');
        } else {
          navigate('/student/dashboard');
        }
      }, 700);
    } catch (err) {
      if (err.isOffline || err.isStaticHost) {
        setSuccess('Static demo host detected — launching demo session...');
        setTimeout(() => handleDemoLogin(role), 500);
      } else {
        setError(err.message || 'Invalid credentials. Please verify your email & password.');
      }
    } finally {
      setLoading(false);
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
        <div className="ambient-orb-2"></div>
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
        maxWidth: '440px',
        width: '100%',
        padding: '36px 30px',
        position: 'relative',
        zIndex: 1,
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        boxShadow: 'var(--shadow-card)'
      }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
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
            marginBottom: '12px'
          }}>
            <Atom size={16} />
            <span>POTENTIA Authentication</span>
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.5px', marginBottom: '6px' }}>
            Welcome Back
          </h2>
          <p style={{ color: 'var(--text-subtle)', fontSize: '0.92rem' }}>
            Sign in to access your potentiality records
          </p>
        </div>

        {/* Role Toggle Switch */}
        <div style={{
          display: 'flex',
          background: 'var(--bg-surface)',
          padding: '4px',
          borderRadius: '12px',
          border: '1px solid var(--border-subtle)',
          marginBottom: '22px'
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

        {/* Alerts */}
        {error && (
          <div style={{
            padding: '12px 14px',
            borderRadius: '10px',
            background: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#b91c1c',
            fontSize: '0.88rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '18px'
          }}>
            <AlertCircle size={17} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div style={{
            padding: '12px 14px',
            borderRadius: '10px',
            background: '#ecfdf5',
            border: '1px solid #a7f3d0',
            color: '#047857',
            fontSize: '0.88rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '18px'
          }}>
            <CheckCircle2 size={17} />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          
          <div className="butter-input-group">
            <label className="butter-input-label">Email Address</label>
            <div className="butter-input-wrap">
              <Mail size={17} className="butter-input-icon" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@college.edu"
                className="butter-input"
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="butter-input-group">
            <label className="butter-input-label">Password</label>
            <div className="butter-input-wrap">
              <Lock size={17} className="butter-input-icon" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="butter-input"
                required
                autoComplete="current-password"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="butter-btn butter-btn-primary"
            style={{ width: '100%', marginTop: '10px', padding: '13px', cursor: 'pointer' }}
          >
            {loading ? <Loader2 size={18} className="fa-spin" /> : <span>Sign In as {role === 'faculty' ? 'Faculty' : 'Student'}</span>}
            {!loading && <ArrowRight size={16} />}
          </button>

        </form>

        {/* Quick 1-Click Demo Access */}
        <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          <button
            type="button"
            onClick={() => handleDemoLogin('student')}
            className="butter-btn butter-btn-secondary"
            style={{ padding: '9px 10px', fontSize: '0.8rem', cursor: 'pointer' }}
          >
            Demo Student
          </button>
          <button
            type="button"
            onClick={() => handleDemoLogin('faculty')}
            className="butter-btn butter-btn-secondary"
            style={{ padding: '9px 10px', fontSize: '0.8rem', cursor: 'pointer' }}
          >
            Demo Faculty
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: '18px', color: '#64748b', fontSize: '0.9rem' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#4f46e5', fontWeight: '600', textDecoration: 'none', cursor: 'pointer' }}>
            Register here
          </Link>
        </div>

      </div>

    </div>
  );
}
