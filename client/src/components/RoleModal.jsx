import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { X, GraduationCap, School, ArrowRight, Sparkles } from 'lucide-react';

export default function RoleModal({ isOpen, onClose }) {
  const { role, selectRole } = useAuth();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSelectAndProceed = (targetRoute, chosenRole) => {
    selectRole(chosenRole || role);
    onClose();
    navigate(targetRoute);
  };

  return (
    <div className="butter-modal-overlay" onClick={onClose}>
      <div className="butter-modal-box" onClick={(e) => e.stopPropagation()}>
        
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-subtle)',
            cursor: 'pointer',
            padding: '6px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--text-main)';
            e.currentTarget.style.background = 'var(--bg-surface-secondary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--text-subtle)';
            e.currentTarget.style.background = 'transparent';
          }}
        >
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '54px',
            height: '54px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.12), rgba(124, 58, 237, 0.12))',
            border: '1px solid rgba(79, 70, 229, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 14px',
            color: '#4f46e5'
          }}>
            <Sparkles size={26} />
          </div>

          <h3 style={{ fontSize: '1.45rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '6px' }}>
            Choose Your Portal
          </h3>
          <p style={{ color: 'var(--text-subtle)', fontSize: '0.9rem', lineHeight: 1.4 }}>
            Select your role to access personalized potentiality metrics and assessments.
          </p>
        </div>

        {/* Role Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '12px', marginBottom: '24px' }}>
          
          {/* Student Option */}
          <div
            onClick={() => selectRole('student')}
            style={{
              padding: '18px 14px',
              borderRadius: '14px',
              border: `2px solid ${role === 'student' ? '#4f46e5' : 'var(--border-subtle)'}`,
              background: role === 'student' ? 'var(--bg-accent-indigo)' : 'var(--bg-surface)',
              cursor: 'pointer',
              textAlign: 'center',
              transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: role === 'student' ? '0 4px 14px rgba(79, 70, 229, 0.15)' : 'none'
            }}
            onMouseEnter={(e) => {
              if (role !== 'student') e.currentTarget.style.borderColor = 'var(--border-mid)';
            }}
            onMouseLeave={(e) => {
              if (role !== 'student') e.currentTarget.style.borderColor = 'var(--border-subtle)';
            }}
          >
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: role === 'student' ? '#4f46e5' : 'var(--border-subtle)',
              color: role === 'student' ? '#ffffff' : 'var(--text-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 10px',
              transition: 'all 0.2s ease'
            }}>
              <GraduationCap size={22} />
            </div>
            <strong style={{ display: 'block', color: 'var(--text-main)', fontSize: '0.98rem', marginBottom: '4px' }}>
              Student
            </strong>
            <small style={{ color: 'var(--text-subtle)', fontSize: '0.78rem' }}>
              View potential &amp; IoT analytics
            </small>
          </div>

          {/* Faculty Option */}
          <div
            onClick={() => selectRole('faculty')}
            style={{
              padding: '18px 14px',
              borderRadius: '14px',
              border: `2px solid ${role === 'faculty' ? '#4f46e5' : 'var(--border-subtle)'}`,
              background: role === 'faculty' ? 'var(--bg-accent-indigo)' : 'var(--bg-surface)',
              cursor: 'pointer',
              textAlign: 'center',
              transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: role === 'faculty' ? '0 4px 14px rgba(79, 70, 229, 0.15)' : 'none'
            }}
            onMouseEnter={(e) => {
              if (role !== 'faculty') e.currentTarget.style.borderColor = 'var(--border-mid)';
            }}
            onMouseLeave={(e) => {
              if (role !== 'faculty') e.currentTarget.style.borderColor = 'var(--border-subtle)';
            }}
          >
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: role === 'faculty' ? '#4f46e5' : 'var(--border-subtle)',
              color: role === 'faculty' ? '#ffffff' : 'var(--text-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 10px',
              transition: 'all 0.2s ease'
            }}>
              <School size={22} />
            </div>
            <strong style={{ display: 'block', color: 'var(--text-main)', fontSize: '0.98rem', marginBottom: '4px' }}>
              Faculty
            </strong>
            <small style={{ color: 'var(--text-subtle)', fontSize: '0.78rem' }}>
              Evaluate students &amp; reports
            </small>
          </div>

        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            onClick={() => handleSelectAndProceed('/login', role)}
            className="butter-btn butter-btn-primary"
            style={{ width: '100%', padding: '12px', cursor: 'pointer' }}
          >
            <span>Sign In as {role === 'faculty' ? 'Faculty' : 'Student'}</span>
            <ArrowRight size={16} />
          </button>

          <button
            onClick={() => handleSelectAndProceed('/register', role)}
            className="butter-btn butter-btn-secondary"
            style={{ width: '100%', padding: '12px', cursor: 'pointer' }}
          >
            <span>Create New Account</span>
          </button>
        </div>

      </div>
    </div>
  );
}
