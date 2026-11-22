import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import confetti from 'canvas-confetti';
import {
  Menu,
  Users,
  TrendingUp,
  ClipboardCheck,
  Search,
  Sun,
  Moon,
  BookOpen,
  UserCheck,
  AlertTriangle,
  Settings,
  Plus,
  Upload,
  Download,
  CheckCircle2,
  X,
  ChevronDown,
  Sliders,
  FileText,
  Mail
} from 'lucide-react';

export default function FacultyDashboard() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Role & Persona State ("Acting as: Faculty ⇄ Mentor")
  const [actingRole, setActingRole] = useState('faculty'); // 'faculty' | 'mentor'

  // Tab State
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== 'undefined') {
      const h = window.location.hash.replace('#', '');
      if (['overview', 'academics', 'evaluation', 'students', 'mentorship', 'iot', 'reports', 'alerts', 'settings'].includes(h)) {
        return h;
      }
    }
    return 'overview';
  });

  useEffect(() => {
    const handleHash = () => {
      const h = window.location.hash.replace('#', '');
      if (h && ['overview', 'academics', 'evaluation', 'students', 'mentorship', 'iot', 'reports', 'alerts', 'settings'].includes(h)) {
        setActiveTab(h);
      } else if (!h) {
        setActiveTab('overview');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleSelectTab = (tabKey) => {
    setActiveTab(tabKey);
    window.location.hash = tabKey;
  };

  const facultyName = user?.name || 'Prof. Aripra Biswas';
  const facultyDept = user?.department || 'Computer Science';

  // Search & Filtering State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [attendanceFilter, setAttendanceFilter] = useState('ALL'); // 'ALL' | 'SHORTAGE' | 'GOOD'

  // Multi-Selection State for Bulk Actions
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [bulkActionSuccess, setBulkActionSuccess] = useState('');

  // Dropdown & Modal States
  const [actionMenuOpen, setActionMenuOpen] = useState(false);
  const [addStudentModalOpen, setAddStudentModalOpen] = useState(false);
  const [uploadMarksModalOpen, setUploadMarksModalOpen] = useState(false);

  // Slide-Over Evaluation Drawer State
  const [evalDrawerOpen, setEvalDrawerOpen] = useState(false);
  const [evalStudent, setEvalStudent] = useState(null);
  
  // 5-Pillar Rubric Scores for Drawer
  const [rubricTech, setRubricTech] = useState(85);
  const [rubricComm, setRubricComm] = useState(80);
  const [rubricDisc, setRubricDisc] = useState(90);
  const [rubricPart, setRubricPart] = useState(85);
  const [rubricProj, setRubricProj] = useState(88);
  const [evalRemarks, setEvalRemarks] = useState('');
  const [evalSaved, setEvalSaved] = useState(false);

  // Initial Student Dataset with Attendance and Mentor Info
  const [students, setStudents] = useState([
    { id: 'ST1001', roll: '18771025001', name: 'Rahul Sharma', dept: 'MCA', sem: 3, attendance: 92, mentor: 'Prof. Aripra Biswas', isMyMentee: true, acad: 88, iot: 82, eval: 90, total: 86.8, status: 'High' },
    { id: 'ST1002', roll: '18771025002', name: 'Priya Singh', dept: 'MCA', sem: 3, attendance: 95, mentor: 'Prof. Aripra Biswas', isMyMentee: true, acad: 92, iot: 85, eval: 94, total: 90.5, status: 'High' },
    { id: 'ST1003', roll: '18771025003', name: 'Amit Roy', dept: 'CSE', sem: 3, attendance: 71, mentor: 'Dr. S. K. Roy', isMyMentee: false, acad: 74, iot: 68, eval: 75, total: 72.5, status: 'Moderate' },
    { id: 'ST1004', roll: '18771025004', name: 'Sneha Patel', dept: 'IT', sem: 3, attendance: 88, mentor: 'Prof. Aripra Biswas', isMyMentee: true, acad: 81, iot: 79, eval: 84, total: 81.3, status: 'High' },
    { id: 'ST1005', roll: '18771025005', name: 'Vikram Das', dept: 'MCA', sem: 3, attendance: 64, mentor: 'Prof. M. Chatterjee', isMyMentee: false, acad: 65, iot: 60, eval: 70, total: 65.0, status: 'Moderate' },
    { id: 'ST1006', roll: '18771025006', name: 'Ananya Bose', dept: 'CSE', sem: 3, attendance: 98, mentor: 'Prof. Aripra Biswas', isMyMentee: true, acad: 95, iot: 91, eval: 96, total: 94.1, status: 'High' },
    { id: 'ST1007', roll: '18771025007', name: 'Rohan Mehra', dept: 'IT', sem: 3, attendance: 58, mentor: 'Prof. Aripra Biswas', isMyMentee: true, acad: 58, iot: 62, eval: 60, total: 59.8, status: 'Needs Improvement' }
  ]);

  // Form State for Add Student Modal
  const [newStudentForm, setNewStudentForm] = useState({
    name: '',
    roll: '',
    dept: 'MCA',
    sem: 3,
    mentor: facultyName,
    attendance: 85
  });

  // Calculate Weighted Faculty Score from 5 Rubrics
  const calculatedFacultyScore = (
    rubricTech * 0.25 +
    rubricComm * 0.20 +
    rubricDisc * 0.20 +
    rubricPart * 0.15 +
    rubricProj * 0.20
  ).toFixed(1);

  // Recalculate Total Potentiality (Academic 40% + IoT 30% + Faculty 30%)
  const previewTotalScore = evalStudent
    ? (
        evalStudent.acad * 0.40 +
        evalStudent.iot * 0.30 +
        parseFloat(calculatedFacultyScore) * 0.30
      ).toFixed(1)
    : '0.0';

  // Filter students based on Role, Search Query, Dept, and Attendance
  const filteredStudents = students.filter(s => {
    // Role filter: in Mentor mode, show only assigned mentees
    if (actingRole === 'mentor' && !s.isMyMentee) return false;

    // Search matches Name, ID, Roll No, Dept, and Mentor
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      s.name.toLowerCase().includes(q) ||
      s.id.toLowerCase().includes(q) ||
      s.roll.toLowerCase().includes(q) ||
      s.mentor.toLowerCase().includes(q) ||
      s.dept.toLowerCase().includes(q);

    const matchesDept = selectedDept === 'ALL' || s.dept === selectedDept;

    const matchesAttendance =
      attendanceFilter === 'ALL' ||
      (attendanceFilter === 'SHORTAGE' && s.attendance < 75) ||
      (attendanceFilter === 'GOOD' && s.attendance >= 75);

    return matchesSearch && matchesDept && matchesAttendance;
  });

  // Bulk Selection Handlers
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedStudents(filteredStudents.map(s => s.id));
    } else {
      setSelectedStudents([]);
    }
  };

  const handleSelectRow = (id) => {
    if (selectedStudents.includes(id)) {
      setSelectedStudents(selectedStudents.filter(item => item !== id));
    } else {
      setSelectedStudents([...selectedStudents, id]);
    }
  };

  const triggerBulkAction = (actionName) => {
    setBulkActionSuccess(`${actionName} applied successfully to ${selectedStudents.length} students.`);
    setTimeout(() => setBulkActionSuccess(''), 3500);
  };

  // Open Evaluation Drawer for a specific student
  const openEvaluationDrawer = (student = null) => {
    const target = student || filteredStudents[0];
    if (!target) return;
    setEvalStudent(target);
    setRubricTech(target.eval || 85);
    setRubricComm(80);
    setRubricDisc(target.attendance >= 75 ? 90 : 65);
    setRubricPart(85);
    setRubricProj(target.acad >= 80 ? 90 : 70);
    setEvalRemarks(`Student demonstrates consistent engagement in ${target.dept} laboratory sessions.`);
    setEvalSaved(false);
    setEvalDrawerOpen(true);
  };

  // Handle Save Evaluation
  const handleSaveEvaluation = (e) => {
    e.preventDefault();
    if (!evalStudent) return;

    const updatedScore = parseFloat(calculatedFacultyScore);
    const updatedTotal = parseFloat(previewTotalScore);
    const updatedStatus = updatedTotal >= 80 ? 'High' : updatedTotal >= 65 ? 'Moderate' : 'Needs Improvement';

    setStudents(prev => prev.map(s => {
      if (s.id === evalStudent.id) {
        return {
          ...s,
          eval: updatedScore,
          total: updatedTotal,
          status: updatedStatus
        };
      }
      return s;
    }));

    setEvalSaved(true);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });

    setTimeout(() => {
      setEvalSaved(false);
      setEvalDrawerOpen(false);
    }, 1200);
  };

  // Handle Add Student
  const handleAddStudentSubmit = (e) => {
    e.preventDefault();
    if (!newStudentForm.name || !newStudentForm.roll) return;

    const newId = `ST${1000 + students.length + 1}`;
    const newStudent = {
      id: newId,
      roll: newStudentForm.roll,
      name: newStudentForm.name,
      dept: newStudentForm.dept,
      sem: Number(newStudentForm.sem),
      attendance: Number(newStudentForm.attendance),
      mentor: newStudentForm.mentor,
      isMyMentee: newStudentForm.mentor.toLowerCase().includes('aripra'),
      acad: 80,
      iot: 75,
      eval: 80,
      total: (80 * 0.4 + 75 * 0.3 + 80 * 0.3).toFixed(1),
      status: 'High'
    };

    setStudents([newStudent, ...students]);
    setAddStudentModalOpen(false);
    setNewStudentForm({ name: '', roll: '', dept: 'MCA', sem: 3, mentor: facultyName, attendance: 85 });
    setBulkActionSuccess(`Student ${newStudent.name} enrolled successfully.`);
    setTimeout(() => setBulkActionSuccess(''), 3500);
  };

  // Dynamic KPI Counts
  const totalEnrolled = actingRole === 'mentor'
    ? students.filter(s => s.isMyMentee).length
    : students.length;

  const avgScore = (
    (actingRole === 'mentor' ? students.filter(s => s.isMyMentee) : students)
      .reduce((acc, curr) => acc + parseFloat(curr.total), 0) / (totalEnrolled || 1)
  ).toFixed(1);

  const shortageCount = (
    actingRole === 'mentor' ? students.filter(s => s.isMyMentee) : students
  ).filter(s => s.attendance < 75).length;

  const evaluationsCompletedCount = (
    actingRole === 'mentor' ? students.filter(s => s.isMyMentee) : students
  ).filter(s => s.eval > 0).length;

  return (
    <div className="app-shell" style={{ backgroundColor: 'var(--bg-app)' }}>
      
      {/* Background Orbs */}
      <div className="ambient-glow-wrapper">
        <div className="ambient-orb-1"></div>
        <div className="ambient-orb-3"></div>
      </div>

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
      />

      <div className="app-main" style={{ backgroundColor: 'var(--bg-surface)' }}>
        
        {/* Topbar with Role Switcher & Action Dropdown */}
        <header style={{
          padding: '12px 24px',
          borderBottom: '1px solid var(--border-subtle)',
          background: isDark ? 'rgba(8, 13, 26, 0.92)' : 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 40,
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          {/* Left Title & Mobile Menu */}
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h1 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                  Faculty Workspace
                </h1>
                <span className="butter-badge butter-badge-indigo" style={{ fontSize: '0.7rem', padding: '1px 7px' }}>
                  v2.0
                </span>
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                {facultyName} • {facultyDept} Department
              </span>
            </div>
          </div>

          {/* Right Controls: Role Switcher, Theme, Workspace Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            
            {/* Persona Role Switcher */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: 'var(--bg-surface)',
              padding: '3px 4px',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle)',
              gap: '3px'
            }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', fontWeight: '700', padding: '0 6px', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
                Role:
              </span>
              <button
                onClick={() => setActingRole('faculty')}
                style={{
                  padding: '5px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '0.78rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  background: actingRole === 'faculty' ? '#4f46e5' : 'transparent',
                  color: actingRole === 'faculty' ? '#ffffff' : 'var(--text-muted)',
                  transition: 'all 0.15s ease'
                }}
              >
                🎓 Faculty Mode
              </button>
              <button
                onClick={() => setActingRole('mentor')}
                style={{
                  padding: '5px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  fontSize: '0.78rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  background: actingRole === 'mentor' ? '#10b981' : 'transparent',
                  color: actingRole === 'mentor' ? '#ffffff' : 'var(--text-muted)',
                  transition: 'all 0.15s ease'
                }}
              >
                🌱 Mentor Mode
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={17} color="#eab308" /> : <Moon size={17} color="#4f46e5" />}
            </button>

            {/* Workspace Action Dropdown */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setActionMenuOpen(!actionMenuOpen)}
                className="butter-btn butter-btn-primary hover-lift"
                style={{ padding: '8px 16px', fontSize: '0.84rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <ClipboardCheck size={16} />
                <span>Actions</span>
                <ChevronDown size={14} />
              </button>

              {actionMenuOpen && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: '115%',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '12px',
                    boxShadow: 'var(--card-shadow)',
                    padding: '6px',
                    minWidth: '210px',
                    zIndex: 60,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px'
                  }}
                >
                  <button
                    onClick={() => {
                      setActionMenuOpen(false);
                      openEvaluationDrawer();
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--text-main)',
                      fontSize: '0.82rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-surface)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <Sliders size={14} color="#4f46e5" />
                    <span>Evaluate Student (Drawer)</span>
                  </button>

                  <button
                    onClick={() => {
                      setActionMenuOpen(false);
                      setAddStudentModalOpen(true);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--text-main)',
                      fontSize: '0.82rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-surface)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <Plus size={14} color="#10b981" />
                    <span>Enroll New Student</span>
                  </button>

                  <button
                    onClick={() => {
                      setActionMenuOpen(false);
                      setUploadMarksModalOpen(true);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--text-main)',
                      fontSize: '0.82rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-surface)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <Upload size={14} color="#0891b2" />
                    <span>Upload Marks (CSV/Excel)</span>
                  </button>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* Page Content */}
        <main style={{ padding: '26px 24px', flex: 1, maxWidth: '1360px', width: '100%', margin: '0 auto' }}>
          
          {/* Notification / Bulk Success Banner */}
          {bulkActionSuccess && (
            <div style={{
              padding: '12px 18px',
              borderRadius: '12px',
              background: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              color: '#10b981',
              fontWeight: '600',
              fontSize: '0.86rem',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={16} />
                <span>{bulkActionSuccess}</span>
              </div>
              <button onClick={() => setBulkActionSuccess('')} style={{ background: 'none', border: 'none', color: '#10b981', cursor: 'pointer' }}>
                <X size={15} />
              </button>
            </div>
          )}

          {/* Active Persona Banner */}
          <div style={{
            padding: '12px 18px',
            borderRadius: '14px',
            background: actingRole === 'faculty' ? 'var(--bg-accent-indigo)' : 'var(--bg-accent-emerald)',
            border: `1px solid ${actingRole === 'faculty' ? 'var(--border-accent-indigo)' : 'var(--border-accent-emerald)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.2rem' }}>{actingRole === 'faculty' ? '🎓' : '🌱'}</span>
              <div>
                <strong style={{ fontSize: '0.88rem', color: actingRole === 'faculty' ? '#4f46e5' : '#047857', display: 'block' }}>
                  {actingRole === 'faculty' ? 'Faculty Academic Workspace Active' : 'Mentor Counseling Workspace Active'}
                </strong>
                <small style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                  {actingRole === 'faculty'
                    ? 'Managing course attendance, internal rubric evaluations, and academic ledgers.'
                    : 'Focusing exclusively on assigned mentees, counseling notes, and at-risk interventions.'}
                </small>
              </div>
            </div>
            <span style={{ fontSize: '0.74rem', fontWeight: '700', color: actingRole === 'faculty' ? '#4f46e5' : '#047857' }}>
              {actingRole === 'faculty' ? 'Showing All Department Classes' : 'Showing 22 Assigned Mentees'}
            </span>
          </div>

          {/* Role-Aware KPI Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '28px' }}>
            
            {/* KPI 1 */}
            <div className="butter-card hover-lift" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: 'var(--text-subtle)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>
                  {actingRole === 'faculty' ? 'Enrolled Students' : 'Assigned Mentees'}
                </span>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--bg-accent-indigo)', border: '1px solid var(--border-accent-indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5' }}>
                  <Users size={18} />
                </div>
              </div>
              <strong style={{ fontSize: '2.1rem', fontWeight: '800', color: 'var(--text-main)', display: 'block' }}>
                {totalEnrolled}
              </strong>
              <small style={{ color: '#047857', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontWeight: '600' }}>
                <TrendingUp size={13} /> {actingRole === 'faculty' ? '+8% from last term' : '100% active counseling'}
              </small>
            </div>

            {/* KPI 2 */}
            <div className="butter-card hover-lift" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: 'var(--text-subtle)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>
                  Avg Potentiality Score
                </span>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--bg-accent-cyan)', border: '1px solid var(--border-accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0891b2' }}>
                  <TrendingUp size={18} />
                </div>
              </div>
              <strong style={{ fontSize: '2.1rem', fontWeight: '800', color: '#0891b2', display: 'block' }}>
                {avgScore}%
              </strong>
              <small style={{ color: 'var(--text-subtle)', fontSize: '0.76rem', display: 'block', marginTop: '6px' }}>
                Weighted 40% Acad + 30% IoT + 30% Fac
              </small>
            </div>

            {/* KPI 3 */}
            <div className="butter-card hover-lift" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: 'var(--text-subtle)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>
                  {actingRole === 'faculty' ? 'Evaluations Done' : 'Counseling Progress'}
                </span>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--bg-accent-emerald)', border: '1px solid var(--border-accent-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#047857' }}>
                  <ClipboardCheck size={18} />
                </div>
              </div>
              <strong style={{ fontSize: '2.1rem', fontWeight: '800', color: '#047857', display: 'block' }}>
                {evaluationsCompletedCount} / {totalEnrolled}
              </strong>
              <div className="butter-progress" style={{ marginTop: '10px' }}>
                <div className="butter-progress-bar" style={{ width: `${(evaluationsCompletedCount / totalEnrolled) * 100}%` }}></div>
              </div>
            </div>

            {/* KPI 4: Shortage Alert */}
            <div className="butter-card hover-lift" style={{ padding: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: shortageCount > 0 ? '#f43f5e' : 'var(--text-subtle)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>
                  Attendance Alert (&lt;75%)
                </span>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(244, 63, 94, 0.12)', border: '1px solid rgba(244, 63, 94, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f43f5e' }}>
                  <AlertTriangle size={18} />
                </div>
              </div>
              <strong style={{ fontSize: '2.1rem', fontWeight: '800', color: shortageCount > 0 ? '#f43f5e' : '#10b981', display: 'block' }}>
                {shortageCount} Flagged
              </strong>
              <small style={{ color: 'var(--text-subtle)', fontSize: '0.76rem', display: 'block', marginTop: '6px' }}>
                {shortageCount > 0 ? 'Requires mentor contact' : 'All students exam eligible'}
              </small>
            </div>

          </div>

          {/* ===================== VIEW ROUTING ===================== */}

          {/* MAIN VIEW: OVERVIEW & STUDENTS DIRECTORY */}
          {(activeTab === 'overview' || activeTab === 'students') && (
            <div className="butter-card" style={{ padding: '24px', marginBottom: '32px', borderRadius: '18px' }} id="students">
              
              {/* Directory Header, Search & Filter Bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '22px' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                    {actingRole === 'faculty' ? 'Enrolled Students Directory' : 'My Mentee Cohort Directory'}
                  </h3>
                  <small style={{ color: 'var(--text-subtle)' }}>
                    {actingRole === 'faculty'
                      ? 'Select students to execute bulk actions or click Evaluate for instant rubric grading'
                      : 'Dedicated view for assigned mentees, counseling logs, and attendance alerts'}
                  </small>
                </div>

                {/* Search & Department Filters */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  
                  {/* Multi-Field Search Input */}
                  <div className="butter-input-wrap" style={{ width: '260px' }}>
                    <Search size={15} className="butter-input-icon" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, roll, mentor..."
                      className="butter-input"
                      style={{ padding: '8px 12px 8px 36px', fontSize: '0.84rem' }}
                    />
                  </div>

                  {/* Attendance Shortage Filter */}
                  <select
                    value={attendanceFilter}
                    onChange={(e) => setAttendanceFilter(e.target.value)}
                    style={{
                      background: 'var(--bg-surface)',
                      color: 'var(--text-main)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '8px',
                      padding: '7px 12px',
                      fontSize: '0.8rem',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="ALL">Attendance: All</option>
                    <option value="SHORTAGE">⚠️ Shortage (&lt;75%)</option>
                    <option value="GOOD">Eligible (≥75%)</option>
                  </select>

                  {/* Department Pills */}
                  <div style={{ display: 'flex', gap: '4px', background: 'var(--bg-surface)', padding: '3px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
                    {['ALL', 'MCA', 'CSE', 'IT'].map(dept => (
                      <button
                        key={dept}
                        onClick={() => setSelectedDept(dept)}
                        style={{
                          padding: '5px 10px',
                          borderRadius: '7px',
                          border: 'none',
                          background: selectedDept === dept ? '#4f46e5' : 'transparent',
                          color: selectedDept === dept ? '#ffffff' : 'var(--text-subtle)',
                          fontSize: '0.78rem',
                          fontWeight: '600',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        {dept}
                      </button>
                    ))}
                  </div>

                </div>
              </div>

              {/* Bulk Action Bar (Visible when 1 or more rows selected) */}
              {selectedStudents.length > 0 && (
                <div style={{
                  padding: '12px 18px',
                  borderRadius: '12px',
                  background: 'var(--bg-accent-indigo)',
                  border: '1px solid var(--border-accent-indigo)',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="butter-badge butter-badge-indigo" style={{ fontWeight: '800' }}>
                      {selectedStudents.length} Selected
                    </span>
                    <span style={{ fontSize: '0.82rem', color: '#4f46e5', fontWeight: '600' }}>
                      Choose bulk action to apply:
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => triggerBulkAction('Attendance & Academic Notice Sent')}
                      className="butter-btn butter-btn-secondary"
                      style={{ padding: '6px 12px', fontSize: '0.78rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                      <Mail size={13} />
                      <span>Send Notice</span>
                    </button>

                    <button
                      onClick={() => triggerBulkAction('CSV Export Generated')}
                      className="butter-btn butter-btn-secondary"
                      style={{ padding: '6px 12px', fontSize: '0.78rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                      <Download size={13} />
                      <span>Export Selected</span>
                    </button>

                    <button
                      onClick={() => triggerBulkAction('Mentor Reassigned')}
                      className="butter-btn butter-btn-secondary"
                      style={{ padding: '6px 12px', fontSize: '0.78rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                      <UserCheck size={13} />
                      <span>Assign Mentor</span>
                    </button>

                    <button
                      onClick={() => setSelectedStudents([])}
                      style={{ background: 'transparent', border: 'none', color: 'var(--text-subtle)', fontSize: '0.78rem', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Deselect
                    </button>
                  </div>
                </div>
              )}

              {/* Enhanced Student Directory Table */}
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-subtle)', fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.8px', background: 'var(--bg-surface)' }}>
                      <th style={{ padding: '12px 14px', width: '36px' }}>
                        <input
                          type="checkbox"
                          checked={filteredStudents.length > 0 && selectedStudents.length === filteredStudents.length}
                          onChange={handleSelectAll}
                          style={{ cursor: 'pointer' }}
                        />
                      </th>
                      <th style={{ padding: '12px 14px' }}>Student Info</th>
                      <th style={{ padding: '12px 14px' }}>Dept</th>
                      <th style={{ padding: '12px 14px' }}>Attendance</th>
                      <th style={{ padding: '12px 14px' }}>Mentor</th>
                      <th style={{ padding: '12px 14px' }}>Academic (40%)</th>
                      <th style={{ padding: '12px 14px' }}>IoT (30%)</th>
                      <th style={{ padding: '12px 14px' }}>Faculty (30%)</th>
                      <th style={{ padding: '12px 14px' }}>Total Potentiality</th>
                      <th style={{ padding: '12px 14px' }}>Status</th>
                      <th style={{ padding: '12px 14px', textAlign: 'right' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStudents.length === 0 ? (
                      <tr>
                        <td colSpan="11" style={{ textAlign: 'center', padding: '36px', color: 'var(--text-muted)' }}>
                          No students matching the current filters.
                        </td>
                      </tr>
                    ) : (
                      filteredStudents.map((st) => (
                        <tr
                          key={st.id}
                          style={{
                            borderBottom: '1px solid var(--border-subtle)',
                            background: selectedStudents.includes(st.id) ? 'var(--bg-accent-indigo)' : 'transparent',
                            transition: 'background 0.15s ease'
                          }}
                          onMouseEnter={(e) => {
                            if (!selectedStudents.includes(st.id)) e.currentTarget.style.background = 'var(--bg-surface)';
                          }}
                          onMouseLeave={(e) => {
                            if (!selectedStudents.includes(st.id)) e.currentTarget.style.background = 'transparent';
                          }}
                        >
                          {/* Row Checkbox */}
                          <td style={{ padding: '14px' }}>
                            <input
                              type="checkbox"
                              checked={selectedStudents.includes(st.id)}
                              onChange={() => handleSelectRow(st.id)}
                              style={{ cursor: 'pointer' }}
                            />
                          </td>

                          {/* Student Details */}
                          <td style={{ padding: '14px' }}>
                            <strong style={{ color: 'var(--text-main)', display: 'block', fontSize: '0.9rem' }}>{st.name}</strong>
                            <small style={{ color: 'var(--text-subtle)', fontSize: '0.74rem' }}>{st.roll} • {st.id}</small>
                          </td>

                          <td style={{ padding: '14px', color: 'var(--text-muted)' }}>
                            {st.dept} Sem {st.sem}
                          </td>

                          {/* Attendance with Shortage Warning Badge */}
                          <td style={{ padding: '14px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span style={{ fontWeight: '700', color: st.attendance < 75 ? '#f43f5e' : '#10b981' }}>
                                {st.attendance}%
                              </span>
                              {st.attendance < 75 && (
                                <span style={{ fontSize: '0.66rem', fontWeight: '700', padding: '1px 5px', borderRadius: '4px', background: 'rgba(244, 63, 94, 0.15)', color: '#f43f5e' }} title="Below 75% exam requirement">
                                  Alert
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Mentor Column */}
                          <td style={{ padding: '14px', color: 'var(--text-main)', fontSize: '0.82rem' }}>
                            {st.mentor}
                            {st.isMyMentee && (
                              <span className="butter-badge butter-badge-emerald" style={{ marginLeft: '6px', fontSize: '0.64rem', padding: '1px 5px' }}>
                                Mentee
                              </span>
                            )}
                          </td>

                          <td style={{ padding: '14px', color: 'var(--text-muted)', fontWeight: '600' }}>{st.acad}%</td>
                          <td style={{ padding: '14px', color: '#0891b2', fontWeight: '600' }}>{st.iot}%</td>
                          <td style={{ padding: '14px', color: '#7c3aed', fontWeight: '600' }}>{st.eval}%</td>
                          
                          <td style={{ padding: '14px' }}>
                            <strong style={{ color: 'var(--text-main)', fontSize: '1.05rem' }}>{st.total}%</strong>
                          </td>

                          <td style={{ padding: '14px' }}>
                            <span className={`butter-badge ${
                              st.status === 'High' ? 'butter-badge-emerald' :
                              st.status === 'Moderate' ? 'butter-badge-amber' : 'butter-badge-indigo'
                            }`} style={{ fontSize: '0.72rem' }}>
                              {st.status}
                            </span>
                          </td>

                          {/* Action: Opens the Slide-Over Drawer */}
                          <td style={{ padding: '14px', textAlign: 'right' }}>
                            <button
                              onClick={() => openEvaluationDrawer(st)}
                              className="butter-btn butter-btn-secondary hover-lift"
                              style={{ padding: '6px 12px', fontSize: '0.8rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                            >
                              <span>Evaluate</span>
                              <Sliders size={13} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* ACADEMICS VIEW */}
          {activeTab === 'academics' && (
            <div className="butter-card" style={{ padding: '28px', borderRadius: '18px', marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#4f46e5', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>
                    <BookOpen size={16} />
                    <span>Academic Ledger &amp; Internal Examinations</span>
                  </div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                    Subject Allocation, Marks Entry &amp; Attendance Registry
                  </h3>
                </div>

                <button
                  onClick={() => setUploadMarksModalOpen(true)}
                  className="butter-btn butter-btn-primary hover-lift"
                  style={{ padding: '8px 16px', fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Upload size={14} />
                  <span>Upload Subject Marks</span>
                </button>
              </div>

              {/* Subject Cards Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px', marginBottom: '24px' }}>
                {[
                  { code: 'MCAN301', name: 'Advanced Algorithms & DSA', classes: 21, students: 58, avgMarks: '84.2%', locked: false },
                  { code: 'MCAN302', name: 'Machine Learning & Neural Nets', classes: 21, students: 58, avgMarks: '88.6%', locked: false },
                  { code: 'MCAN303', name: 'Cloud Computing Architecture', classes: 20, students: 58, avgMarks: '81.4%', locked: true }
                ].map((c, i) => (
                  <div key={i} style={{ padding: '18px', borderRadius: '14px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span className="butter-badge butter-badge-indigo" style={{ fontSize: '0.72rem' }}>{c.code}</span>
                      <span style={{ fontSize: '0.72rem', color: c.locked ? '#10b981' : '#f59e0b', fontWeight: '700' }}>
                        {c.locked ? '🔒 Locked by HOD' : '✏️ Edits Open'}
                      </span>
                    </div>
                    <strong style={{ fontSize: '1rem', color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>{c.name}</strong>
                    <small style={{ color: 'var(--text-muted)', fontSize: '0.78rem', display: 'block', marginBottom: '12px' }}>
                      {c.students} Enrolled • {c.classes} Lectures Held
                    </small>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '10px', borderTop: '1px solid var(--border-subtle)', fontSize: '0.8rem' }}>
                      <span style={{ color: 'var(--text-subtle)' }}>Batch Avg: <strong>{c.avgMarks}</strong></span>
                      <button style={{ background: 'none', border: 'none', color: '#4f46e5', fontWeight: '600', cursor: 'pointer' }}>Enter Marks →</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MENTORSHIP VIEW */}
          {activeTab === 'mentorship' && (
            <div className="butter-card" style={{ padding: '28px', borderRadius: '18px', marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
                <div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#10b981', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>
                    <UserCheck size={16} />
                    <span>Mentee Advisory Hub</span>
                  </div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                    Mentor-Mentee Counseling &amp; Action Plans
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', margin: '4px 0 0' }}>
                    Directly overseeing 22 students in MCA Batch 2024–2026.
                  </p>
                </div>
              </div>

              {/* Mentorship Log Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {[
                  { name: 'Rahul Sharma', roll: '18771025001', agenda: 'Mid-term DSA performance & research project leadership', date: 'Yesterday', flag: 'Academic Progress', color: '#10b981' },
                  { name: 'Rohan Mehra', roll: '18771025007', agenda: 'Attendance shortage counseling (<60%) & missed IoT labs', date: '3 days ago', flag: 'Attendance Alert', color: '#f43f5e' },
                  { name: 'Sneha Patel', roll: '18771025004', agenda: 'Cloud computing certification & internship referral', date: 'Nov 12, 2026', flag: 'Career Advisory', color: '#0891b2' }
                ].map((item, idx) => (
                  <div key={idx} style={{ padding: '16px 20px', borderRadius: '12px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                        <strong style={{ fontSize: '0.94rem', color: 'var(--text-main)' }}>{item.name}</strong>
                        <small style={{ color: 'var(--text-subtle)', fontSize: '0.76rem' }}>{item.roll}</small>
                        <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '4px', background: `${item.color}15`, color: item.color, border: `1px solid ${item.color}35`, fontWeight: '700' }}>
                          {item.flag}
                        </span>
                      </div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', margin: 0 }}>
                        {item.agenda}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '0.74rem', color: 'var(--text-subtle)', display: 'block', marginBottom: '4px' }}>{item.date}</span>
                      <button style={{ padding: '5px 12px', borderRadius: '6px', background: 'transparent', border: '1px solid var(--border-subtle)', color: 'var(--text-main)', fontSize: '0.78rem', cursor: 'pointer', fontWeight: '600' }}>
                        Open Log
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ALERTS & TASKS VIEW */}
          {activeTab === 'alerts' && (
            <div className="butter-card" style={{ padding: '28px', borderRadius: '18px', marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                <AlertTriangle size={22} color="#f43f5e" />
                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                  Active Alerts &amp; Pending Tasks
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { title: 'Attendance Shortage: Rohan Mehra (58%)', desc: 'Student is below 75% exam threshold. Formal notification ready to issue.', type: 'Urgent', color: '#f43f5e' },
                  { title: '24 Evaluations Pending in MCA-301', desc: 'Internal viva scores must be committed before Nov 28, 2026.', type: 'Task', color: '#d97706' },
                  { title: 'IoT Lab 4 Facial Recognition Calibrated', desc: 'DeepFace vision microservice synchronized with classroom RFID reader.', type: 'System', color: '#0891b2' }
                ].map((alert, i) => (
                  <div key={i} style={{ padding: '16px 20px', borderRadius: '12px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                    <div>
                      <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '4px', background: `${alert.color}15`, color: alert.color, border: `1px solid ${alert.color}35`, fontWeight: '700', marginRight: '8px' }}>
                        {alert.type}
                      </span>
                      <strong style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{alert.title}</strong>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '4px 0 0' }}>{alert.desc}</p>
                    </div>
                    <button style={{ padding: '6px 14px', borderRadius: '6px', background: '#4f46e5', border: 'none', color: '#fff', fontSize: '0.8rem', fontWeight: '600', cursor: 'pointer' }}>
                      Take Action
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS VIEW */}
          {activeTab === 'settings' && (
            <div className="butter-card" style={{ padding: '28px', borderRadius: '18px', marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                <Settings size={22} color="#4f46e5" />
                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                  Workspace &amp; Potentiality Index Configuration
                </h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                <div style={{ padding: '20px', borderRadius: '14px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                  <h4 style={{ margin: '0 0 10px', color: 'var(--text-main)', fontSize: '0.95rem' }}>Configured Score Weights</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Academic: <strong>40%</strong></p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>IoT Lab Activity: <strong>30%</strong></p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Faculty Direct Evaluation: <strong>30%</strong></p>
                  <small style={{ color: '#10b981', fontWeight: '600' }}>Total Weight = 100% (Balanced)</small>
                </div>

                <div style={{ padding: '20px', borderRadius: '14px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                  <h4 style={{ margin: '0 0 10px', color: 'var(--text-main)', fontSize: '0.95rem' }}>Threshold Categories</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>High Potential: <strong>≥ 80.0%</strong></p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Moderate Potential: <strong>65.0% – 79.9%</strong></p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Needs Improvement: <strong>&lt; 65.0%</strong></p>
                </div>
              </div>
            </div>
          )}

        </main>

      </div>

      {/* ===================== SLIDE-OVER EVALUATION DRAWER ===================== */}
      {evalDrawerOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
          
          {/* Backdrop Overlay */}
          <div
            onClick={() => setEvalDrawerOpen(false)}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.55)',
              backdropFilter: 'blur(4px)',
              transition: 'opacity 0.2s ease'
            }}
          />

          {/* Drawer Panel */}
          <div
            style={{
              position: 'relative',
              width: '520px',
              maxWidth: '92vw',
              height: '100%',
              background: 'var(--bg-card)',
              borderLeft: '1px solid var(--border-subtle)',
              boxShadow: 'var(--card-shadow)',
              zIndex: 101,
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto'
            }}
          >
            {/* Drawer Header */}
            <div style={{
              padding: '20px 24px',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              position: 'sticky',
              top: 0,
              background: 'var(--bg-card)',
              zIndex: 10
            }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#4f46e5', fontSize: '0.76rem', fontWeight: '700', marginBottom: '2px' }}>
                  <Sliders size={14} />
                  <span>5-Pillar Evaluation Rubric</span>
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                  Student Evaluation
                </h3>
              </div>
              <button
                onClick={() => setEvalDrawerOpen(false)}
                style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '6px', cursor: 'pointer', color: 'var(--text-muted)' }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Drawer Body Form */}
            {evalStudent && (
              <form onSubmit={handleSaveEvaluation} style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '22px' }}>
                
                {/* Student Profile Snapshot Card */}
                <div style={{
                  padding: '16px',
                  borderRadius: '12px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px'
                }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '800',
                    fontSize: '1.1rem',
                    flexShrink: 0
                  }}>
                    {evalStudent.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                  </div>
                  <div style={{ flex: 1 }}>
                    <strong style={{ fontSize: '0.98rem', color: 'var(--text-main)', display: 'block' }}>{evalStudent.name}</strong>
                    <small style={{ color: 'var(--text-subtle)', fontSize: '0.78rem' }}>
                      {evalStudent.roll} • {evalStudent.dept} Sem {evalStudent.sem} • Attendance: {evalStudent.attendance}%
                    </small>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-subtle)', display: 'block' }}>Current Total</span>
                    <strong style={{ fontSize: '1.1rem', color: '#4f46e5' }}>{evalStudent.total}%</strong>
                  </div>
                </div>

                {/* Live Potentiality Recalculation Preview Banner */}
                <div style={{
                  padding: '16px',
                  borderRadius: '12px',
                  background: 'rgba(79, 70, 229, 0.08)',
                  border: '1px solid rgba(79, 70, 229, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <div>
                    <span style={{ fontSize: '0.72rem', color: '#4f46e5', fontWeight: '700', textTransform: 'uppercase' }}>
                      New Faculty Score (30%)
                    </span>
                    <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#4f46e5' }}>
                      {calculatedFacultyScore}%
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', fontWeight: '700', textTransform: 'uppercase' }}>
                      Updated Potentiality Index
                    </span>
                    <div style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-main)' }}>
                      {previewTotalScore}%
                    </div>
                  </div>
                </div>

                {/* Rubric Sliders */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  
                  {/* Rubric 1 */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '6px' }}>
                      <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>
                        1. Technical Rigor &amp; Coding Competency (25%)
                      </span>
                      <strong style={{ color: '#4f46e5' }}>{rubricTech}%</strong>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={rubricTech}
                      onChange={(e) => setRubricTech(Number(e.target.value))}
                      style={{ width: '100%', accentColor: '#4f46e5', cursor: 'pointer' }}
                    />
                  </div>

                  {/* Rubric 2 */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '6px' }}>
                      <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>
                        2. Communication &amp; Team Synergy (20%)
                      </span>
                      <strong style={{ color: '#0891b2' }}>{rubricComm}%</strong>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={rubricComm}
                      onChange={(e) => setRubricComm(Number(e.target.value))}
                      style={{ width: '100%', accentColor: '#0891b2', cursor: 'pointer' }}
                    />
                  </div>

                  {/* Rubric 3 */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '6px' }}>
                      <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>
                        3. Lab Discipline &amp; Attendance (20%)
                      </span>
                      <strong style={{ color: '#10b981' }}>{rubricDisc}%</strong>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={rubricDisc}
                      onChange={(e) => setRubricDisc(Number(e.target.value))}
                      style={{ width: '100%', accentColor: '#10b981', cursor: 'pointer' }}
                    />
                  </div>

                  {/* Rubric 4 */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '6px' }}>
                      <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>
                        4. Classroom Participation &amp; Inquiry (15%)
                      </span>
                      <strong style={{ color: '#7c3aed' }}>{rubricPart}%</strong>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={rubricPart}
                      onChange={(e) => setRubricPart(Number(e.target.value))}
                      style={{ width: '100%', accentColor: '#7c3aed', cursor: 'pointer' }}
                    />
                  </div>

                  {/* Rubric 5 */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '6px' }}>
                      <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>
                        5. Minor Project Leadership &amp; Viva (20%)
                      </span>
                      <strong style={{ color: '#d97706' }}>{rubricProj}%</strong>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={rubricProj}
                      onChange={(e) => setRubricProj(Number(e.target.value))}
                      style={{ width: '100%', accentColor: '#d97706', cursor: 'pointer' }}
                    />
                  </div>

                </div>

                {/* Remarks Textarea */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: '600', color: 'var(--text-main)', marginBottom: '6px' }}>
                    Faculty Evaluation Remarks &amp; Mentorship Note
                  </label>
                  <textarea
                    rows="3"
                    value={evalRemarks}
                    onChange={(e) => setEvalRemarks(e.target.value)}
                    placeholder="Enter qualitative observation..."
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-main)',
                      fontSize: '0.84rem',
                      fontFamily: 'inherit',
                      resize: 'vertical'
                    }}
                  />
                </div>

                {/* Drawer Footer Action Buttons */}
                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setEvalDrawerOpen(false)}
                    className="butter-btn butter-btn-secondary"
                    style={{ flex: 1, padding: '10px', fontSize: '0.86rem', cursor: 'pointer' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="butter-btn butter-btn-primary hover-lift"
                    style={{ flex: 2, padding: '10px', fontSize: '0.86rem', cursor: 'pointer' }}
                  >
                    {evalSaved ? '✓ Submitted!' : 'Commit Evaluation'}
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

      {/* ===================== ADD STUDENT MODAL ===================== */}
      {addStudentModalOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={() => setAddStudentModalOpen(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(3px)' }} />
          <div style={{ position: 'relative', width: '480px', maxWidth: '92vw', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border-subtle)', boxShadow: 'var(--card-shadow)', padding: '24px', zIndex: 121 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Plus size={18} color="#10b981" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>Enroll New Student</h3>
              </div>
              <button onClick={() => setAddStudentModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
            </div>

            <form onSubmit={handleAddStudentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Suman Sen"
                  value={newStudentForm.name}
                  onChange={(e) => setNewStudentForm({ ...newStudentForm, name: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-main)', fontSize: '0.84rem' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>Roll Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 18771025008"
                    value={newStudentForm.roll}
                    onChange={(e) => setNewStudentForm({ ...newStudentForm, roll: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-main)', fontSize: '0.84rem' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>Department</label>
                  <select
                    value={newStudentForm.dept}
                    onChange={(e) => setNewStudentForm({ ...newStudentForm, dept: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-main)', fontSize: '0.84rem' }}
                  >
                    <option value="MCA">MCA</option>
                    <option value="CSE">CSE</option>
                    <option value="IT">IT</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>Assigned Faculty Mentor</label>
                <input
                  type="text"
                  value={newStudentForm.mentor}
                  onChange={(e) => setNewStudentForm({ ...newStudentForm, mentor: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-main)', fontSize: '0.84rem' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={() => setAddStudentModalOpen(false)} className="butter-btn butter-btn-secondary" style={{ flex: 1, padding: '8px' }}>Cancel</button>
                <button type="submit" className="butter-btn butter-btn-primary" style={{ flex: 2, padding: '8px' }}>Register Student</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================== UPLOAD MARKS MODAL ===================== */}
      {uploadMarksModalOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={() => setUploadMarksModalOpen(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(3px)' }} />
          <div style={{ position: 'relative', width: '500px', maxWidth: '92vw', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border-subtle)', boxShadow: 'var(--card-shadow)', padding: '24px', zIndex: 121 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Upload size={18} color="#0891b2" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>Upload Subject Marksheet</h3>
              </div>
              <button onClick={() => setUploadMarksModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={18} /></button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>Subject</label>
                  <select style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-main)', fontSize: '0.84rem' }}>
                    <option>MCAN301 - Advanced Algorithms</option>
                    <option>MCAN302 - Machine Learning</option>
                    <option>MCAN303 - Cloud Architecture</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>Assessment Type</label>
                  <select style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-main)', fontSize: '0.84rem' }}>
                    <option>Internal Assessment (40 Marks)</option>
                    <option>Mid-Term Exam (30 Marks)</option>
                    <option>Practical Lab Viva (20 Marks)</option>
                  </select>
                </div>
              </div>

              {/* Drag and Drop Box */}
              <div style={{
                padding: '28px',
                borderRadius: '12px',
                border: '2px dashed var(--border-subtle)',
                background: 'var(--bg-surface)',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}>
                <FileText size={28} color="#4f46e5" />
                <strong style={{ fontSize: '0.88rem', color: 'var(--text-main)' }}>Click to select CSV or Excel sheet</strong>
                <small style={{ color: 'var(--text-subtle)', fontSize: '0.76rem' }}>Required format: RollNo, StudentName, Marks (0-100)</small>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="button" onClick={() => setUploadMarksModalOpen(false)} className="butter-btn butter-btn-secondary" style={{ flex: 1, padding: '8px' }}>Cancel</button>
                <button
                  type="button"
                  onClick={() => {
                    setUploadMarksModalOpen(false);
                    setBulkActionSuccess('Marks spreadsheet parsed and 58 student scores recalculated.');
                    setTimeout(() => setBulkActionSuccess(''), 3500);
                  }}
                  className="butter-btn butter-btn-primary"
                  style={{ flex: 2, padding: '8px' }}
                >
                  Parse &amp; Import Marks
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
