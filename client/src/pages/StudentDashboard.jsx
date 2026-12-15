import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import FaceAnalysisWidget from '../components/FaceAnalysisWidget';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { api } from '../services/api';
import {
  loadStoredCohort,
  loadStoredIotLogs,
  appendStoredIotLog,
  upsertStoredStudent,
  computeMentalIoTScore,
  computeTotalPotentiality,
  deriveMentalStateLabel
} from '../utils/potentiality';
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
  ChevronLeft,
  Folder,
  HelpCircle,
  CheckSquare,
  ShieldCheck,
  LayoutGrid,
  ClipboardCheck,
  AlertTriangle
} from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedSubjectId, setSelectedSubjectId] = useState('ai');
  const [subjectSubTab, setSubjectSubTab] = useState('overview');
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

  const rawName = user?.name || '';
  const isPersonal = /saikat|bera/i.test(rawName);

  const studentName = (!rawName || isPersonal) ? 'Aarav Sharma' : rawName;
  const rawStudentId = user?.studentId || '';
  const studentId = (!rawStudentId || rawStudentId === '34554565' || isPersonal) ? 'STU-2024-042' : rawStudentId;
  const dept = user?.department || 'MCA';
  const session = user?.session || '2024-2026';
  const rawEmail = user?.email || '';
  const studentEmail = (!rawEmail || /saikat/i.test(rawEmail)) ? 'aarav.sharma@potentia.edu' : rawEmail;

  // Extended profile data (demo)
  const profile = {
    fullName: studentName.toUpperCase(),
    rollNumber: 'MCA-2024-033',
    studentIdNum: '2518720042',
    stream: dept,
    gender: 'Male',
    dateOfBirth: '15 Aug 2002',
    bloodGroup: 'O+',
    mobile: '+91 98765 43210',
    email: studentEmail,
    address: 'Salt Lake Sector V, Kolkata, West Bengal',
    profilePhoto: (user?.profilePhoto && !/saikat/i.test(user.profilePhoto)) ? user.profilePhoto : null
  };

  const guardian = {
    father: { name: 'RAJESH SHARMA', mobile: '+91 98765 00011', email: 'parent.guardian@potentia.edu' },
    mother: { name: 'SUNITA SHARMA', mobile: '+91 98765 00012', email: 'mother.guardian@potentia.edu' }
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

  const subjectsList = [
    {
      id: 'ai',
      name: 'Artificial Intelligence',
      code: 'MCAN302',
      type: 'Theory',
      semester: '3rd semester',
      session: '2026-27 Odd',
      classGroup: 'MCA: All',
      faculty: 'SUDIP BARIK',
      attendancePercent: 14,
      attendancePeriods: '6 of 42 periods',
      targetPeriodsMsg: 'Attend the next 102 periods to get back to 75%.',
      syllabusPercent: 98,
      syllabusTopics: '40 of 41 topics taught so far',
      assignmentScore: '—',
      assignmentSub: 'nothing graded yet',
      quizScore: '93%',
      quizSub: '14 of 15 marks · 1 result out',
      notesDownloaded: '—',
      notesSub: 'none posted yet',
      questionBankPercent: 0,
      questionBankSub: '0 of 5 sets',
      classesHeld: 21,
      classesPeriods: '42 periods · last on 06 Nov 2026',
      assignmentsDue: 0,
      assignmentsDueSub: 'nothing to submit',
      quizzesCount: 0,
      quizzesSub: '1 result out',
      unopenedFiles: 5,
      unopenedLocation: '5 in Question Banks'
    },
    {
      id: 'algo',
      name: 'Advanced Algorithms & DSA',
      code: 'MCAN301',
      type: 'Theory & Lab',
      semester: '3rd semester',
      session: '2026-27 Odd',
      classGroup: 'MCA: All',
      faculty: 'ARIPRA BISWAS',
      attendancePercent: 92,
      attendancePeriods: '38 of 42 periods',
      targetPeriodsMsg: 'Well above the 75% requirement.',
      syllabusPercent: 95,
      syllabusTopics: '39 of 41 topics taught so far',
      assignmentScore: '96%',
      assignmentSub: '3 graded assignments',
      quizScore: '90%',
      quizSub: '18 of 20 marks · 2 results out',
      notesDownloaded: '100%',
      notesSub: '8 files downloaded',
      questionBankPercent: 80,
      questionBankSub: '4 of 5 sets',
      classesHeld: 21,
      classesPeriods: '42 periods · last on 08 Nov 2026',
      assignmentsDue: 1,
      assignmentsDueSub: 'due by 28 Nov 2026',
      quizzesCount: 1,
      quizzesSub: 'scheduled for Dec 02',
      unopenedFiles: 1,
      unopenedLocation: '1 in Notes'
    },
    {
      id: 'cloud',
      name: 'Cloud Computing Architecture',
      code: 'MCAN303',
      type: 'Theory',
      semester: '3rd semester',
      session: '2026-27 Odd',
      classGroup: 'MCA: All',
      faculty: 'M. CHATTERJEE',
      attendancePercent: 85,
      attendancePeriods: '36 of 42 periods',
      targetPeriodsMsg: 'Target 75% maintained.',
      syllabusPercent: 88,
      syllabusTopics: '36 of 41 topics taught so far',
      assignmentScore: '89%',
      assignmentSub: '2 graded assignments',
      quizScore: '87%',
      quizSub: '13 of 15 marks · 1 result out',
      notesDownloaded: '75%',
      notesSub: '6 files downloaded',
      questionBankPercent: 60,
      questionBankSub: '3 of 5 sets',
      classesHeld: 21,
      classesPeriods: '42 periods · last on 05 Nov 2026',
      assignmentsDue: 0,
      assignmentsDueSub: 'nothing to submit',
      quizzesCount: 0,
      quizzesSub: 'all caught up',
      unopenedFiles: 2,
      unopenedLocation: '2 in Question Banks'
    },
    {
      id: 'fullstack',
      name: 'Full-Stack Web Development',
      code: 'MCAN304',
      type: 'Practical / Lab',
      semester: '3rd semester',
      session: '2026-27 Odd',
      classGroup: 'MCA: All',
      faculty: 'DR. P. DAS',
      attendancePercent: 95,
      attendancePeriods: '40 of 42 periods',
      targetPeriodsMsg: 'Exemplary lab participation.',
      syllabusPercent: 100,
      syllabusTopics: '41 of 41 topics taught so far',
      assignmentScore: '98%',
      assignmentSub: '4 projects evaluated',
      quizScore: '95%',
      quizSub: '19 of 20 marks · 2 results out',
      notesDownloaded: '100%',
      notesSub: '12 resources cached',
      questionBankPercent: 100,
      questionBankSub: '5 of 5 sets completed',
      classesHeld: 21,
      classesPeriods: '42 periods · last on 07 Nov 2026',
      assignmentsDue: 1,
      assignmentsDueSub: 'project demo submission',
      quizzesCount: 0,
      quizzesSub: 'completed',
      unopenedFiles: 0,
      unopenedLocation: 'All files reviewed'
    }
  ];

  const curSubject = subjectsList.find(s => s.id === selectedSubjectId) || subjectsList[0];

  // Map demo portal profile to cohort record ST1001 if using default demo ID
  const telemetryId = studentId === 'STU-2024-042' ? 'ST1001' : studentId;

  const initialCohortStudent = (() => {
    const list = loadStoredCohort();
    return list.find((s) => s.id === telemetryId) || list[0];
  })();

  const [academicScore, setAcademicScore] = useState(initialCohortStudent?.acad ?? 88);
  const [iotScore, setIotScore] = useState(initialCohortStudent?.iot ?? 82.2);
  const [facultyScore, setFacultyScore] = useState(initialCohortStudent?.eval ?? 90);
  const [mentalMetrics, setMentalMetrics] = useState(
    initialCohortStudent?.mentalHealthMetrics || {
      attentionFocus: 84,
      stressResilience: 82,
      iotLabPresence: 82,
      workstationActivity: 80,
      dominantEmotion: 'happy',
      mentalState: 'Balanced'
    }
  );
  const [iotLogs, setIotLogs] = useState(() => loadStoredIotLogs());
  const [iotPingNotice, setIotPingNotice] = useState('');

  useEffect(() => {
    api.getStudentMentalIot(telemetryId)
      .then((res) => {
        if (res?.student) {
          setAcademicScore(res.student.acad);
          setIotScore(res.student.iot);
          setFacultyScore(res.student.eval);
          if (res.student.mentalHealthMetrics) {
            setMentalMetrics(res.student.mentalHealthMetrics);
          }
          upsertStoredStudent(res.student);
        }
        if (Array.isArray(res?.iotLogs) && res.iotLogs.length > 0) {
          setIotLogs(res.iotLogs);
        }
      })
      .catch(() => { /* offline fallback uses localStorage cohort */ });
  }, [telemetryId]);

  const potentialityScore = (academicScore * 0.4 + iotScore * 0.3 + facultyScore * 0.3).toFixed(1);

  const handleSimulateStudentIotPing = async () => {
    const nextFocus = Math.min(98, (mentalMetrics.attentionFocus ?? 82) + 3);
    const nextPresence = Math.min(99, (mentalMetrics.iotLabPresence ?? 84) + 3);
    const nextResilience = Math.min(98, (mentalMetrics.stressResilience ?? 82) + 2);
    const nextActivity = Math.min(98, (mentalMetrics.workstationActivity ?? 80) + 3);

    const payload = {
      studentId: telemetryId,
      deviceId: 'NodeMCU-ESP32 #04',
      location: 'MCA Lab 302 - Seat B12',
      sessionType: 'lab_session',
      attentionScore: nextFocus,
      activityScore: nextActivity,
      mentalFocusScore: nextFocus,
      stressResilience: nextResilience,
      iotLabPresence: nextPresence,
      dominantEmotion: mentalMetrics.dominantEmotion || 'happy'
    };

    try {
      const res = await api.recordIoTPing(payload);
      if (res?.student) {
        setIotScore(res.student.iot);
        setMentalMetrics(res.student.mentalHealthMetrics);
        upsertStoredStudent(res.student);
      }
      if (res?.iotLog) {
        setIotLogs((prev) => [res.iotLog, ...prev].slice(0, 15));
      }
      setIotPingNotice(`ESP32 + RFID telemetry synced to MongoDB (Mental & IoT: ${res?.student?.iot ?? iotScore}%).`);
    } catch {
      const nextIot = computeMentalIoTScore({
        attentionFocus: nextFocus,
        stressResilience: nextResilience,
        iotLabPresence: nextPresence,
        workstationActivity: nextActivity
      });
      const nextState = deriveMentalStateLabel(nextIot, 'Low');
      const nextMetrics = {
        ...mentalMetrics,
        attentionFocus: nextFocus,
        stressResilience: nextResilience,
        iotLabPresence: nextPresence,
        workstationActivity: nextActivity,
        mentalState: nextState
      };
      setIotScore(nextIot);
      setMentalMetrics(nextMetrics);
      const totals = computeTotalPotentiality(academicScore, nextIot, facultyScore);
      upsertStoredStudent({
        ...(initialCohortStudent || { id: telemetryId, name: studentName }),
        id: telemetryId,
        acad: totals.acad,
        iot: totals.iot,
        eval: totals.eval,
        total: totals.total,
        status: totals.status,
        mentalHealthMetrics: nextMetrics
      });
      setIotLogs(appendStoredIotLog({
        ...payload,
        mentalPotentialityScore: nextIot,
        stressLevel: 'Low',
        status: 'Online',
        createdAt: new Date().toISOString()
      }));
      setIotPingNotice(`ESP32 + RFID lab ping recorded locally (Mental & IoT: ${nextIot}%).`);
    }
    setTimeout(() => setIotPingNotice(''), 3500);
  };

  return (
    <div className="app-shell">
      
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

      <div className="app-main">
        
        {/* Topbar */}
        <header style={{
          padding: '14px 24px',
          borderBottom: '1px solid var(--border-subtle)',
          background: isDark ? 'rgba(8, 13, 26, 0.78)' : 'rgba(255, 255, 255, 0.78)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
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
          background: isDark ? 'rgba(8, 13, 26, 0.56)' : 'rgba(255, 255, 255, 0.64)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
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
                  <span style={{ fontSize: '0.82rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Mental Potentiality &amp; IoT</span>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', margin: '4px 0 12px' }}>
                    <span style={{ fontSize: '2rem', fontWeight: '800', color: '#0891b2' }}>{iotScore}%</span>
                    <span className="butter-badge butter-badge-emerald" style={{ fontSize: '0.72rem', padding: '2px 9px' }}>
                      {mentalMetrics.mentalState || 'Balanced'}
                    </span>
                  </div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: `${iotScore}%`, background: 'linear-gradient(90deg, #0891b2, #2563eb)' }}></div></div>
                  <small style={{ color: '#64748b', fontSize: '0.78rem', display: 'block', marginTop: '10px' }}>
                    Focus {mentalMetrics.attentionFocus}% · Resilience {mentalMetrics.stressResilience}% · Lab RFID {mentalMetrics.iotLabPresence}%
                  </small>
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
              {selectedSubjectId ? (
                /* --- SUBJECT DETAIL PORTAL (Full Border Unified Layout) --- */
                <div
                  className="butter-card"
                  style={{
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '20px',
                    padding: '24px 28px',
                    background: 'var(--bg-card)',
                    boxShadow: 'var(--card-shadow)',
                    width: '100%',
                    boxSizing: 'border-box',
                    marginBottom: '28px'
                  }}
                >
                  {/* Top Subject Header Area */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
                      <button
                        onClick={() => setSelectedSubjectId(null)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: '#3b82f6',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '0.88rem',
                          fontWeight: '600',
                          padding: '4px 0'
                        }}
                      >
                        <ChevronLeft size={18} /> My Classes
                      </button>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>Switch Subject:</span>
                        <select
                          value={curSubject.id}
                          onChange={(e) => setSelectedSubjectId(e.target.value)}
                          style={{
                            background: 'var(--bg-surface)',
                            color: 'var(--text-main)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: '8px',
                            padding: '5px 12px',
                            fontSize: '0.82rem',
                            cursor: 'pointer'
                          }}
                        >
                          {subjectsList.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name} ({s.code})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
                      <h2 style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                        {curSubject.name}
                      </h2>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: '600',
                          padding: '3px 9px',
                          borderRadius: '6px',
                          background: 'rgba(59, 130, 246, 0.15)',
                          color: '#60a5fa',
                          border: '1px solid rgba(59, 130, 246, 0.3)'
                        }}
                      >
                        {curSubject.type}
                      </span>
                    </div>

                    <p style={{ color: 'var(--text-subtle)', fontSize: '0.84rem', margin: '0 0 4px' }}>
                      {curSubject.code} · MCA MCA · {curSubject.semester} · {curSubject.session} · {curSubject.classGroup}
                    </p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', margin: 0 }}>
                      taught by <strong style={{ color: 'var(--text-main)' }}>{curSubject.faculty}</strong>
                    </p>
                  </div>

                  {/* Clean Horizontal Border Divider */}
                  <div style={{ height: '1px', background: 'var(--border-subtle)', margin: '20px 0 24px' }} />

                  {/* Two-Column Subject Layout */}
                  <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', flexWrap: 'wrap', width: '100%' }}>
                    
                    {/* Left Sub-Sidebar Menu */}
                    <div
                      style={{
                        width: '220px',
                        minWidth: '200px',
                        flexShrink: 0,
                        padding: '16px',
                        borderRadius: '16px',
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px'
                      }}
                    >
                      {/* Overview Active Button */}
                      <button
                        onClick={() => setSubjectSubTab('overview')}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '10px 14px',
                          borderRadius: '10px',
                          border: 'none',
                          background: subjectSubTab === 'overview' ? '#2563eb' : 'transparent',
                          color: subjectSubTab === 'overview' ? '#ffffff' : 'var(--text-main)',
                          fontWeight: '700',
                          fontSize: '0.88rem',
                          cursor: 'pointer',
                          textAlign: 'left',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <LayoutGrid size={17} />
                        <span>Overview</span>
                      </button>

                      {/* LEARNING Category */}
                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.7px', color: 'var(--text-subtle)', textTransform: 'uppercase', padding: '0 10px 8px' }}>
                          LEARNING
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          {[
                            { key: 'syllabus', label: 'Syllabus', icon: BookOpen },
                            { key: 'schedule', label: 'Topic Wise Delivery Schedule', icon: Calendar },
                            { key: 'resources', label: 'Learning Resources', icon: Folder },
                            { key: 'questionbank', label: 'Question Banks', icon: HelpCircle },
                            { key: 'forum', label: 'Discussion Forum', icon: MessageSquare }
                          ].map((item) => {
                            const IconComponent = item.icon;
                            const isActive = subjectSubTab === item.key;
                            return (
                              <button
                                key={item.key}
                                onClick={() => setSubjectSubTab(item.key)}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '10px',
                                  padding: '8px 12px',
                                  borderRadius: '8px',
                                  border: 'none',
                                  background: isActive ? 'rgba(37, 99, 235, 0.15)' : 'transparent',
                                  color: isActive ? '#3b82f6' : 'var(--text-muted)',
                                  fontWeight: isActive ? '600' : '500',
                                  fontSize: '0.83rem',
                                  cursor: 'pointer',
                                  textAlign: 'left',
                                  transition: 'all 0.15s ease'
                                }}
                              >
                                <IconComponent size={15} />
                                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* ASSESSMENT Category */}
                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.7px', color: 'var(--text-subtle)', textTransform: 'uppercase', padding: '0 10px 8px' }}>
                          ASSESSMENT
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          {[
                            { key: 'assignments', label: 'Assignments', icon: CheckSquare },
                            { key: 'quizzes', label: 'Quizzes', icon: HelpCircle },
                            { key: 'proctored', label: 'Proctored Tests', icon: ShieldCheck },
                            { key: 'exams', label: 'Exams Performance', icon: BarChart3 }
                          ].map((item) => {
                            const IconComponent = item.icon;
                            const isActive = subjectSubTab === item.key;
                            return (
                              <button
                                key={item.key}
                                onClick={() => setSubjectSubTab(item.key)}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '10px',
                                  padding: '8px 12px',
                                  borderRadius: '8px',
                                  border: 'none',
                                  background: isActive ? 'rgba(37, 99, 235, 0.15)' : 'transparent',
                                  color: isActive ? '#3b82f6' : 'var(--text-muted)',
                                  fontWeight: isActive ? '600' : '500',
                                  fontSize: '0.83rem',
                                  cursor: 'pointer',
                                  textAlign: 'left',
                                  transition: 'all 0.15s ease'
                                }}
                              >
                                <IconComponent size={15} />
                                <span>{item.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* ME Category */}
                      <div>
                        <div style={{ fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.7px', color: 'var(--text-subtle)', textTransform: 'uppercase', padding: '0 10px 8px' }}>
                          ME
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          {[
                            { key: 'myattendance', label: 'My Attendance', icon: ClipboardCheck }
                          ].map((item) => {
                            const IconComponent = item.icon;
                            const isActive = subjectSubTab === item.key;
                            return (
                              <button
                                key={item.key}
                                onClick={() => setSubjectSubTab(item.key)}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '10px',
                                  padding: '8px 12px',
                                  borderRadius: '8px',
                                  border: 'none',
                                  background: isActive ? 'rgba(37, 99, 235, 0.15)' : 'transparent',
                                  color: isActive ? '#3b82f6' : 'var(--text-muted)',
                                  fontWeight: isActive ? '600' : '500',
                                  fontSize: '0.83rem',
                                  cursor: 'pointer',
                                  textAlign: 'left',
                                  transition: 'all 0.15s ease'
                                }}
                              >
                                <IconComponent size={15} />
                                <span>{item.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Right Subject Portal Details */}
                    <div style={{ flex: '1 1 640px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      {subjectSubTab === 'overview' ? (
                        <>
                          {/* Top Metrics Card: Circular Attendance Gauge + Full-Width 2-Column Progress Gauges */}
                          <div
                            style={{
                              padding: '24px',
                              borderRadius: '16px',
                              background: 'var(--bg-surface)',
                              border: '1px solid var(--border-subtle)',
                              display: 'flex',
                              gap: '24px',
                              alignItems: 'center',
                              flexWrap: 'wrap'
                            }}
                          >
                            {/* Left Circular Attendance Gauge */}
                            <div style={{ width: '170px', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                              <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg width="120" height="120" viewBox="0 0 120 120">
                                  <circle
                                    cx="60"
                                    cy="60"
                                    r="46"
                                    fill="none"
                                    stroke="var(--border-subtle)"
                                    strokeWidth="8"
                                  />
                                  <circle
                                    cx="60"
                                    cy="60"
                                    r="46"
                                    fill="none"
                                    stroke={curSubject.attendancePercent < 75 ? '#f43f5e' : '#10b981'}
                                    strokeWidth="8"
                                    strokeDasharray={2 * Math.PI * 46}
                                    strokeDashoffset={2 * Math.PI * 46 * (1 - curSubject.attendancePercent / 100)}
                                    strokeLinecap="round"
                                    transform="rotate(-90 60 60)"
                                    style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                                  />
                                </svg>
                                <div
                                  style={{
                                    position: 'absolute',
                                    fontWeight: '800',
                                    fontSize: '1.45rem',
                                    color: curSubject.attendancePercent < 75 ? '#f43f5e' : 'var(--text-main)'
                                  }}
                                >
                                  {curSubject.attendancePercent}%
                                </div>
                              </div>

                              <strong style={{ fontSize: '0.98rem', color: 'var(--text-main)', marginTop: '12px' }}>
                                My attendance
                              </strong>
                              <p style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', margin: '4px 0 0', lineHeight: 1.4 }}>
                                {curSubject.attendancePeriods}.{' '}
                                <span style={{ color: curSubject.attendancePercent < 75 ? '#f43f5e' : '#10b981', fontWeight: '500' }}>
                                  {curSubject.targetPeriodsMsg}
                                </span>
                              </p>
                            </div>

                            {/* Right 2-Column Metrics (Syllabus & Scores) */}
                            <div style={{ flex: '1 1 380px', minWidth: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px 28px' }}>
                              
                              {/* Column 1: Attendance, Assignment, Notes */}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                                {/* Metric: Attendance */}
                                <div>
                                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '6px' }}>
                                    <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>Attendance</span>
                                    <span style={{ color: curSubject.attendancePercent < 75 ? '#f43f5e' : '#10b981', fontWeight: '700' }}>
                                      {curSubject.attendancePercent}%
                                    </span>
                                  </div>
                                  <div style={{ position: 'relative', height: '5px', background: 'var(--border-subtle)', borderRadius: '4px' }}>
                                    <div
                                      style={{
                                        width: `${curSubject.attendancePercent}%`,
                                        height: '100%',
                                        background: curSubject.attendancePercent < 75 ? '#f43f5e' : '#10b981',
                                        borderRadius: '4px'
                                      }}
                                    />
                                    {/* Target 75% tick marker */}
                                    <div
                                      style={{
                                        position: 'absolute',
                                        left: '75%',
                                        top: '-4px',
                                        bottom: '-4px',
                                        width: '2px',
                                        background: 'var(--text-muted)'
                                      }}
                                      title="Target 75%"
                                    />
                                  </div>
                                  <small style={{ color: 'var(--text-muted)', fontSize: '0.74rem', display: 'block', marginTop: '5px' }}>
                                    {curSubject.attendancePeriods} · target 75%
                                  </small>
                                </div>

                                {/* Metric: Assignment score */}
                                <div>
                                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '4px' }}>
                                    <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>Assignment score</span>
                                    <span style={{ color: 'var(--text-muted)', fontWeight: '600' }}>{curSubject.assignmentScore}</span>
                                  </div>
                                  <small style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>
                                    {curSubject.assignmentSub}
                                  </small>
                                </div>

                                {/* Metric: Notes downloaded */}
                                <div>
                                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '4px' }}>
                                    <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>Notes downloaded</span>
                                    <span style={{ color: 'var(--text-muted)', fontWeight: '600' }}>{curSubject.notesDownloaded}</span>
                                  </div>
                                  <small style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>
                                    {curSubject.notesSub}
                                  </small>
                                </div>
                              </div>

                              {/* Column 2: Syllabus delivered, Quiz score, Question bank */}
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                                {/* Metric: Syllabus delivered */}
                                <div>
                                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '6px' }}>
                                    <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>Syllabus delivered</span>
                                    <span style={{ color: '#3b82f6', fontWeight: '700' }}>{curSubject.syllabusPercent}%</span>
                                  </div>
                                  <div style={{ height: '5px', background: 'var(--border-subtle)', borderRadius: '4px' }}>
                                    <div
                                      style={{
                                        width: `${curSubject.syllabusPercent}%`,
                                        height: '100%',
                                        background: '#3b82f6',
                                        borderRadius: '4px'
                                      }}
                                    />
                                  </div>
                                  <small style={{ color: 'var(--text-muted)', fontSize: '0.74rem', display: 'block', marginTop: '5px' }}>
                                    {curSubject.syllabusTopics}
                                  </small>
                                </div>

                                {/* Metric: Quiz score */}
                                <div>
                                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '6px' }}>
                                    <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>Quiz score</span>
                                    <span style={{ color: '#3b82f6', fontWeight: '700' }}>{curSubject.quizScore}</span>
                                  </div>
                                  <div style={{ height: '5px', background: 'var(--border-subtle)', borderRadius: '4px' }}>
                                    <div
                                      style={{
                                        width: '93%',
                                        height: '100%',
                                        background: '#3b82f6',
                                        borderRadius: '4px'
                                      }}
                                    />
                                  </div>
                                  <small style={{ color: 'var(--text-muted)', fontSize: '0.74rem', display: 'block', marginTop: '5px' }}>
                                    {curSubject.quizSub}
                                  </small>
                                </div>

                                {/* Metric: Question bank downloaded */}
                                <div>
                                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '6px' }}>
                                    <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>Question bank downloaded</span>
                                    <span style={{ color: 'var(--text-muted)', fontWeight: '600' }}>{curSubject.questionBankPercent}%</span>
                                  </div>
                                  <div style={{ height: '5px', background: 'var(--border-subtle)', borderRadius: '4px' }}>
                                    <div
                                      style={{
                                        width: `${curSubject.questionBankPercent}%`,
                                        height: '100%',
                                        background: '#3b82f6',
                                        borderRadius: '4px'
                                      }}
                                    />
                                  </div>
                                  <small style={{ color: 'var(--text-muted)', fontSize: '0.74rem', display: 'block', marginTop: '5px' }}>
                                    {curSubject.questionBankSub}
                                  </small>
                                </div>
                              </div>

                            </div>
                          </div>

                          {/* 4 KPI Cards Grid */}
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px' }}>
                            {/* Card 1: Classes Held */}
                            <div style={{ padding: '18px 20px', borderRadius: '14px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                              <span style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                                CLASSES HELD
                              </span>
                              <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)', margin: '4px 0 2px' }}>
                                {curSubject.classesHeld}
                              </div>
                              <small style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>
                                {curSubject.classesPeriods}
                              </small>
                            </div>

                            {/* Card 2: My Attendance (Highlighted with coral outline) */}
                            <div
                              style={{
                                padding: '18px 20px',
                                borderRadius: '14px',
                                border: curSubject.attendancePercent < 75 ? '1px solid rgba(244, 63, 94, 0.45)' : '1px solid rgba(16, 185, 129, 0.45)',
                                background: curSubject.attendancePercent < 75 ? 'rgba(244, 63, 94, 0.04)' : 'rgba(16, 185, 129, 0.04)'
                              }}
                            >
                              <span style={{ fontSize: '0.72rem', color: curSubject.attendancePercent < 75 ? '#f43f5e' : '#10b981', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                                MY ATTENDANCE
                              </span>
                              <div style={{ fontSize: '1.75rem', fontWeight: '800', color: curSubject.attendancePercent < 75 ? '#f43f5e' : '#10b981', margin: '4px 0 2px' }}>
                                {curSubject.attendancePercent}%
                              </div>
                              <small style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>
                                {curSubject.attendancePeriods}
                              </small>
                            </div>

                            {/* Card 3: Assignments Due */}
                            <div style={{ padding: '18px 20px', borderRadius: '14px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                              <span style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                                ASSIGNMENTS DUE
                              </span>
                              <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)', margin: '4px 0 2px' }}>
                                {curSubject.assignmentsDue}
                              </div>
                              <small style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>
                                {curSubject.assignmentsDueSub}
                              </small>
                            </div>

                            {/* Card 4: Quizzes */}
                            <div style={{ padding: '18px 20px', borderRadius: '14px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                              <span style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                                QUIZZES
                              </span>
                              <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-main)', margin: '4px 0 2px' }}>
                                {curSubject.quizzesCount}
                              </div>
                              <small style={{ color: 'var(--text-muted)', fontSize: '0.74rem' }}>
                                {curSubject.quizzesSub}
                              </small>
                            </div>
                          </div>

                          {/* WHAT'S NEXT Section */}
                          <div style={{ padding: '22px 24px', borderRadius: '16px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                            <div style={{ marginBottom: '14px' }}>
                              <span style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                                WHAT&apos;S NEXT
                              </span>
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                                Things to do in this class, most urgent first
                              </div>
                            </div>

                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '16px 20px',
                                borderRadius: '12px',
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border-subtle)',
                                flexWrap: 'wrap',
                                gap: '12px'
                              }}
                            >
                              <div>
                                <strong style={{ fontSize: '0.92rem', color: 'var(--text-main)', display: 'block', marginBottom: '2px' }}>
                                  {curSubject.unopenedFiles} files you haven&apos;t opened
                                </strong>
                                <small style={{ color: 'var(--text-subtle)', fontSize: '0.78rem' }}>
                                  {curSubject.unopenedLocation}
                                </small>
                              </div>

                              <button
                                onClick={() => setSubjectSubTab('questionbank')}
                                style={{
                                  padding: '8px 18px',
                                  borderRadius: '8px',
                                  background: 'transparent',
                                  border: '1px solid var(--border-subtle)',
                                  color: 'var(--text-main)',
                                  fontSize: '0.84rem',
                                  fontWeight: '600',
                                  cursor: 'pointer',
                                  transition: 'all 0.15s ease'
                                }}
                              >
                                Open notes
                              </button>
                            </div>
                          </div>
                        </>
                      ) : subjectSubTab === 'syllabus' ? (
                        /* Dedicated Comprehensive Syllabus View */
                        <div style={{ padding: '28px', borderRadius: '16px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
                            <div>
                              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#3b82f6', fontSize: '0.78rem', fontWeight: '700', marginBottom: '4px' }}>
                                <BookOpen size={15} />
                                <span>Official Curriculum Roadmap • {curSubject.semester}</span>
                              </div>
                              <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                                Syllabus &amp; Lecture Delivery Schedule
                              </h3>
                              <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', margin: '4px 0 0' }}>
                                {curSubject.name} ({curSubject.code}) • Faculty In-Charge: <strong>{curSubject.faculty}</strong>
                              </p>
                            </div>

                            <button
                              onClick={() => setSubjectSubTab('overview')}
                              style={{
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border-subtle)',
                                color: '#3b82f6',
                                borderRadius: '8px',
                                padding: '6px 14px',
                                fontSize: '0.8rem',
                                fontWeight: '600',
                                cursor: 'pointer'
                              }}
                            >
                              ← Back to Overview
                            </button>
                          </div>

                          {/* Syllabus Coverage Summary Banner */}
                          <div style={{ padding: '18px 20px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.08)', border: '1px solid rgba(59, 130, 246, 0.25)', marginBottom: '24px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                              <span style={{ fontSize: '0.84rem', fontWeight: '700', color: '#3b82f6' }}>
                                Overall Syllabus Coverage
                              </span>
                              <span style={{ fontSize: '1rem', fontWeight: '800', color: '#3b82f6' }}>
                                {curSubject.syllabusPercent}% Completed
                              </span>
                            </div>
                            <div style={{ height: '7px', background: 'rgba(59, 130, 246, 0.15)', borderRadius: '4px', overflow: 'hidden' }}>
                              <div style={{ width: `${curSubject.syllabusPercent}%`, height: '100%', background: '#3b82f6', borderRadius: '4px' }} />
                            </div>
                            <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block', marginTop: '6px' }}>
                              {curSubject.syllabusTopics} (Target completed before semester-end examinations)
                            </small>
                          </div>

                          {/* Unit / Module List */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            {[
                              { unit: 'Unit 1: Introduction & Problem Solving Agents', topics: '8 of 8 topics delivered', desc: 'AI foundations, intelligent agents, uninformed & heuristic state-space search (BFS, DFS, A*, IDA*).', status: 'Completed', color: '#10b981' },
                              { unit: 'Unit 2: Adversarial Search & Constraint Satisfaction', topics: '10 of 10 topics delivered', desc: 'Minimax algorithm, Alpha-Beta pruning, game trees, CSP backtracking and constraint propagation.', status: 'Completed', color: '#10b981' },
                              { unit: 'Unit 3: Knowledge Representation & Logical Reasoning', topics: '12 of 12 topics delivered', desc: 'Propositional logic, First-order predicate calculus, resolution, forward/backward chaining, semantic nets.', status: 'Completed', color: '#10b981' },
                              { unit: 'Unit 4: Machine Learning & Probabilistic Inference', topics: '10 of 10 topics delivered', desc: 'Bayesian networks, Hidden Markov Models, decision trees, reinforcement learning paradigms.', status: 'Completed', color: '#10b981' },
                              { unit: 'Unit 5: Deep Learning, Computer Vision & AI Ethics', topics: '0 of 1 topic remaining', desc: 'Convolutional neural networks, Transformers in NLP, autonomous systems safety & ethical AI guidelines.', status: 'In Progress', color: '#f59e0b' }
                            ].map((mod, idx) => (
                              <div
                                key={idx}
                                style={{
                                  padding: '16px 20px',
                                  borderRadius: '12px',
                                  background: 'var(--bg-card)',
                                  border: '1px solid var(--border-subtle)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  flexWrap: 'wrap',
                                  gap: '12px'
                                }}
                              >
                                <div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                    <strong style={{ fontSize: '0.92rem', color: 'var(--text-main)' }}>{mod.unit}</strong>
                                    <span style={{ fontSize: '0.68rem', padding: '2px 8px', borderRadius: '4px', background: `${mod.color}15`, color: mod.color, border: `1px solid ${mod.color}35`, fontWeight: '700' }}>
                                      {mod.status}
                                    </span>
                                  </div>
                                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '0 0 4px', lineHeight: 1.4 }}>
                                    {mod.desc}
                                  </p>
                                  <small style={{ color: 'var(--text-subtle)', fontSize: '0.74rem' }}>
                                    Progress: <strong>{mod.topics}</strong>
                                  </small>
                                </div>

                                <button
                                  style={{
                                    padding: '7px 14px',
                                    borderRadius: '8px',
                                    background: 'transparent',
                                    border: '1px solid var(--border-subtle)',
                                    color: 'var(--text-main)',
                                    fontSize: '0.8rem',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                  }}
                                >
                                  View Notes
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : subjectSubTab === 'myattendance' ? (
                        /* Dedicated Comprehensive My Attendance View */
                        <div style={{ padding: '28px', borderRadius: '16px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '22px', flexWrap: 'wrap', gap: '10px' }}>
                            <div>
                              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: curSubject.attendancePercent < 75 ? '#f43f5e' : '#10b981', fontSize: '0.78rem', fontWeight: '700', marginBottom: '4px' }}>
                                <ClipboardCheck size={15} />
                                <span>Official Attendance Records • Semester 3</span>
                              </div>
                              <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                                My Attendance &amp; Lecture Presence Log
                              </h3>
                              <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', margin: '4px 0 0' }}>
                                {curSubject.name} ({curSubject.code}) • Faculty: <strong>{curSubject.faculty}</strong>
                              </p>
                            </div>

                            <button
                              onClick={() => setSubjectSubTab('overview')}
                              style={{
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border-subtle)',
                                color: '#3b82f6',
                                borderRadius: '8px',
                                padding: '6px 14px',
                                fontSize: '0.8rem',
                                fontWeight: '600',
                                cursor: 'pointer'
                              }}
                            >
                              ← Back to Overview
                            </button>
                          </div>

                          {/* Attendance KPI Summary Card */}
                          <div
                            style={{
                              padding: '24px',
                              borderRadius: '16px',
                              background: 'var(--bg-card)',
                              border: '1px solid var(--border-subtle)',
                              marginBottom: '24px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '24px',
                              flexWrap: 'wrap'
                            }}
                          >
                            {/* Circular Attendance Donut */}
                            <div style={{ width: '150px', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                              <div style={{ position: 'relative', width: '110px', height: '110px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg width="110" height="110" viewBox="0 0 110 110">
                                  <circle
                                    cx="55"
                                    cy="55"
                                    r="44"
                                    fill="none"
                                    stroke="var(--border-subtle)"
                                    strokeWidth="8"
                                  />
                                  <circle
                                    cx="55"
                                    cy="55"
                                    r="44"
                                    fill="none"
                                    stroke={curSubject.attendancePercent < 75 ? '#f43f5e' : '#10b981'}
                                    strokeWidth="8"
                                    strokeDasharray={2 * Math.PI * 44}
                                    strokeDashoffset={2 * Math.PI * 44 * (1 - curSubject.attendancePercent / 100)}
                                    strokeLinecap="round"
                                    transform="rotate(-90 55 55)"
                                    style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                                  />
                                </svg>
                                <div
                                  style={{
                                    position: 'absolute',
                                    fontWeight: '800',
                                    fontSize: '1.35rem',
                                    color: curSubject.attendancePercent < 75 ? '#f43f5e' : 'var(--text-main)'
                                  }}
                                >
                                  {curSubject.attendancePercent}%
                                </div>
                              </div>
                              <span
                                style={{
                                  marginTop: '8px',
                                  fontSize: '0.7rem',
                                  fontWeight: '700',
                                  padding: '2px 8px',
                                  borderRadius: '4px',
                                  background: curSubject.attendancePercent < 75 ? 'rgba(244, 63, 94, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                                  color: curSubject.attendancePercent < 75 ? '#f43f5e' : '#10b981',
                                  border: `1px solid ${curSubject.attendancePercent < 75 ? 'rgba(244, 63, 94, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`
                                }}
                              >
                                {curSubject.attendancePercent < 75 ? 'Shortage Alert' : 'Eligible for Exams'}
                              </span>
                            </div>

                            {/* Stat Numbers */}
                            <div style={{ flex: '1 1 320px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '14px' }}>
                              <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-subtle)', fontWeight: '700', textTransform: 'uppercase' }}>CLASSES HELD</span>
                                <div style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-main)', margin: '2px 0' }}>{curSubject.classesHeld}</div>
                                <small style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>42 total periods</small>
                              </div>

                              <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                                <span style={{ fontSize: '0.7rem', color: '#10b981', fontWeight: '700', textTransform: 'uppercase' }}>PERIODS ATTENDED</span>
                                <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#10b981', margin: '2px 0' }}>
                                  {curSubject.attendancePercent >= 75 ? '38' : '6'}
                                </div>
                                <small style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>Verified in class</small>
                              </div>

                              <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                                <span style={{ fontSize: '0.7rem', color: curSubject.attendancePercent < 75 ? '#f43f5e' : 'var(--text-subtle)', fontWeight: '700', textTransform: 'uppercase' }}>PERIODS ABSENT</span>
                                <div style={{ fontSize: '1.4rem', fontWeight: '800', color: curSubject.attendancePercent < 75 ? '#f43f5e' : 'var(--text-main)', margin: '2px 0' }}>
                                  {curSubject.attendancePercent >= 75 ? '4' : '36'}
                                </div>
                                <small style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>Leaves &amp; cuts</small>
                              </div>

                              <div style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                                <span style={{ fontSize: '0.7rem', color: '#3b82f6', fontWeight: '700', textTransform: 'uppercase' }}>EXAM ELIGIBILITY</span>
                                <div style={{ fontSize: '1.1rem', fontWeight: '800', color: curSubject.attendancePercent < 75 ? '#f43f5e' : '#10b981', margin: '4px 0 2px' }}>
                                  {curSubject.attendancePercent < 75 ? 'Shortage (<75%)' : 'Eligible (≥75%)'}
                                </div>
                                <small style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>Min rule: 75.0%</small>
                              </div>
                            </div>
                          </div>

                          {/* Attendance Advice / Projection Notice */}
                          <div
                            style={{
                              padding: '14px 18px',
                              borderRadius: '12px',
                              background: curSubject.attendancePercent < 75 ? 'rgba(244, 63, 94, 0.08)' : 'rgba(16, 185, 129, 0.08)',
                              border: `1px solid ${curSubject.attendancePercent < 75 ? 'rgba(244, 63, 94, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
                              marginBottom: '24px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              flexWrap: 'wrap',
                              gap: '10px'
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              {curSubject.attendancePercent < 75 ? (
                                <AlertTriangle size={20} color="#f43f5e" />
                              ) : (
                                <CheckCircle2 size={20} color="#10b981" />
                              )}
                              <div>
                                <strong style={{ fontSize: '0.86rem', color: 'var(--text-main)', display: 'block' }}>
                                  {curSubject.attendancePercent < 75 ? 'Attendance Shortage Warning' : 'Good Attendance Standing'}
                                </strong>
                                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                  {curSubject.targetPeriodsMsg}
                                </span>
                              </div>
                            </div>
                            <span style={{ fontSize: '0.76rem', color: 'var(--text-subtle)', fontWeight: '600' }}>
                              RFID &amp; Faculty Synced
                            </span>
                          </div>

                          {/* Period-by-Period Lecture Presence Table */}
                          <div style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
                              Class Lecture Presence Log
                            </h4>
                            <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                              Showing latest 10 periods
                            </span>
                          </div>

                          <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
                              <thead>
                                <tr style={{ background: 'var(--bg-card)', borderBottom: '1px solid var(--border-subtle)' }}>
                                  <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.75rem', textTransform: 'uppercase' }}>Date &amp; Period</th>
                                  <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.75rem', textTransform: 'uppercase' }}>Topic Delivered</th>
                                  <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.75rem', textTransform: 'uppercase' }}>Venue</th>
                                  <th style={{ textAlign: 'left', padding: '12px 14px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.75rem', textTransform: 'uppercase' }}>Verification</th>
                                  <th style={{ textAlign: 'center', padding: '12px 14px', color: 'var(--text-subtle)', fontWeight: '600', fontSize: '0.75rem', textTransform: 'uppercase' }}>Status</th>
                                </tr>
                              </thead>
                              <tbody>
                                {[
                                  { date: '06 Nov 2026', time: '10:00 AM - 11:30 AM', topic: 'Topic 40: Advanced Search Optimization & Neural Search', venue: 'Room 302', mode: 'RFID Smart Card', present: curSubject.attendancePercent >= 75 },
                                  { date: '04 Nov 2026', time: '11:45 AM - 01:15 PM', topic: 'Topic 39: Deep Probabilistic Reasoning & Markov Chains', venue: 'Lab 4 (AI Lab)', mode: 'Face Biometric', present: true },
                                  { date: '01 Nov 2026', time: '10:00 AM - 11:30 AM', topic: 'Topic 38: Hidden Markov Models & Speech Signal Prep', venue: 'Room 302', mode: 'RFID Smart Card', present: curSubject.attendancePercent >= 75 },
                                  { date: '30 Oct 2026', time: '02:00 PM - 03:30 PM', topic: 'Topic 37: Constraint Satisfaction & Arc Consistency', venue: 'Room 302', mode: 'Faculty Roll Call', present: true },
                                  { date: '28 Oct 2026', time: '10:00 AM - 11:30 AM', topic: 'Topic 36: Game Tree Pruning & Alpha-Beta Search', venue: 'Room 302', mode: 'RFID Smart Card', present: curSubject.attendancePercent >= 75 },
                                  { date: '25 Oct 2026', time: '11:45 AM - 01:15 PM', topic: 'Topic 35: Adversarial Search Games (Chess & Checkers)', venue: 'Lab 4 (AI Lab)', mode: 'Face Biometric', present: true },
                                  { date: '23 Oct 2026', time: '10:00 AM - 11:30 AM', topic: 'Topic 34: First-Order Predicate Logic Resolution', venue: 'Room 302', mode: 'RFID Smart Card', present: false },
                                  { date: '21 Oct 2026', time: '02:00 PM - 03:30 PM', topic: 'Topic 33: Knowledge Representation & Semantic Nets', venue: 'Room 302', mode: 'RFID Smart Card', present: curSubject.attendancePercent >= 75 },
                                  { date: '18 Oct 2026', time: '10:00 AM - 11:30 AM', topic: 'Topic 32: Uninformed vs Heuristic A* Traversal', venue: 'Room 302', mode: 'Faculty Roll Call', present: true },
                                  { date: '16 Oct 2026', time: '11:45 AM - 01:15 PM', topic: 'Topic 31: Introduction to Problem Solving Agents', venue: 'Lab 4 (AI Lab)', mode: 'RFID Smart Card', present: curSubject.attendancePercent >= 75 }
                                ].map((row, idx) => (
                                  <tr
                                    key={idx}
                                    style={{
                                      borderBottom: '1px solid var(--border-subtle)',
                                      background: idx % 2 === 0 ? 'var(--bg-card)' : 'transparent'
                                    }}
                                  >
                                    <td style={{ padding: '12px 14px', whiteSpace: 'nowrap' }}>
                                      <strong style={{ fontSize: '0.84rem', color: 'var(--text-main)', display: 'block' }}>{row.date}</strong>
                                      <small style={{ color: 'var(--text-subtle)', fontSize: '0.74rem' }}>{row.time}</small>
                                    </td>
                                    <td style={{ padding: '12px 14px', color: 'var(--text-main)', fontWeight: '500' }}>
                                      {row.topic}
                                    </td>
                                    <td style={{ padding: '12px 14px', color: '#0891b2', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                                      {row.venue}
                                    </td>
                                    <td style={{ padding: '12px 14px', color: 'var(--text-subtle)', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                                      {row.mode}
                                    </td>
                                    <td style={{ padding: '12px 14px', textAlign: 'center', whiteSpace: 'nowrap' }}>
                                      {row.present ? (
                                        <span style={{ fontSize: '0.72rem', fontWeight: '700', padding: '3px 10px', borderRadius: '6px', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                                          Present
                                        </span>
                                      ) : (
                                        <span style={{ fontSize: '0.72rem', fontWeight: '700', padding: '3px 10px', borderRadius: '6px', background: 'rgba(244, 63, 94, 0.15)', color: '#f43f5e', border: '1px solid rgba(244, 63, 94, 0.3)' }}>
                                          Absent
                                        </span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ) : (
                        /* Other subtabs detail view (Resources, Assignments, etc.) */
                        <div style={{ padding: '28px', borderRadius: '16px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <BookOpen size={20} color="#3b82f6" />
                              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-main)', margin: 0, textTransform: 'capitalize' }}>
                                {subjectSubTab.replace('-', ' ')}
                              </h3>
                            </div>
                            <button
                              onClick={() => setSubjectSubTab('overview')}
                              style={{
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border-subtle)',
                                color: '#3b82f6',
                                borderRadius: '8px',
                                padding: '6px 14px',
                                fontSize: '0.8rem',
                                fontWeight: '600',
                                cursor: 'pointer'
                              }}
                            >
                              ← Back to Overview
                            </button>
                          </div>
                          
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '20px' }}>
                            Viewing detailed records for <strong>{curSubject.name}</strong> ({curSubject.code}).
                          </p>

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {[
                              { title: `${curSubject.name} - Module Unit 1 & 2 Complete Lecture Deck`, type: 'PDF Document', size: '4.2 MB', date: 'Updated 2 days ago' },
                              { title: `${curSubject.code} Mid-Semester Practice Question Set (5 Topics)`, type: 'Question Bank', size: '1.8 MB', date: 'Posted 06 Nov 2026' },
                              { title: 'Interactive Problem Solving & Lab Code Snippets', type: 'Source Archive', size: '12.4 MB', date: 'Posted 01 Nov 2026' }
                            ].map((res, i) => (
                              <div
                                key={i}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  padding: '14px 18px',
                                  borderRadius: '10px',
                                  background: 'var(--bg-card)',
                                  border: '1px solid var(--border-subtle)',
                                  flexWrap: 'wrap',
                                  gap: '10px'
                                }}
                              >
                                <div>
                                  <strong style={{ fontSize: '0.88rem', color: 'var(--text-main)', display: 'block' }}>{res.title}</strong>
                                  <small style={{ color: 'var(--text-subtle)', fontSize: '0.76rem' }}>{res.type} • {res.size} • {res.date}</small>
                                </div>
                                <button
                                  style={{
                                    padding: '6px 14px',
                                    borderRadius: '6px',
                                    background: '#2563eb',
                                    border: 'none',
                                    color: '#ffffff',
                                    fontSize: '0.78rem',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                  }}
                                >
                                  Download
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                /* --- ALL CLASSES OVERVIEW & TIMETABLE --- */
                <div>
                  <div style={{ marginBottom: '28px' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#4f46e5', fontSize: '0.82rem', fontWeight: '700', marginBottom: '8px' }}>
                      <BookOpen size={15} />
                      <span>Class Portal • Session {session}</span>
                    </div>
                    <h2 style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 4px' }}>
                      My Classes &amp; Academic Routine
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                      Department of {dept} • Semester 3 • Section A • Class Mentor: Prof. Aripra Biswas
                    </p>
                  </div>

                  {/* Course Cards Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '28px' }}>
                    {subjectsList.map((subj) => (
                      <div
                        key={subj.id}
                        onClick={() => setSelectedSubjectId(subj.id)}
                        className="butter-card"
                        style={{
                          padding: '22px',
                          cursor: 'pointer',
                          borderRadius: '16px',
                          border: '1px solid var(--border-subtle)',
                          transition: 'all 0.2s ease',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between'
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                            <span style={{ fontSize: '0.72rem', fontWeight: '700', padding: '2px 8px', borderRadius: '6px', background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' }}>
                              {subj.code}
                            </span>
                            <span className="butter-badge butter-badge-indigo" style={{ fontSize: '0.68rem' }}>
                              {subj.type}
                            </span>
                          </div>

                          <h3 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 4px' }}>
                            {subj.name}
                          </h3>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', margin: '0 0 14px' }}>
                            Taught by <strong>{subj.faculty}</strong>
                          </p>

                          {/* Mini Attendance & Syllabus */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', marginBottom: '3px' }}>
                                <span style={{ color: 'var(--text-subtle)' }}>Attendance</span>
                                <span style={{ fontWeight: '700', color: subj.attendancePercent < 75 ? '#f43f5e' : '#10b981' }}>{subj.attendancePercent}%</span>
                              </div>
                              <div style={{ height: '4px', background: 'var(--border-subtle)', borderRadius: '3px' }}>
                                <div style={{ width: `${subj.attendancePercent}%`, height: '100%', background: subj.attendancePercent < 75 ? '#f43f5e' : '#10b981', borderRadius: '3px' }} />
                              </div>
                            </div>
                            <div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', marginBottom: '3px' }}>
                                <span style={{ color: 'var(--text-subtle)' }}>Syllabus Covered</span>
                                <span style={{ fontWeight: '700', color: '#3b82f6' }}>{subj.syllabusPercent}%</span>
                              </div>
                              <div style={{ height: '4px', background: 'var(--border-subtle)', borderRadius: '3px' }}>
                                <div style={{ width: `${subj.syllabusPercent}%`, height: '100%', background: '#3b82f6', borderRadius: '3px' }} />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
                          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{subj.classesHeld} classes held</span>
                          <span style={{ fontSize: '0.8rem', color: '#3b82f6', fontWeight: '600' }}>Open Portal →</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Weekly Class Timetable */}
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
                </div>
              )}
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
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Attention &amp; Mental Focus</span>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#0891b2', margin: '4px 0 8px' }}>{mentalMetrics.attentionFocus}%</div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: `${mentalMetrics.attentionFocus}%`, background: '#0891b2' }}></div></div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block', marginTop: '8px' }}>Mental Potentiality &amp; IoT Composite: {iotScore}%</small>
                </div>

                <div className="butter-card" style={{ padding: '22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#eef2ff', border: '1px solid #c7d2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5' }}>
                      <Radio size={20} />
                    </div>
                    <span className="butter-badge butter-badge-indigo">Sensor Active</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>IoT Presence &amp; RFID</span>
                  <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#4f46e5', margin: '4px 0 8px' }}>{mentalMetrics.iotLabPresence}%</div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: `${mentalMetrics.iotLabPresence}%`, background: '#4f46e5' }}></div></div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block', marginTop: '8px' }}>Lab 302 RFID &amp; ESP32 occupancy active</small>
                </div>

                <div className="butter-card" style={{ padding: '22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#ecfdf5', border: '1px solid #a7f3d0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                      <Smile size={20} />
                    </div>
                    <span className="butter-badge butter-badge-emerald">{mentalMetrics.mentalState || 'Optimal'}</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.6px', fontWeight: '700' }}>Dominant Emotion &amp; Calm</span>
                  <div style={{ fontSize: '1.65rem', fontWeight: '800', color: '#10b981', margin: '4px 0 8px', textTransform: 'capitalize' }}>
                    {mentalMetrics.dominantEmotion || 'happy'} ({mentalMetrics.stressResilience}%)
                  </div>
                  <div className="butter-progress"><div className="butter-progress-bar" style={{ width: `${mentalMetrics.stressResilience}%`, background: '#10b981' }}></div></div>
                  <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block', marginTop: '8px' }}>Stress resilience from DeepFace telemetry</small>
                </div>
              </div>

              {/* Embedded AI Vision Feature */}
              <div style={{ marginBottom: '32px' }}>
                <FaceAnalysisWidget
                  studentId={telemetryId}
                  onAnalysisComplete={({ derived, data, updatedStudent }) => {
                    if (updatedStudent) {
                      setIotScore(updatedStudent.iot);
                      if (updatedStudent.mentalHealthMetrics) {
                        setMentalMetrics(updatedStudent.mentalHealthMetrics);
                      }
                    } else if (derived) {
                      const nextIot = computeMentalIoTScore({
                        attentionFocus: derived.focusIndex,
                        stressResilience: derived.stressResilience,
                        iotLabPresence: mentalMetrics.iotLabPresence,
                        workstationActivity: mentalMetrics.workstationActivity
                      });
                      setIotScore(nextIot);
                      setMentalMetrics((prev) => ({
                        ...prev,
                        attentionFocus: derived.focusIndex,
                        stressResilience: derived.stressResilience,
                        dominantEmotion: data?.emotion || prev.dominantEmotion,
                        mentalState: deriveMentalStateLabel(nextIot, derived.stressLevel)
                      }));
                    }
                    setIotLogs(loadStoredIotLogs());
                  }}
                />
              </div>

              {/* IoT Live Sensor Feed Logs */}
              <div className="butter-card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Activity size={18} color="#0891b2" />
                    <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
                      IoT Hardware &amp; Mental Telemetry Stream
                    </h3>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={handleSimulateStudentIotPing}
                      className="butter-btn butter-btn-primary"
                      style={{ padding: '7px 14px', fontSize: '0.78rem', cursor: 'pointer' }}
                    >
                      Simulate ESP32 / RFID Check-In
                    </button>
                    <span className="butter-badge butter-badge-cyan" style={{ fontSize: '0.72rem' }}>
                      Port 5001 &amp; IoT Active
                    </span>
                  </div>
                </div>

                {iotPingNotice && (
                  <div style={{ padding: '10px 14px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.3)', color: '#10b981', fontSize: '0.82rem', fontWeight: '600', marginBottom: '14px' }}>
                    {iotPingNotice}
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {iotLogs.slice(0, 6).map((log, i) => (
                    <div key={log._id || i} style={{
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
                        <strong style={{ color: 'var(--text-main)', fontSize: '0.88rem', display: 'block' }}>
                          {log.deviceId || 'NodeMCU-ESP32 #04'} ({log.studentId || telemetryId})
                        </strong>
                        <small style={{ color: 'var(--text-subtle)', fontSize: '0.76rem' }}>
                          {log.location || 'MCA Lab 302'} • Focus: {log.mentalFocusScore ?? log.attentionScore ?? 84}% • Resilience: {log.stressResilience ?? 82}% • Mood: {log.dominantEmotion || 'neutral'}
                        </small>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span className="butter-badge butter-badge-emerald" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>
                          {log.status || 'Synced'} · {log.mentalPotentialityScore ?? iotScore}%
                        </span>
                        <small style={{ color: 'var(--text-subtle)', fontSize: '0.74rem', display: 'block', marginTop: '2px' }}>
                          {log.createdAt ? new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
                        </small>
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
