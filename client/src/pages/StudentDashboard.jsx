import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import FaceAnalysisWidget from '../components/FaceAnalysisWidget';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  Menu,
  Sparkles,
  GraduationCap,
  Cpu,
  UserCheck,
  Award,
  CheckCircle2,
  Sun,
  Moon,
  User,
  Phone,
  Mail,
  Calendar,
  Droplets,
  MapPin,
  Shield,
  BookOpen,
  MessageSquare,
  Activity,
  Eye,
  Radio,
  Smile,
  BarChart3,
  TrendingUp,
  Trophy,
  Clock,
  Users
} from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== 'undefined') {
      const h = window.location.hash;
      const raw = decodeURIComponent(h || '').toLowerCase();
      if (raw.includes('class')) return 'myclass';
      if (h === '#profile') return 'profile';
      if (h === '#iot') return 'iot';
      if (h === '#performance') return 'performance';
      if (h === '#achievements') return 'achievements';
    }
    return 'dashboard';
  });

  useEffect(() => {
    const syncHash = () => {
      const h = window.location.hash;
      const raw = decodeURIComponent(h || '').toLowerCase();
      if (raw.includes('class')) {
        setActiveTab('myclass');
      } else if (h === '#profile') {
        setActiveTab('profile');
      } else if (h === '#iot') {
        setActiveTab('iot');
      } else if (h === '#performance') {
        setActiveTab('performance');
      } else if (h === '#achievements') {
        setActiveTab('achievements');
      } else if (['#dashboard', '', '#'].includes(h)) {
        setActiveTab('dashboard');
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const studentName = user?.name || 'Saikat Bera';
  const studentId = user?.studentId || '34554565';
  const dept = user?.department || 'MCA';
  const session = user?.session || '2024-2026';
  const studentEmail = user?.email || 'saikatbera208@gmail.com';

  // Extended profile data (demo — would come from backend in production)
  const profile = {
    fullName: studentName.toUpperCase(),
    rollNumber: '18771025033',
    studentIdNum: '2518726037',
    stream: dept,
    gender: 'Male',
    dateOfBirth: '27 Nov 2001',
    bloodGroup: 'O+',
    mobile: '6297876530',
    email: studentEmail,
    address: 'Kolkata, West Bengal',
    profilePhoto: user?.profilePhoto || null
  };

  const guardian = {
    father: { name: 'SANKAR BERA', mobile: '7602512769', email: 'saikatbera208@gmail.com' },
    mother: { name: 'SHILA BERA', mobile: '--', email: '--' }
  };

  const semesterResults = [
    { sem: '1st Semester', sgpa: '8.5', credits: 24, status: 'Passed', subjects: [
      { name: 'Mathematics-I', code: 'MCA-101', marks: 82, grade: 'A' },
      { name: 'Computer Fundamentals', code: 'MCA-102', marks: 88, grade: 'A' },
      { name: 'Programming with C', code: 'MCA-103', marks: 90, grade: 'A+' },
      { name: 'Digital Electronics', code: 'MCA-104', marks: 78, grade: 'B+' },
    ]},
    { sem: '2nd Semester', sgpa: '8.8', credits: 26, status: 'Passed', subjects: [
      { name: 'Data Structures', code: 'MCA-201', marks: 92, grade: 'A+' },
      { name: 'OOP with Java', code: 'MCA-202', marks: 85, grade: 'A' },
      { name: 'Operating Systems', code: 'MCA-203', marks: 88, grade: 'A' },
      { name: 'DBMS', code: 'MCA-204', marks: 91, grade: 'A+' },
    ]},
    { sem: '3rd Semester', sgpa: '9.1', credits: 26, status: 'Passed', subjects: [
      { name: 'Advanced Algorithms & DSA', code: 'MCA-301', marks: 92, grade: 'A+' },
      { name: 'Machine Learning & Neural Nets', code: 'MCA-302', marks: 87, grade: 'A' },
      { name: 'Cloud Computing Architecture', code: 'MCA-303', marks: 85, grade: 'A' },
      { name: 'Full-Stack Web Development', code: 'MCA-304', marks: 95, grade: 'O' },
    ]}
  ];

  // Metrics
  const academicScore = 88;
  const iotScore = 76;
  const facultyScore = 91;
  const potentialityScore = (academicScore * 0.4 + iotScore * 0.3 + facultyScore * 0.3).toFixed(1);

  return (
    <div className="app-shell" style={{ backgroundColor: 'var(--bg-app)' }}>
      
      {/* Background Orbs */}
      <div className="ambient-glow-wrapper">
        <div className="ambient-orb-1"></div>
        <div className="ambient-orb-2"></div>
      </div>

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeTab={activeTab}
        onSelectTab={(tabKey) => {
          setActiveTab(tabKey);
          if (typeof window !== 'undefined') {
            window.location.hash = tabKey === 'dashboard' ? '' : `#${tabKey}`;
          }
        }}
      />

      <div className="app-main" style={{ backgroundColor: 'var(--bg-surface)' }}>
        
        {/* Topbar */}
        <header style={{
          padding: '14px 24px',
          borderBottom: '1px solid var(--border-subtle)',
          background: isDark ? 'rgba(8, 13, 26, 0.92)' : 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 40
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="butter-btn butter-btn-secondary hidden-desktop"
              style={{ padding: '8px 10px', cursor: 'pointer' }}
              aria-label="Toggle navigation menu"
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                Student Dashboard
              </h1>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                Academic &amp; Behavioral Potential Analytics
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={18} color="#eab308" /> : <Moon size={18} color="#4f46e5" />}
            </button>

            <span className="butter-badge butter-badge-indigo">
              {studentId} • {dept}
            </span>
          </div>
        </header>

        {/* Tab Bar */}
        <div style={{
          padding: '0 24px',
          borderBottom: '1px solid var(--border-subtle)',
          background: isDark ? 'rgba(8, 13, 26, 0.6)' : 'rgba(255, 255, 255, 0.8)',
          display: 'flex',
          gap: '0',
          overflowX: 'auto'
        }}>
          {[
            { key: 'dashboard', label: 'Dashboard', icon: GraduationCap },
            { key: 'myclass', label: 'My Class', icon: BookOpen },
            { key: 'iot', label: 'IoT & Emotion Analytics', icon: Cpu },
            { key: 'profile', label: 'Profile & Results', icon: UserCheck },
            { key: 'performance', label: 'My Performance', icon: BarChart3 },
            { key: 'achievements', label: 'Achievements', icon: Award }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveTab(tab.key);
                  if (typeof window !== 'undefined') {
                    window.location.hash = tab.key === 'dashboard' ? '' : `#${tab.key}`;
                  }
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '14px 20px',
                  fontSize: '0.88rem',
                  fontWeight: '600',
                  color: isActive ? '#4f46e5' : 'var(--text-muted)',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: isActive ? '2px solid #4f46e5' : '2px solid transparent',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease'
                }}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Main Content */}
        <main style={{ padding: '28px 24px', flex: 1, maxWidth: '1280px', width: '100%', margin: '0 auto' }}>

          {/* ===================== DASHBOARD TAB ===================== */}
          {activeTab === 'dashboard' && (
            <>
              {/* Welcome Banner */}
              <div className="butter-card scroll-fade-up" style={{
                padding: '28px 30px',
                marginBottom: '28px',
                background: 'linear-gradient(135deg, var(--bg-accent-indigo) 0%, var(--bg-surface) 100%)',
                border: '1px solid var(--border-accent-indigo)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '20px'
              }}>
                <div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#4f46e5', fontSize: '0.82rem', fontWeight: '700', marginBottom: '8px' }}>
                    <Sparkles size={15} />
                    <span>Session {session}</span>
                  </div>
                  <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 1.8rem)', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 6px' }}>
                    Welcome back, {studentName} 👋
                  </h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', margin: 0, maxWidth: '580px' }}>
                    Your current Potentiality Index indicates <strong>High Academic &amp; Problem-Solving Potential</strong>. DeepFace emotion engagement is synced.
                  </p>
                </div>

                <div style={{
                  padding: '16px 24px',
                  borderRadius: '16px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-sm)',
                  textAlign: 'center'
                }}>
                  <span style={{ fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text-subtle)', fontWeight: '700' }}>
                    Overall Potentiality
                  </span>
                  <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#4f46e5', lineHeight: 1, margin: '6px 0' }}>
                    {potentialityScore}%
                  </div>
                  <span className="butter-badge butter-badge-emerald" style={{ fontSize: '0.72rem', padding: '3px 10px' }}>
                    Top 10% Percentile
                  </span>
                </div>
              </div>

              {/* Tri-Metric KPI Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '22px', marginBottom: '32px' }}>
                <div className="butter-card" style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#eef2ff', border: '1px solid #c7d2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5' }}>
                      <GraduationCap size={22} />
                    </div>
                    <span className="butter-badge butter-badge-indigo">Weight 40%</span>
                  </div>
                  <span style={{ fontSize: '0.82rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Academic Performance</span>
                  <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-main)', margin: '4px 0 12px' }}>{academicScore}%</div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: `${academicScore}%` }}></div></div>
                  <small style={{ color: '#64748b', fontSize: '0.78rem', display: 'block', marginTop: '10px' }}>Based on continuous internal assessments &amp; semester GPA</small>
                </div>

                <div className="butter-card" style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#ecfeff', border: '1px solid #a5f3fc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0891b2' }}>
                      <Cpu size={22} />
                    </div>
                    <span className="butter-badge butter-badge-cyan">Weight 30%</span>
                  </div>
                  <span style={{ fontSize: '0.82rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>IoT Activity &amp; Attendance</span>
                  <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0891b2', margin: '4px 0 12px' }}>{iotScore}%</div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: `${iotScore}%`, background: 'linear-gradient(90deg, #0891b2, #2563eb)' }}></div></div>
                  <small style={{ color: '#64748b', fontSize: '0.78rem', display: 'block', marginTop: '10px' }}>Lab sensors, RFID entrance, and classroom attention tracking</small>
                </div>

                <div className="butter-card" style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#fdf4ff', border: '1px solid #f5d0fe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a21caf' }}>
                      <UserCheck size={22} />
                    </div>
                    <span className="butter-badge butter-badge-amber">Weight 30%</span>
                  </div>
                  <span style={{ fontSize: '0.82rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Faculty Direct Evaluation</span>
                  <div style={{ fontSize: '2rem', fontWeight: '800', color: '#7c3aed', margin: '4px 0 12px' }}>{facultyScore}%</div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: `${facultyScore}%`, background: 'linear-gradient(90deg, #7c3aed, #ec4899)' }}></div></div>
                  <small style={{ color: '#64748b', fontSize: '0.78rem', display: 'block', marginTop: '10px' }}>Problem solving, soft skills &amp; project viva assessment</small>
                </div>
              </div>

              {/* Academic Records & Feedback */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                <div className="butter-card" style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Recent Subject Assessments</h3>
                    <span
                      style={{ fontSize: '0.8rem', color: '#4f46e5', fontWeight: '600', cursor: 'pointer' }}
                      onClick={() => setActiveTab('profile')}
                    >View All Grades</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { course: 'Advanced Algorithms & DSA', code: 'MCA-301', score: '92/100', grade: 'A+', date: 'Oct 24, 2026' },
                      { course: 'Machine Learning & Neural Nets', code: 'MCA-302', score: '87/100', grade: 'A', date: 'Oct 19, 2026' },
                      { course: 'Cloud Computing Architecture', code: 'MCA-303', score: '85/100', grade: 'A', date: 'Oct 12, 2026' },
                      { course: 'Full-Stack Web Development', code: 'MCA-304', score: '95/100', grade: 'O', date: 'Oct 05, 2026' }
                    ].map((item, i) => (
                      <div key={i} style={{ padding: '12px 16px', borderRadius: '12px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'all 0.2s ease', cursor: 'pointer' }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--border-mid)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                      >
                        <div>
                          <strong style={{ color: 'var(--text-main)', fontSize: '0.9rem', display: 'block' }}>{item.course}</strong>
                          <small style={{ color: 'var(--text-subtle)', fontSize: '0.78rem' }}>{item.code} • {item.date}</small>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <span style={{ color: '#0891b2', fontWeight: '700', fontSize: '0.92rem', display: 'block' }}>{item.score}</span>
                          <span className="butter-badge butter-badge-emerald" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>{item.grade}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="butter-card" style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                    <Award size={20} color="#d97706" />
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Faculty Mentorship Note</h3>
                  </div>
                  <div style={{ padding: '18px', borderRadius: '14px', background: 'var(--bg-accent-amber)', border: '1px solid var(--border-accent-amber)', marginBottom: '16px' }}>
                    <p style={{ color: '#b45309', fontSize: '0.88rem', lineHeight: 1.6, fontStyle: 'italic', margin: '0 0 10px' }}>
                      &quot;{studentName} demonstrates remarkable problem-solving depth in systems programming and consistent IoT lab engagement. Highly recommended for research project leadership.&quot;
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.76rem', color: '#d97706' }}>
                      <span>— Prof. Aripra Biswas (CS Dept)</span>
                      <span>2 days ago</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', borderRadius: '10px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                    <CheckCircle2 size={18} color="#10b981" />
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Next Evaluation Cycle: <strong>Nov 15, 2026</strong></span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ===================== MY CLASS TAB ===================== */}
          {activeTab === 'myclass' && (
            <>
              {/* Header */}
              <div style={{ marginBottom: '28px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#4f46e5', fontSize: '0.82rem', fontWeight: '700', marginBottom: '8px' }}>
                  <BookOpen size={15} />
                  <span>Class Portal • Session {session}</span>
                </div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 4px' }}>
                  My Class &amp; Academic Routine
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                  Department of {dept} • Semester 3 • Section A • Class Mentor: Prof. Aripra Biswas
                </p>
              </div>

              {/* Class KPI Summary Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '28px' }}>
                <div className="butter-card" style={{ padding: '22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#eef2ff', border: '1px solid #c7d2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5' }}>
                      <GraduationCap size={20} />
                    </div>
                    <span className="butter-badge butter-badge-indigo">Department</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Degree &amp; Batch</span>
                  <div style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)', margin: '4px 0 8px' }}>{dept} {session}</div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block' }}>Semester 3 • Section A • Room 302</small>
                </div>

                <div className="butter-card" style={{ padding: '22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#ecfdf5', border: '1px solid #a7f3d0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                      <UserCheck size={20} />
                    </div>
                    <span className="butter-badge butter-badge-emerald">HOD / Mentor</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Class Mentor</span>
                  <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#10b981', margin: '4px 0 8px' }}>Prof. Aripra Biswas</div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block' }}>Office: CS Faculty Block Room 204</small>
                </div>

                <div className="butter-card" style={{ padding: '22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#ecfeff', border: '1px solid #a5f3fc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0891b2' }}>
                      <Users size={20} />
                    </div>
                    <span className="butter-badge butter-badge-cyan">Class Strength</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Enrolled Students</span>
                  <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#0891b2', margin: '4px 0 8px' }}>58 Students</div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block' }}>Average Attendance: 94.6%</small>
                </div>
              </div>

              {/* Today's Timetable & Schedule */}
              <div className="butter-card" style={{ padding: '28px', marginBottom: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Clock size={20} color="#4f46e5" />
                    <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
                      Weekly Class Timetable &amp; Lecture Schedule
                    </h3>
                  </div>
                  <span className="butter-badge butter-badge-indigo" style={{ fontSize: '0.74rem' }}>
                    Room 302 &amp; Lab 4
                  </span>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                        <th style={{ textAlign: 'left', padding: '10px 14px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.76rem', textTransform: 'uppercase' }}>Time Slot</th>
                        <th style={{ textAlign: 'left', padding: '10px 14px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.76rem', textTransform: 'uppercase' }}>Subject &amp; Code</th>
                        <th style={{ textAlign: 'left', padding: '10px 14px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.76rem', textTransform: 'uppercase' }}>Faculty</th>
                        <th style={{ textAlign: 'left', padding: '10px 14px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.76rem', textTransform: 'uppercase' }}>Venue</th>
                        <th style={{ textAlign: 'center', padding: '10px 14px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.76rem', textTransform: 'uppercase' }}>Days</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { time: '10:00 AM - 11:30 AM', subject: 'Advanced Algorithms & DSA (MCA-301)', faculty: 'Prof. Aripra Biswas', venue: 'Room 302', days: 'Mon, Wed, Fri', current: true },
                        { time: '11:45 AM - 01:15 PM', subject: 'Machine Learning & Neural Nets (MCA-302)', faculty: 'Dr. S. K. Roy', venue: 'Lab 4 (AI Lab)', days: 'Tue, Thu', current: false },
                        { time: '02:00 PM - 03:30 PM', subject: 'Cloud Computing Architecture (MCA-303)', faculty: 'Prof. M. Chatterjee', venue: 'Room 302', days: 'Mon, Wed', current: false },
                        { time: '03:45 PM - 05:15 PM', subject: 'Full-Stack Web Dev Lab (MCA-304)', faculty: 'Dr. P. Das', venue: 'Software Lab 2', days: 'Fri', current: false }
                      ].map((slot, idx) => (
                        <tr key={idx} style={{
                          borderBottom: '1px solid var(--border-subtle)',
                          background: slot.current ? 'var(--bg-accent-indigo)' : 'transparent'
                        }}>
                          <td style={{ padding: '12px 14px', fontWeight: '600', color: slot.current ? '#4f46e5' : 'var(--text-main)', whiteSpace: 'nowrap' }}>
                            {slot.time}
                          </td>
                          <td style={{ padding: '12px 14px', fontWeight: '600', color: 'var(--text-main)' }}>
                            {slot.subject}
                            {slot.current && <span className="butter-badge butter-badge-indigo" style={{ marginLeft: '8px', fontSize: '0.68rem', padding: '1px 6px' }}>Current</span>}
                          </td>
                          <td style={{ padding: '12px 14px', color: 'var(--text-muted)' }}>{slot.faculty}</td>
                          <td style={{ padding: '12px 14px', color: '#0891b2', fontWeight: '500' }}>{slot.venue}</td>
                          <td style={{ padding: '12px 14px', textAlign: 'center', color: 'var(--text-subtle)', fontSize: '0.8rem' }}>{slot.days}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Class Notice Board & Course Modules Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '28px' }}>
                {/* Notice Board */}
                <div className="butter-card" style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                    <Activity size={20} color="#d97706" />
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
                      Class Announcements &amp; Notices
                    </h3>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { title: 'Minor Project Mid-Term Submission', desc: 'Upload report documents & GitHub repository links before Nov 28.', date: 'Posted Today', tag: 'Urgent', color: '#e11d48' },
                      { title: 'IoT Hardware Lab Attendance Sync', desc: 'All RFID check-in discrepancies for Week 4 have been verified by mentor.', date: 'Yesterday', tag: 'Update', color: '#0891b2' },
                      { title: 'Special Seminar: Computer Vision in Production', desc: 'Guest lecture on DeepFace & edge AI deployment this Friday at 3 PM.', date: '3 days ago', tag: 'Event', color: '#7c3aed' }
                    ].map((n, i) => (
                      <div key={i} style={{
                        padding: '14px',
                        borderRadius: '12px',
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                          <span className="butter-badge butter-badge-amber" style={{ fontSize: '0.68rem', padding: '2px 8px', color: n.color, borderColor: `${n.color}35`, background: `${n.color}15` }}>
                            {n.tag}
                          </span>
                          <small style={{ color: 'var(--text-subtle)', fontSize: '0.74rem' }}>{n.date}</small>
                        </div>
                        <strong style={{ fontSize: '0.88rem', color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>
                          {n.title}
                        </strong>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', margin: 0, lineHeight: 1.4 }}>
                          {n.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Classmates / Peer Contacts */}
                <div className="butter-card" style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Users size={20} color="#4f46e5" />
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
                        Class Representatives &amp; Peers
                      </h3>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: '#4f46e5', fontWeight: '600' }}>Section A</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {[
                      { name: 'Saikat Bera (You)', roll: '18771025033', role: 'Student', status: 'Online' },
                      { name: 'Aripra Biswas', roll: '18771025001', role: 'Class Representative', status: 'In Class' },
                      { name: 'Rohan Sharma', roll: '18771025014', role: 'Tech Lead / Peer', status: 'Lab 4' },
                      { name: 'Pooja Sen', roll: '18771025022', role: 'Cultural Lead / Peer', status: 'Online' }
                    ].map((p, idx) => (
                      <div key={idx} style={{
                        padding: '10px 14px',
                        borderRadius: '10px',
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}>
                        <div>
                          <strong style={{ fontSize: '0.86rem', color: 'var(--text-main)', display: 'block' }}>{p.name}</strong>
                          <small style={{ color: 'var(--text-subtle)', fontSize: '0.74rem' }}>{p.roll} • {p.role}</small>
                        </div>
                        <span className="butter-badge butter-badge-emerald" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                          {p.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ===================== IOT & EMOTION ANALYTICS TAB ===================== */}
          {activeTab === 'iot' && (
            <>
              {/* Header */}
              <div style={{ marginBottom: '28px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0891b2', fontSize: '0.82rem', fontWeight: '700', marginBottom: '8px' }}>
                  <Cpu size={15} />
                  <span>Real-Time Biometric &amp; IoT Sensor Telemetry</span>
                </div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 4px' }}>
                  IoT &amp; Emotion Analytics
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                  Real-time facial expression engagement check, classroom RFID presence logs, and ambient sensor telemetry.
                </p>
              </div>

              {/* IoT Top KPI Summary Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '28px' }}>
                <div className="butter-card" style={{ padding: '22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#ecfeff', border: '1px solid #a5f3fc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0891b2' }}>
                      <Eye size={20} />
                    </div>
                    <span className="butter-badge butter-badge-cyan">Live Sync</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Attention Level</span>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0891b2', margin: '4px 0 8px' }}>84.2%</div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: '84.2%', background: '#0891b2' }}></div></div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block', marginTop: '8px' }}>High focused engagement detected</small>
                </div>

                <div className="butter-card" style={{ padding: '22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#eef2ff', border: '1px solid #c7d2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5' }}>
                      <Radio size={20} />
                    </div>
                    <span className="butter-badge butter-badge-indigo">Sensor Active</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>IoT Presence &amp; RFID</span>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#4f46e5', margin: '4px 0 8px' }}>96.0%</div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: '96%', background: '#4f46e5' }}></div></div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block', marginTop: '8px' }}>Lab 302 entrance verified at 09:12 AM</small>
                </div>

                <div className="butter-card" style={{ padding: '22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#ecfdf5', border: '1px solid #a7f3d0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                      <Smile size={20} />
                    </div>
                    <span className="butter-badge butter-badge-emerald">Optimal</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Dominant Emotion</span>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#10b981', margin: '4px 0 8px' }}>Neutral / Confident</div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: '91%', background: '#10b981' }}></div></div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block', marginTop: '8px' }}>Zero stress spikes during lecture</small>
                </div>
              </div>

              {/* Embedded AI Vision Feature */}
              <div style={{ marginBottom: '32px' }}>
                <FaceAnalysisWidget />
              </div>

              {/* IoT Live Sensor Feed Logs */}
              <div className="butter-card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Activity size={18} color="#0891b2" />
                    <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
                      IoT Hardware Stream Telemetry
                    </h3>
                  </div>
                  <span className="butter-badge butter-badge-cyan" style={{ fontSize: '0.72rem' }}>
                    Port 5001 &amp; MQTT Active
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { node: 'NodeMCU-ESP32 #04', location: 'MCA Lab 302 - Seat B12', metric: 'Seat Occupancy Sensor: ACTIVE', time: 'Just now', status: 'Online' },
                    { node: 'RFID Reader Door Gateway', location: 'Main Computing Block Entrance', metric: `Card ${studentId} Checked In`, time: '09:12 AM', status: 'Verified' },
                    { node: 'Ambient Sensor Array', location: 'Classroom C4', metric: 'Lux: 480lx • Temp: 22.4°C • CO2: 410ppm', time: '10 mins ago', status: 'Normal' },
                    { node: 'DeepFace Microservice', location: 'Python Core Vision (Port 5001)', metric: 'Expression Engagement: 88.4%', time: '14 mins ago', status: 'Synced' },
                  ].map((log, i) => (
                    <div key={i} style={{
                      padding: '12px 16px',
                      borderRadius: '12px',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '10px'
                    }}>
                      <div>
                        <strong style={{ color: 'var(--text-main)', fontSize: '0.88rem', display: 'block' }}>{log.node}</strong>
                        <small style={{ color: 'var(--text-subtle)', fontSize: '0.76rem' }}>{log.location} • {log.metric}</small>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span className="butter-badge butter-badge-emerald" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>{log.status}</span>
                        <small style={{ color: 'var(--text-subtle)', fontSize: '0.74rem', display: 'block', marginTop: '2px' }}>{log.time}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ===================== PROFILE & RESULTS TAB ===================== */}
          {activeTab === 'profile' && (
            <>
              {/* Page Header */}
              <div style={{ marginBottom: '28px' }}>
                <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 4px' }}>Profile and Results</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>Personal details, guardians, and every semester&apos;s marks</p>
              </div>

              {/* Personal Information Card */}
              <div className="butter-card" style={{
                padding: '28px',
                marginBottom: '24px',
                border: '1px solid #4f46e5',
                borderRadius: '16px'
              }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#10b981', margin: '0 0 20px', letterSpacing: '0.3px' }}>
                  Personal Information
                </h3>

                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                  {/* Profile Photo */}
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '14px',
                    background: profile.profilePhoto ? `url(${profile.profilePhoto}) center/cover` : 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: '800',
                    fontSize: '1.4rem',
                    border: '3px solid var(--border-subtle)',
                    flexShrink: 0
                  }}>
                    {!profile.profilePhoto && studentName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                  </div>

                  {/* Info Grid */}
                  <div style={{ flex: 1, minWidth: '280px' }}>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: '16px',
                      marginBottom: '16px'
                    }}>
                      <InfoField label="FULL NAME" value={profile.fullName} icon={<User size={14} />} />
                      <InfoField label="ROLL NUMBER" value={profile.rollNumber} icon={<BookOpen size={14} />} />
                      <InfoField label="STUDENT ID" value={profile.studentIdNum} icon={<Shield size={14} />} />
                      <InfoField label="STREAM" value={profile.stream} icon={<GraduationCap size={14} />} />
                    </div>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                      gap: '16px'
                    }}>
                      <InfoField label="GENDER" value={profile.gender} />
                      <InfoField label="DATE OF BIRTH" value={profile.dateOfBirth} icon={<Calendar size={14} />} />
                      <InfoField label="BLOOD GROUP" value={profile.bloodGroup} icon={<Droplets size={14} />} />
                      <InfoField 
                        label="MOBILE" 
                        value={profile.mobile} 
                        icon={<Phone size={14} />} 
                        actions={[
                          { icon: <MessageSquare size={13} />, href: `https://wa.me/${profile.mobile}`, color: '#0284c7', bg: 'rgba(2, 132, 199, 0.15)', title: 'WhatsApp' },
                          { icon: <Phone size={13} />, href: `tel:${profile.mobile}`, color: '#2563eb', bg: 'rgba(37, 99, 235, 0.15)', title: 'Call' }
                        ]}
                      />
                      <InfoField 
                        label="EMAIL" 
                        value={profile.email} 
                        icon={<Mail size={14} />} 
                        actions={[
                          { icon: <Mail size={13} />, href: `mailto:${profile.email}`, color: '#2563eb', bg: 'rgba(37, 99, 235, 0.15)', title: 'Email' }
                        ]}
                      />
                      <InfoField label="ADDRESS" value={profile.address} icon={<MapPin size={14} />} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Guardian Information Card */}
              <div className="butter-card" style={{
                padding: '28px',
                marginBottom: '24px',
                border: '1px solid #10b981',
                borderRadius: '16px'
              }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#10b981', margin: '0 0 20px', letterSpacing: '0.3px' }}>
                  Guardian Information
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                  {/* Father */}
                  <div style={{
                    padding: '20px',
                    borderRadius: '14px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '700', fontSize: '0.9rem' }}>👨</div>
                      <span style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--text-main)' }}>Father</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <GuardianRow label="NAME" value={guardian.father.name} />
                      <GuardianRow 
                        label="MOBILE" 
                        value={guardian.father.mobile} 
                        actions={[
                          { icon: <Phone size={13} />, href: `tel:${guardian.father.mobile}`, color: '#2563eb', title: 'Call' }
                        ]} 
                      />
                      <GuardianRow 
                        label="EMAIL" 
                        value={guardian.father.email} 
                        actions={[
                          { icon: <Mail size={13} />, href: `mailto:${guardian.father.email}`, color: '#2563eb', title: 'Email' }
                        ]} 
                      />
                    </div>
                  </div>

                  {/* Mother */}
                  <div style={{
                    padding: '20px',
                    borderRadius: '14px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '700', fontSize: '0.9rem' }}>👩</div>
                      <span style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--text-main)' }}>Mother</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <GuardianRow label="NAME" value={guardian.mother.name} />
                      <GuardianRow label="MOBILE" value={guardian.mother.mobile} />
                      <GuardianRow label="EMAIL" value={guardian.mother.email} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Semester Results */}
              <div className="butter-card" style={{
                padding: '28px',
                marginBottom: '24px',
                border: '1px solid #7c3aed',
                borderRadius: '16px'
              }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#7c3aed', margin: '0 0 20px', letterSpacing: '0.3px' }}>
                  Semester-wise Results
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {semesterResults.map((sem, si) => (
                    <div key={si} style={{
                      padding: '20px',
                      borderRadius: '14px',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)'
                    }}>
                      {/* Semester Header */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <BookOpen size={18} color="#7c3aed" />
                          <strong style={{ fontSize: '1rem', color: 'var(--text-main)' }}>{sem.sem}</strong>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <span className="butter-badge butter-badge-indigo" style={{ padding: '3px 10px', fontSize: '0.74rem' }}>
                            SGPA: {sem.sgpa}
                          </span>
                          <span className="butter-badge butter-badge-cyan" style={{ padding: '3px 10px', fontSize: '0.74rem' }}>
                            {sem.credits} Credits
                          </span>
                          <span className="butter-badge butter-badge-emerald" style={{ padding: '3px 10px', fontSize: '0.74rem' }}>
                            {sem.status}
                          </span>
                        </div>
                      </div>

                      {/* Subjects Table */}
                      <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                          <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                              <th style={{ textAlign: 'left', padding: '8px 12px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Subject</th>
                              <th style={{ textAlign: 'left', padding: '8px 12px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Code</th>
                              <th style={{ textAlign: 'center', padding: '8px 12px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Marks</th>
                              <th style={{ textAlign: 'center', padding: '8px 12px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Grade</th>
                            </tr>
                          </thead>
                          <tbody>
                            {sem.subjects.map((sub, idx) => (
                              <tr key={idx} style={{ borderBottom: idx < sem.subjects.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                                <td style={{ padding: '10px 12px', color: 'var(--text-main)', fontWeight: '500' }}>{sub.name}</td>
                                <td style={{ padding: '10px 12px', color: 'var(--text-muted)', fontFamily: 'monospace', fontSize: '0.82rem' }}>{sub.code}</td>
                                <td style={{ padding: '10px 12px', textAlign: 'center', color: '#0891b2', fontWeight: '700' }}>{sub.marks}/100</td>
                                <td style={{ padding: '10px 12px', textAlign: 'center' }}>
                                  <span className="butter-badge butter-badge-emerald" style={{ padding: '2px 10px', fontSize: '0.72rem' }}>{sub.grade}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ===================== PERFORMANCE TAB ===================== */}
          {activeTab === 'performance' && (
            <>
              <div style={{ marginBottom: '28px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#4f46e5', fontSize: '0.82rem', fontWeight: '700', marginBottom: '8px' }}>
                  <TrendingUp size={15} />
                  <span>Academic Trajectory &amp; Potentiality Index</span>
                </div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 4px' }}>
                  My Performance
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                  Detailed continuous internal assessments, SGPA progression, and tri-metric potentiality breakdown.
                </p>
              </div>

              {/* Performance KPI Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '28px' }}>
                <div className="butter-card" style={{ padding: '22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#eef2ff', border: '1px solid #c7d2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5' }}>
                      <GraduationCap size={20} />
                    </div>
                    <span className="butter-badge butter-badge-indigo">Cumulative</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Overall CGPA</span>
                  <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-main)', margin: '4px 0 8px' }}>8.8 / 10.0</div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: '88%' }}></div></div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block', marginTop: '8px' }}>First Class with Distinction track</small>
                </div>

                <div className="butter-card" style={{ padding: '22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#ecfeff', border: '1px solid #a5f3fc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0891b2' }}>
                      <BarChart3 size={20} />
                    </div>
                    <span className="butter-badge butter-badge-cyan">Semester 3</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Latest SGPA</span>
                  <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0891b2', margin: '4px 0 8px' }}>9.1 SGPA</div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: '91%', background: '#0891b2' }}></div></div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block', marginTop: '8px' }}>+0.3 growth compared to Semester 2</small>
                </div>

                <div className="butter-card" style={{ padding: '22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#ecfdf5', border: '1px solid #a7f3d0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                      <Sparkles size={20} />
                    </div>
                    <span className="butter-badge butter-badge-emerald">Top 10%</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Calculated Potentiality</span>
                  <div style={{ fontSize: '2rem', fontWeight: '800', color: '#10b981', margin: '4px 0 8px' }}>{potentialityScore}%</div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: `${potentialityScore}%`, background: '#10b981' }}></div></div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block', marginTop: '8px' }}>Composite Academic + IoT + Faculty index</small>
                </div>
              </div>

              {/* Assessment Breakdown */}
              <div className="butter-card" style={{ padding: '28px', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 18px' }}>
                  Semester 3 Continuous Internal Assessment Breakdown
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {[
                    { subject: 'Advanced Algorithms & DSA (MCA-301)', test1: 24, test2: 23, assignment: 25, viva: 20, total: 92, grade: 'A+' },
                    { subject: 'Machine Learning & Neural Nets (MCA-302)', test1: 22, test2: 21, assignment: 24, viva: 20, total: 87, grade: 'A' },
                    { subject: 'Cloud Computing Architecture (MCA-303)', test1: 21, test2: 22, assignment: 23, viva: 19, total: 85, grade: 'A' },
                    { subject: 'Full-Stack Web Development (MCA-304)', test1: 25, test2: 25, assignment: 25, viva: 20, total: 95, grade: 'O' }
                  ].map((row, idx) => (
                    <div key={idx} style={{
                      padding: '16px',
                      borderRadius: '12px',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '12px'
                    }}>
                      <div>
                        <strong style={{ color: 'var(--text-main)', fontSize: '0.92rem', display: 'block' }}>{row.subject}</strong>
                        <small style={{ color: 'var(--text-subtle)', fontSize: '0.78rem' }}>
                          Test 1: {row.test1}/25 • Test 2: {row.test2}/25 • Assignment: {row.assignment}/25 • Viva: {row.viva}/25
                        </small>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <strong style={{ color: '#0891b2', fontSize: '1.1rem' }}>{row.total}/100</strong>
                        <span className="butter-badge butter-badge-emerald" style={{ padding: '3px 10px', fontSize: '0.74rem' }}>Grade {row.grade}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ===================== ACHIEVEMENTS TAB ===================== */}
          {activeTab === 'achievements' && (
            <>
              <div style={{ marginBottom: '28px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#d97706', fontSize: '0.82rem', fontWeight: '700', marginBottom: '8px' }}>
                  <Trophy size={15} />
                  <span>Verified Credentials &amp; Recognitions</span>
                </div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 4px' }}>
                  Achievements &amp; Honors
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                  Academic merits, competitive programming accolades, and IoT hardware verified credentials.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '22px' }}>
                {[
                  { title: 'Top 10% Potentiality Index Award', issuer: 'MCA Academic Council', date: 'October 2026', badge: 'High Honor', color: '#4f46e5', desc: 'Conferred for maintaining exceptional academic performance combined with continuous IoT lab attention.' },
                  { title: 'DeepFace AI Vision 100% Attentiveness', issuer: 'Computer Vision Lab', date: 'September 2026', badge: 'AI Verified', color: '#0891b2', desc: 'Achieved verified 96%+ attention and zero engagement lapses across all automated classroom vision sessions.' },
                  { title: 'IoT Systems & Hardware Bench Champion', issuer: 'IoT Sensor Network Block', date: 'August 2026', badge: 'Sensor Champ', color: '#10b981', desc: 'Recognized for perfect 30-day RFID card door check-in and automated bench occupancy telemetry.' },
                  { title: 'Full-Stack Software Architecture Merit', issuer: 'Potentia Engineering Review', date: 'July 2026', badge: 'Excellence', color: '#7c3aed', desc: 'Recognized for building full-stack responsive web UI and high-throughput microservice interfaces.' }
                ].map((item, idx) => (
                  <div key={idx} className="butter-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                        <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: `${item.color}15`, border: `1px solid ${item.color}35`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color }}>
                          <Award size={22} />
                        </div>
                        <span className="butter-badge butter-badge-indigo" style={{ background: `${item.color}15`, borderColor: `${item.color}35`, color: item.color }}>
                          {item.badge}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 6px' }}>
                        {item.title}
                      </h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', lineHeight: 1.5, margin: '0 0 16px' }}>
                        {item.desc}
                      </p>
                    </div>
                    <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                      <span>{item.issuer}</span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

        </main>

      </div>

    </div>
  );
}

function InfoField({ label, value, icon, actions }) {
  return (
    <div style={{
      padding: '12px 16px',
      borderRadius: '12px',
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
      transition: 'all 0.2s ease'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-subtle)', fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.6px', textTransform: 'uppercase' }}>
        {icon}
        <span>{label}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <span style={{ fontSize: '0.96rem', fontWeight: '700', color: 'var(--text-main)', letterSpacing: '-0.2px', wordBreak: 'break-all' }}>
          {value || '--'}
        </span>
        {actions && actions.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
            {actions.map((act, i) => (
              <a
                key={i}
                href={act.href}
                title={act.title}
                target={act.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: act.bg || 'rgba(37, 99, 235, 0.15)',
                  color: act.color || '#2563eb',
                  textDecoration: 'none',
                  transition: 'transform 0.15s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                {act.icon}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function GuardianRow({ label, value, actions }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 14px',
      borderRadius: '10px',
      background: 'rgba(0, 0, 0, 0.02)',
      border: '1px solid var(--border-subtle)',
      gap: '8px'
    }}>
      <span style={{ fontSize: '0.74rem', fontWeight: '700', color: 'var(--text-subtle)', letterSpacing: '0.5px' }}>
        {label}
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <strong style={{ fontSize: '0.88rem', color: 'var(--text-main)', wordBreak: 'break-all' }}>
          {value || '--'}
        </strong>
        {actions && actions.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {actions.map((act, i) => (
              <a
                key={i}
                href={act.href}
                title={act.title}
                target={act.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: 'rgba(37, 99, 235, 0.15)',
                  color: act.color || '#2563eb',
                  textDecoration: 'none',
                  transition: 'transform 0.15s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                {act.icon}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
