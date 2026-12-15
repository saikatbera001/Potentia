import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { ArrowRight, LogOut, LayoutDashboard, Sun, Moon, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { api } from '../services/api';
import PotentiaLogo from './PotentiaLogo';

export default function Navbar({ onOpenRoleModal }) {
  const { isLoggedIn, isFaculty, logoutUser } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [serverOnline, setServerOnline] = useState(null); // null = checking, true = online, false = demo mode
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    api.checkHealth().then(res => {
      setServerOnline(res.status === 'running');
    });
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        background: isDark ? 'rgba(8, 13, 26, 0.78)' : 'rgba(255, 255, 255, 0.78)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-subtle)',
        boxShadow: isDark ? '0 2px 10px rgba(0, 0, 0, 0.4)' : '0 1px 3px rgba(15, 23, 42, 0.04)',
        transition: 'all 0.25s ease'
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', cursor: 'pointer' }}>
          <PotentiaLogo size={40} animated={false} />
        </Link>

        {/* Center Navigation (Desktop) */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }} className="hidden-mobile">
          <Link
            to="/"
            style={{
              color: 'var(--text-main)',
              textDecoration: 'none',
              fontSize: '0.92rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#4f46e5'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-main)'}
          >
            Overview
          </Link>
          <a
            href="#features"
            style={{
              color: 'var(--text-muted)',
              textDecoration: 'none',
              fontSize: '0.92rem',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#4f46e5'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            Features
          </a>
          <a
            href="#algorithm"
            style={{
              color: 'var(--text-muted)',
              textDecoration: 'none',
              fontSize: '0.92rem',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#4f46e5'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            Evaluation Formula
          </a>
          <a
            href="#iot"
            style={{
              color: 'var(--text-muted)',
              textDecoration: 'none',
              fontSize: '0.92rem',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#4f46e5'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            IoT &amp; AI Emotion
          </a>
        </nav>

        {/* Right CTA / Auth Status + Theme Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          
          {/* Theme Toggle Button (Moon / Sun) */}
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun size={19} color="#eab308" className="transition-transform duration-300" />
            ) : (
              <Moon size={19} color="#4f46e5" className="transition-transform duration-300" />
            )}
          </button>

          {/* Health Pill (Hidden on very small screens, visible on md+) */}
          <div className="hidden-mobile" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 12px',
            borderRadius: '999px',
            background: serverOnline === true
              ? (isDark ? 'rgba(16, 185, 129, 0.15)' : '#ecfdf5')
              : serverOnline === false
                ? (isDark ? 'rgba(79, 70, 229, 0.15)' : '#eef2ff')
                : (isDark ? 'rgba(245, 158, 11, 0.15)' : '#fffbeb'),
            border: `1px solid ${serverOnline === true ? (isDark ? 'rgba(16, 185, 129, 0.3)' : '#a7f3d0') : serverOnline === false ? (isDark ? 'rgba(79, 70, 229, 0.3)' : '#c7d2fe') : (isDark ? 'rgba(245, 158, 11, 0.3)' : '#fde68a')}`,
            fontSize: '0.78rem',
            fontWeight: '600',
            color: serverOnline === true ? '#10b981' : serverOnline === false ? '#4f46e5' : '#d97706',
            cursor: 'default'
          }}>
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: serverOnline === true ? '#10b981' : serverOnline === false ? '#4f46e5' : '#d97706',
              boxShadow: serverOnline === true ? '0 0 8px #10b981' : 'none'
            }}></span>
            <span>{serverOnline === true ? 'AI Vision Online' : serverOnline === false ? 'Demo Mode' : 'Connecting...'}</span>
          </div>

          {/* Desktop Auth Controls */}
          <div className="hidden-mobile">
            {isLoggedIn ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={() => navigate(isFaculty ? '/faculty/dashboard' : '/student/dashboard')}
                  className="butter-btn butter-btn-secondary"
                  style={{ padding: '8px 14px', fontSize: '0.86rem', cursor: 'pointer' }}
                >
                  <LayoutDashboard size={15} />
                  <span>Dashboard</span>
                </button>
                <button
                  onClick={logoutUser}
                  className="butter-btn butter-btn-outline"
                  style={{ padding: '8px 12px', fontSize: '0.86rem', cursor: 'pointer' }}
                  title="Sign out"
                >
                  <LogOut size={15} />
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Link
                  to="/login"
                  className="butter-btn butter-btn-secondary"
                  style={{ padding: '8px 14px', fontSize: '0.86rem', cursor: 'pointer' }}
                >
                  Sign In
                </Link>
                <button
                  onClick={onOpenRoleModal}
                  className="butter-btn butter-btn-primary"
                  style={{ padding: '8px 16px', fontSize: '0.86rem', cursor: 'pointer' }}
                >
                  <span>Get Started</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="hidden-desktop butter-btn butter-btn-secondary"
            style={{ padding: '8px 10px', cursor: 'pointer' }}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="hidden-desktop scroll-fade-in"
          style={{
            background: isDark ? '#0f172a' : '#ffffff',
            borderTop: '1px solid var(--border-subtle)',
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.15)'
          }}
        >
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              textDecoration: 'none',
              color: 'var(--text-main)',
              fontWeight: '600',
              fontSize: '0.94rem'
            }}
          >
            Overview
          </Link>
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              textDecoration: 'none',
              color: 'var(--text-muted)',
              fontWeight: '600',
              fontSize: '0.94rem'
            }}
          >
            Features
          </a>
          <a
            href="#algorithm"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              textDecoration: 'none',
              color: 'var(--text-muted)',
              fontWeight: '600',
              fontSize: '0.94rem'
            }}
          >
            Evaluation Formula
          </a>
          <a
            href="#iot"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              textDecoration: 'none',
              color: 'var(--text-muted)',
              fontWeight: '600',
              fontSize: '0.94rem'
            }}
          >
            IoT &amp; AI Emotion
          </a>

          <div style={{ height: '1px', background: 'var(--border-subtle)', margin: '4px 0' }}></div>

          {isLoggedIn ? (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate(isFaculty ? '/faculty/dashboard' : '/student/dashboard');
                }}
                className="butter-btn butter-btn-primary"
                style={{ flex: 1, padding: '10px' }}
              >
                <LayoutDashboard size={16} />
                <span>Dashboard</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  logoutUser();
                }}
                className="butter-btn butter-btn-outline"
                style={{ padding: '10px 14px' }}
                title="Sign out"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="butter-btn butter-btn-secondary"
                style={{ width: '100%', padding: '11px', textAlign: 'center' }}
              >
                Sign In
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRoleModal();
                }}
                className="butter-btn butter-btn-primary"
                style={{ width: '100%', padding: '11px' }}
              >
                <span>Get Started</span>
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
