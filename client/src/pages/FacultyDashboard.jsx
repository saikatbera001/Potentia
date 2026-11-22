import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  Menu,
  Users,
  TrendingUp,
  ClipboardCheck,
  Cpu,
  Search,
  ArrowRight,
  Sun,
  Moon
} from 'lucide-react';

export default function FacultyDashboard() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');

  const facultyName = user?.name || 'Prof. Aripra Biswas';
  const facultyDept = user?.department || 'Computer Science';

  const students = [
    { id: 'ST1001', name: 'Rahul Sharma', dept: 'MCA', acad: 88, iot: 82, eval: 90, total: 86.8, status: 'High' },
    { id: 'ST1002', name: 'Priya Singh', dept: 'MCA', acad: 92, iot: 85, eval: 94, total: 90.5, status: 'High' },
    { id: 'ST1003', name: 'Amit Roy', dept: 'CSE', acad: 74, iot: 68, eval: 75, total: 72.5, status: 'Moderate' },
    { id: 'ST1004', name: 'Sneha Patel', dept: 'IT', acad: 81, iot: 79, eval: 84, total: 81.3, status: 'High' },
    { id: 'ST1005', name: 'Vikram Das', dept: 'MCA', acad: 65, iot: 60, eval: 70, total: 65.0, status: 'Moderate' },
    { id: 'ST1006', name: 'Ananya Bose', dept: 'CSE', acad: 95, iot: 91, eval: 96, total: 94.1, status: 'High' },
    { id: 'ST1007', name: 'Rohan Mehra', dept: 'IT', acad: 58, iot: 62, eval: 60, total: 59.8, status: 'Needs Improvement' }
  ];

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = selectedDept === 'ALL' || s.dept === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="app-shell" style={{ backgroundColor: 'var(--bg-app)' }}>
      
      {/* Background Orbs */}
      <div className="ambient-glow-wrapper">
        <div className="ambient-orb-1"></div>
        <div className="ambient-orb-3"></div>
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
                Faculty Workspace
              </h1>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                {facultyName} • {facultyDept} Department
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

            <Link
              to="/faculty/evaluation"
              className="butter-btn butter-btn-primary hover-lift"
              style={{ padding: '8px 16px', fontSize: '0.86rem', cursor: 'pointer' }}
            >
              <ClipboardCheck size={16} />
              <span className="hidden-mobile">New Student Evaluation</span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main style={{ padding: '28px 24px', flex: 1, maxWidth: '1280px', width: '100%', margin: '0 auto' }}>
          
          {/* Top KPI Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' }}>
            
            <div className="butter-card scroll-fade-up hover-lift" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: 'var(--text-subtle)', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Enrolled Students</span>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--bg-accent-indigo)', border: '1px solid var(--border-accent-indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5' }}>
                  <Users size={18} />
                </div>
              </div>
              <strong style={{ fontSize: '2.1rem', fontWeight: '800', color: 'var(--text-main)', display: 'block' }}>142</strong>
              <small style={{ color: '#047857', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontWeight: '600' }}>
                <TrendingUp size={13} /> +8% from previous term
              </small>
            </div>

            <div className="butter-card scroll-fade-up delay-100 hover-lift" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: 'var(--text-subtle)', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Avg Potentiality Score</span>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--bg-accent-cyan)', border: '1px solid var(--border-accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0891b2' }}>
                  <TrendingUp size={18} />
                </div>
              </div>
              <strong style={{ fontSize: '2.1rem', fontWeight: '800', color: '#0891b2', display: 'block' }}>84.4%</strong>
              <small style={{ color: 'var(--text-subtle)', fontSize: '0.8rem', display: 'block', marginTop: '6px' }}>
                Calculated across 3 weighted metrics
              </small>
            </div>

            <div className="butter-card scroll-fade-up delay-200 hover-lift" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: 'var(--text-subtle)', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Evaluations Completed</span>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--bg-accent-emerald)', border: '1px solid var(--border-accent-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#047857' }}>
                  <ClipboardCheck size={18} />
                </div>
              </div>
              <strong style={{ fontSize: '2.1rem', fontWeight: '800', color: '#047857', display: 'block' }}>118 / 142</strong>
              <div className="butter-progress" style={{ marginTop: '10px' }}>
                <div className="butter-progress-bar" style={{ width: '83%' }}></div>
              </div>
            </div>

            <div className="butter-card scroll-fade-up delay-300 hover-lift" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ color: 'var(--text-subtle)', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Connected IoT Labs</span>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--bg-accent-purple)', border: '1px solid var(--border-accent-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a21caf' }}>
                  <Cpu size={18} />
                </div>
              </div>
              <strong style={{ fontSize: '2.1rem', fontWeight: '800', color: '#7c3aed', display: 'block' }}>4 Active</strong>
              <small style={{ color: 'var(--text-subtle)', fontSize: '0.8rem', display: 'block', marginTop: '6px' }}>
                DeepFace vision stream syncing
              </small>
            </div>

          </div>

          {/* Student Table Section */}
          <div className="butter-card scroll-fade-up" style={{ padding: '24px', marginBottom: '32px' }} id="students">
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '22px' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                  Enrolled Students Directory
                </h3>
                <small style={{ color: 'var(--text-subtle)' }}>
                  View individual scores and perform instant evaluation
                </small>
              </div>

              {/* Search & Filter */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <div className="butter-input-wrap" style={{ width: '220px' }}>
                  <Search size={15} className="butter-input-icon" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search student or ID..."
                    className="butter-input"
                    style={{ padding: '8px 12px 8px 36px', fontSize: '0.86rem' }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '6px', background: 'var(--bg-surface)', padding: '4px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
                  {['ALL', 'MCA', 'CSE', 'IT'].map(dept => (
                    <button
                      key={dept}
                      onClick={() => setSelectedDept(dept)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '7px',
                        border: 'none',
                        background: selectedDept === dept ? '#4f46e5' : 'transparent',
                        color: selectedDept === dept ? '#ffffff' : 'var(--text-subtle)',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      {dept}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-subtle)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.8px', background: 'var(--bg-surface)' }}>
                    <th style={{ padding: '12px 14px' }}>Student</th>
                    <th style={{ padding: '12px 14px' }}>Dept</th>
                    <th style={{ padding: '12px 14px' }}>Academic (40%)</th>
                    <th style={{ padding: '12px 14px' }}>IoT Activity (30%)</th>
                    <th style={{ padding: '12px 14px' }}>Faculty (30%)</th>
                    <th style={{ padding: '12px 14px' }}>Total Potentiality</th>
                    <th style={{ padding: '12px 14px' }}>Status</th>
                    <th style={{ padding: '12px 14px', textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((st) => (
                    <tr
                      key={st.id}
                      style={{
                        borderBottom: '1px solid var(--border-subtle)',
                        transition: 'background 0.15s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-surface)'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '14px' }}>
                        <strong style={{ color: 'var(--text-main)', display: 'block' }}>{st.name}</strong>
                        <small style={{ color: 'var(--text-subtle)', fontSize: '0.76rem' }}>{st.id}</small>
                      </td>
                      <td style={{ padding: '14px', color: 'var(--text-muted)' }}>{st.dept}</td>
                      <td style={{ padding: '14px', color: 'var(--text-muted)', fontWeight: '600' }}>{st.acad}%</td>
                      <td style={{ padding: '14px', color: '#0891b2', fontWeight: '600' }}>{st.iot}%</td>
                      <td style={{ padding: '14px', color: '#7c3aed', fontWeight: '600' }}>{st.eval}%</td>
                      <td style={{ padding: '14px' }}>
                        <strong style={{ color: 'var(--text-main)', fontSize: '1rem' }}>{st.total}%</strong>
                      </td>
                      <td style={{ padding: '14px' }}>
                        <span className={`butter-badge ${
                          st.status === 'High' ? 'butter-badge-emerald' :
                          st.status === 'Moderate' ? 'butter-badge-amber' : 'butter-badge-indigo'
                        }`} style={{ fontSize: '0.74rem' }}>
                          {st.status}
                        </span>
                      </td>
                      <td style={{ padding: '14px', textAlign: 'right' }}>
                        <button
                          onClick={() => navigate(`/faculty/evaluation?student=${st.id}&name=${encodeURIComponent(st.name)}`)}
                          className="butter-btn butter-btn-secondary hover-lift"
                          style={{ padding: '6px 14px', fontSize: '0.8rem', cursor: 'pointer' }}
                        >
                          <span>Evaluate</span>
                          <ArrowRight size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </main>

      </div>

    </div>
  );
}
