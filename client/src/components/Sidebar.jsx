import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Atom,
  LayoutDashboard,
  ClipboardCheck,
  Cpu,
  BarChart3,
  Users,
  Award,
  LogOut,
  UserCheck,
  BookOpen,
  AlertTriangle,
  Settings
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose, activeTab, onSelectTab }) {
  const { user, isFaculty, logoutUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const studentLinks = [
    { key: 'dashboard', to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'myclass', to: '/student/dashboard#myclass', label: 'My Class', icon: BookOpen },
    { key: 'iot', to: '/student/dashboard#iot', label: 'IoT & Emotion Analytics', icon: Cpu },
    { key: 'profile', to: '/student/dashboard#profile', label: 'Profile & Results', icon: UserCheck },
    { key: 'performance', to: '/student/dashboard#performance', label: 'My Performance', icon: BarChart3 },
    { key: 'achievements', to: '/student/dashboard#achievements', label: 'Achievements', icon: Award },
  ];

  const facultyLinks = [
    { key: 'overview', to: '/faculty/dashboard#overview', label: 'Overview & Analytics', icon: LayoutDashboard },
    { key: 'academics', to: '/faculty/dashboard#academics', label: 'Academics', icon: BookOpen },
    { key: 'evaluation', to: '/faculty/dashboard#evaluation', label: 'Student Evaluation', icon: ClipboardCheck },
    { key: 'students', to: '/faculty/dashboard#students', label: 'Students', icon: Users },
    { key: 'mentorship', to: '/faculty/dashboard#mentorship', label: 'Mentorship', icon: UserCheck },
    { key: 'iot', to: '/faculty/dashboard#iot', label: 'IoT & Mental Potentiality', icon: Cpu },
    { key: 'reports', to: '/faculty/dashboard#reports', label: 'Potentiality Reports', icon: BarChart3 },
    { key: 'alerts', to: '/faculty/dashboard#alerts', label: 'Alerts & Tasks', icon: AlertTriangle },
    { key: 'settings', to: '/faculty/dashboard#settings', label: 'Settings', icon: Settings },
  ];

  const links = isFaculty ? facultyLinks : studentLinks;

  const rawName = user?.name || '';
  const isPersonalName = /saikat|bera/i.test(rawName);
  const displayName = (!rawName || isPersonalName)
    ? (isFaculty ? 'Prof. Aripra Biswas' : 'Aarav Sharma')
    : rawName;
  const rawId = isFaculty ? (user?.facultyId || 'FAC-201') : (user?.studentId || 'STU-2024-042');
  const displayId = (rawId === '34554565' || isPersonalName) ? 'STU-2024-042' : rawId;
  const dept = user?.department || 'MCA';
  const initials = displayName.replace('Prof. ', '').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      <div 
        className={`sidebar-backdrop ${isOpen ? 'active' : ''}`} 
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`app-sidebar ${isOpen ? 'open' : ''}`}>
        
        {/* Brand Header */}
        <div style={{ padding: '24px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)'
          }}>
            <Atom size={20} color="#ffffff" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.3px', margin: 0, lineHeight: 1.1 }}>
              POTENTIA
            </h2>
            <span style={{ fontSize: '0.72rem', color: '#4f46e5', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {isFaculty ? 'Faculty Workspace' : 'Student Portal'}
            </span>
          </div>
        </div>

        {/* Nav Menu */}
        <div style={{ padding: '20px 14px', flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '0.72rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-light)', letterSpacing: '0.8px', padding: '0 10px', marginBottom: '4px' }}>
            Navigation
          </span>

          {links.map((item) => {
            const Icon = item.icon;
            const itemHash = item.to.includes('#') ? '#' + item.to.split('#')[1] : '';
            const rawHash = decodeURIComponent(location.hash || '').toLowerCase();
            const isHashMatch = itemHash && (
              location.hash === itemHash ||
              rawHash === itemHash.toLowerCase() ||
              (item.key === 'myclass' && rawHash.includes('class')) ||
              (item.key === 'overview' && (!location.hash || location.hash === '#overview' || location.hash === '#dashboard'))
            );
            const isActive = activeTab && item.key
              ? activeTab === item.key
              : (itemHash
                  ? location.pathname === item.to.split('#')[0] && isHashMatch
                  : location.pathname === item.to && (!location.hash || location.hash === '#dashboard' || location.hash === '#overview'));
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => {
                  if (onSelectTab && item.key) {
                    onSelectTab(item.key);
                  }
                  onClose();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '11px 14px',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  background: isActive ? 'var(--bg-accent-indigo)' : 'transparent',
                  border: `1px solid ${isActive ? 'var(--border-accent-indigo)' : 'transparent'}`,
                  color: isActive ? '#4f46e5' : 'var(--text-muted)'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'var(--bg-surface)';
                    e.currentTarget.style.color = 'var(--text-main)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'var(--text-muted)';
                  }
                }}
              >
                <Icon size={18} color={isActive ? '#4f46e5' : 'currentColor'} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {isActive && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4f46e5', boxShadow: '0 0 6px #4f46e5' }}></div>}
              </Link>
            );
          })}
        </div>

        {/* User Profile Card in Sidebar Footer */}
        <div style={{ padding: '16px', borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{
            padding: '12px',
            borderRadius: '14px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '10px'
          }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #4f46e5, #06b6d4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontWeight: '700',
              fontSize: '0.88rem'
            }}>
              {initials || 'US'}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <strong style={{ display: 'block', color: 'var(--text-main)', fontSize: '0.86rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {displayName}
              </strong>
              <small style={{ color: 'var(--text-subtle)', fontSize: '0.74rem' }}>
                {displayId} • {dept}
              </small>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="butter-btn butter-btn-outline"
            style={{ width: '100%', padding: '9px', fontSize: '0.84rem', cursor: 'pointer' }}
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>

      </aside>
    </>
  );
}
