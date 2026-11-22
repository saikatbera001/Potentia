import { useState } from 'react';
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
  Moon
} from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const studentName = user?.name || 'Aripra Biswas';
  const studentId = user?.studentId || 'ST-1001';
  const dept = user?.department || 'MCA';
  const session = user?.session || '2024-2026';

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

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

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

        {/* Dashboard Content */}
        <main style={{ padding: '28px 24px', flex: 1, maxWidth: '1280px', width: '100%', margin: '0 auto' }}>
          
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
            
            {/* Metric 1 */}
            <div className="butter-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#eef2ff', border: '1px solid #c7d2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5' }}>
                  <GraduationCap size={22} />
                </div>
                <span className="butter-badge butter-badge-indigo">Weight 40%</span>
              </div>
              <span style={{ fontSize: '0.82rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>
                Academic Performance
              </span>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0f172a', margin: '4px 0 12px' }}>
                {academicScore}%
              </div>
              <div className="butter-progress">
                <div className="butter-progress-bar" style={{ width: `${academicScore}%` }}></div>
              </div>
              <small style={{ color: '#64748b', fontSize: '0.78rem', display: 'block', marginTop: '10px' }}>
                Based on continuous internal assessments &amp; semester GPA
              </small>
            </div>

            {/* Metric 2 */}
            <div className="butter-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#ecfeff', border: '1px solid #a5f3fc', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0891b2' }}>
                  <Cpu size={22} />
                </div>
                <span className="butter-badge butter-badge-cyan">Weight 30%</span>
              </div>
              <span style={{ fontSize: '0.82rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>
                IoT Activity &amp; Attendance
              </span>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#0891b2', margin: '4px 0 12px' }}>
                {iotScore}%
              </div>
              <div className="butter-progress">
                <div className="butter-progress-bar" style={{ width: `${iotScore}%`, background: 'linear-gradient(90deg, #0891b2, #2563eb)' }}></div>
              </div>
              <small style={{ color: '#64748b', fontSize: '0.78rem', display: 'block', marginTop: '10px' }}>
                Lab sensors, RFID entrance, and classroom attention tracking
              </small>
            </div>

            {/* Metric 3 */}
            <div className="butter-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: '#fdf4ff', border: '1px solid #f5d0fe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a21caf' }}>
                  <UserCheck size={22} />
                </div>
                <span className="butter-badge butter-badge-amber">Weight 30%</span>
              </div>
              <span style={{ fontSize: '0.82rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>
                Faculty Direct Evaluation
              </span>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: '#7c3aed', margin: '4px 0 12px' }}>
                {facultyScore}%
              </div>
              <div className="butter-progress">
                <div className="butter-progress-bar" style={{ width: `${facultyScore}%`, background: 'linear-gradient(90deg, #7c3aed, #ec4899)' }}></div>
              </div>
              <small style={{ color: '#64748b', fontSize: '0.78rem', display: 'block', marginTop: '10px' }}>
                Problem solving, soft skills &amp; project viva assessment
              </small>
            </div>

          </div>

          {/* Embedded AI Vision Feature */}
          <div style={{ marginBottom: '32px' }}>
            <FaceAnalysisWidget />
          </div>

          {/* Academic Records & Feedback Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            
            {/* Recent Assessments Table */}
            <div className="butter-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
                  Recent Subject Assessments
                </h3>
                <span style={{ fontSize: '0.8rem', color: '#4f46e5', fontWeight: '600', cursor: 'pointer' }}>
                  View All Grades
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { course: 'Advanced Algorithms & DSA', code: 'MCA-301', score: '92/100', grade: 'A+', date: 'Oct 24, 2026' },
                  { course: 'Machine Learning & Neural Nets', code: 'MCA-302', score: '87/100', grade: 'A', date: 'Oct 19, 2026' },
                  { course: 'Cloud Computing Architecture', code: 'MCA-303', score: '85/100', grade: 'A', date: 'Oct 12, 2026' },
                  { course: 'Full-Stack Web Development', code: 'MCA-304', score: '95/100', grade: 'O', date: 'Oct 05, 2026' }
                ].map((item, i) => (
                  <div key={i} style={{
                    padding: '12px 16px',
                    borderRadius: '12px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-mid)';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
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

            {/* Faculty Mentoring Feedback */}
            <div className="butter-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                <Award size={20} color="#d97706" />
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
                  Faculty Mentorship Note
                </h3>
              </div>

              <div style={{
                padding: '18px',
                borderRadius: '14px',
                background: 'var(--bg-accent-amber)',
                border: '1px solid var(--border-accent-amber)',
                marginBottom: '16px'
              }}>
                <p style={{ color: '#b45309', fontSize: '0.88rem', lineHeight: 1.6, fontStyle: 'italic', margin: '0 0 10px' }}>
                  "{studentName} demonstrates remarkable problem-solving depth in systems programming and consistent IoT lab engagement. Highly recommended for research project leadership."
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.76rem', color: '#d97706' }}>
                  <span>— Prof. Aripra Biswas (CS Dept)</span>
                  <span>2 days ago</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', borderRadius: '10px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                <CheckCircle2 size={18} color="#10b981" />
                <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Next Evaluation Cycle: <strong>Nov 15, 2026</strong>
                </span>
              </div>
            </div>

          </div>

        </main>

      </div>

    </div>
  );
}
