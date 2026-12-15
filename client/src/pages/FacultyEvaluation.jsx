import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useTheme } from '../context/ThemeContext';
import { api } from '../services/api';
import { loadStoredCohort, upsertStoredStudent, deriveMentalStateLabel } from '../utils/potentiality';
import confetti from 'canvas-confetti';
import {
  Menu,
  CheckCircle2,
  Sliders,
  Sparkles,
  ArrowLeft,
  Save,
  Award,
  Cpu,
  GraduationCap,
  Sun,
  Moon,
  Lock
} from 'lucide-react';

export default function FacultyEvaluation() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const initialStudentId = searchParams.get('student') || 'ST1001';

  const [studentId, setStudentId] = useState(initialStudentId);
  const initialRecord = loadStoredCohort().find((s) => s.id === initialStudentId);
  const [academic, setAcademic] = useState(initialRecord?.acad ?? 88);
  const [iotActivity, setIotActivity] = useState(initialRecord?.iot ?? 82.2);
  const [facultyDirect, setFacultyDirect] = useState(initialRecord?.eval ?? 90);
  const [remarks, setRemarks] = useState(initialRecord?.remarks || '');
  const [saved, setSaved] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const handleStudentChange = (nextId) => {
    setStudentId(nextId);
    const local = loadStoredCohort().find((s) => s.id === nextId);
    if (local) {
      setAcademic(local.acad);
      setIotActivity(local.iot);
      setFacultyDirect(local.eval);
      setRemarks(local.remarks || '');
    }
  };

  useEffect(() => {
    api.getStudentMentalIot(studentId)
      .then((res) => {
        if (res?.student) {
          setAcademic(res.student.acad);
          setIotActivity(res.student.iot);
          setFacultyDirect(res.student.eval);
          setRemarks(res.student.remarks || '');
        }
      })
      .catch(() => {});
  }, [studentId]);

  // Dynamic Calculation (40% Academics, 30% Mental Potentiality & IoT, 30% Faculty Direct)
  const academicWeight = (academic * 0.40).toFixed(1);
  const iotWeight = (iotActivity * 0.30).toFixed(1);
  const facultyWeight = (facultyDirect * 0.30).toFixed(1);
  const totalScore = (parseFloat(academicWeight) + parseFloat(iotWeight) + parseFloat(facultyWeight)).toFixed(1);

  const getStatusBadge = (score) => {
    if (score >= 80) return { label: 'High Potential', color: 'butter-badge-emerald' };
    if (score >= 65) return { label: 'Moderate Potential', color: 'butter-badge-amber' };
    return { label: 'Needs Improvement', color: 'butter-badge-indigo' };
  };

  const status = getStatusBadge(totalScore);

  const handleSave = async (e) => {
    e.preventDefault();
    const existing = loadStoredCohort().find((s) => s.id === studentId);
    const lockedIot = existing?.iot ?? iotActivity;
    const lockedMetrics = existing?.mentalHealthMetrics || {
      attentionFocus: Math.round(lockedIot),
      stressResilience: Math.round(lockedIot),
      iotLabPresence: Math.round(lockedIot),
      workstationActivity: Math.round(lockedIot),
      dominantEmotion: lockedIot >= 75 ? 'happy' : 'neutral',
      mentalState: deriveMentalStateLabel(lockedIot)
    };
    const finalTotal = parseFloat((academic * 0.40 + lockedIot * 0.30 + facultyDirect * 0.30).toFixed(1));

    upsertStoredStudent({
      ...(existing || { id: studentId, name: studentId, roll: studentId, dept: 'MCA', sem: 3, attendance: 85 }),
      acad: academic,
      iot: lockedIot,
      eval: facultyDirect,
      total: finalTotal,
      status: finalTotal >= 80 ? 'High' : finalTotal >= 65 ? 'Moderate' : 'Needs Improvement',
      mentalHealthMetrics: lockedMetrics,
      remarks
    });

    try {
      await api.saveStudentEvaluation({
        studentId,
        academicScore: academic,
        facultyDirectScore: facultyDirect,
        remarks
      });
      setSaveMessage('Faculty evaluation saved to MongoDB (Mental & IoT kept read-only).');
    } catch {
      setSaveMessage('Faculty evaluation saved locally (Mental & IoT kept read-only).');
    }

    setSaved(true);

    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      setSaved(false);
    }, 3500);
  };

  return (
    <div className="app-shell">
      
      {/* Background Orbs */}
      <div className="ambient-glow-wrapper">
        <div className="ambient-orb-1"></div>
        <div className="ambient-orb-2"></div>
      </div>

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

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
                Student Potentiality Evaluation
              </h1>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                Algorithmic Multi-Metric Scoring Engine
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

            <button
              onClick={() => navigate('/faculty/dashboard')}
              className="butter-btn butter-btn-secondary hover-lift"
              style={{ padding: '8px 16px', fontSize: '0.86rem', cursor: 'pointer' }}
            >
              <ArrowLeft size={15} />
              <span>Back to Dashboard</span>
            </button>
          </div>
        </header>

        {/* Form and Calculation Grid */}
        <main style={{ padding: '28px 24px', flex: 1, maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
            
            {/* Input Controls */}
            <div className="butter-card scroll-fade-up" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'var(--bg-accent-indigo)', border: '1px solid var(--border-accent-indigo)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5' }}>
                  <Sliders size={20} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                  Candidate Assessment Inputs
                </h3>
              </div>

              <form onSubmit={handleSave}>
                
                <div className="butter-input-group">
                  <label className="butter-input-label">Select Student Candidate</label>
                  <select
                    value={studentId}
                    onChange={(e) => handleStudentChange(e.target.value)}
                    className="butter-input"
                    style={{ paddingLeft: '14px', cursor: 'pointer' }}
                  >
                    <option value="ST1001">Rahul Sharma (ST1001 - MCA)</option>
                    <option value="ST1002">Priya Singh (ST1002 - MCA)</option>
                    <option value="ST1003">Amit Roy (ST1003 - CSE)</option>
                    <option value="ST1004">Sneha Patel (ST1004 - IT)</option>
                    <option value="ST1005">Vikram Das (ST1005 - MCA)</option>
                    <option value="ST1006">Ananya Bose (ST1006 - CSE)</option>
                  </select>
                </div>

                {/* Slider 1: Academics */}
                <div style={{ marginBottom: '22px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.86rem', fontWeight: '600', color: 'var(--text-slider)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <GraduationCap size={15} color="#4f46e5" /> Academic Performance (Weight: 40%)
                    </span>
                    <strong style={{ color: '#4f46e5', fontSize: '0.94rem' }}>{academic}%</strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={academic}
                    onChange={(e) => setAcademic(Number(e.target.value))}
                    className="potentia-slider"
                  />
                </div>

                {/* Read-Only Metric 2: Mental Potentiality & IoT (Locked to AI Vision & Sensors) */}
                <div style={{ marginBottom: '22px', padding: '14px 16px', borderRadius: '12px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '0.86rem', fontWeight: '600', color: 'var(--text-slider)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Cpu size={15} color="#0891b2" /> Mental Potentiality &amp; IoT (Weight: 30%)
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="butter-badge butter-badge-cyan" style={{ fontSize: '0.7rem', padding: '2px 8px' }}>
                        <Lock size={11} /> Read-Only
                      </span>
                      <strong style={{ color: '#0891b2', fontSize: '0.94rem' }}>{iotActivity}%</strong>
                    </div>
                  </div>
                  <div className="butter-progress" style={{ height: '7px' }}>
                    <div className="butter-progress-bar" style={{ width: `${Math.min(100, Math.max(4, iotActivity))}%`, background: '#0891b2' }}></div>
                  </div>
                  <small style={{ color: 'var(--text-subtle)', fontSize: '0.74rem', display: 'block', marginTop: '6px' }}>
                    Auto-computed from DeepFace AI Vision &amp; IoT lab sensors — cannot be manually edited by admin/faculty.
                  </small>
                </div>

                {/* Slider 3: Faculty Direct Evaluation */}
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.86rem', fontWeight: '600', color: 'var(--text-slider)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Award size={15} color="#7c3aed" /> Faculty Direct Evaluation (Weight: 30%)
                    </span>
                    <strong style={{ color: '#7c3aed', fontSize: '0.94rem' }}>{facultyDirect}%</strong>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={facultyDirect}
                    onChange={(e) => setFacultyDirect(Number(e.target.value))}
                    className="potentia-slider"
                  />
                </div>

                {/* Remarks Textarea */}
                <div className="butter-input-group">
                  <label className="butter-input-label">Mentoring Notes &amp; Recommendations</label>
                  <textarea
                    rows={4}
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Enter constructive evaluation notes, areas of strength, and recommendations for project thesis..."
                    className="butter-input"
                    style={{ paddingLeft: '14px', resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  className="butter-btn butter-btn-primary hover-lift"
                  style={{ width: '100%', padding: '13px', cursor: 'pointer' }}
                >
                  <Save size={16} />
                  <span>Save Evaluation &amp; Update Record</span>
                </button>

              </form>

              {saved && (
                <div style={{
                  marginTop: '16px',
                  padding: '12px',
                  borderRadius: '10px',
                  background: 'var(--bg-accent-emerald)',
                  border: '1px solid var(--border-accent-emerald)',
                  color: '#047857',
                  fontSize: '0.88rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  justifyContent: 'center'
                }}>
                  <CheckCircle2 size={17} />
                  <span>{saveMessage || 'Evaluation record saved!'}</span>
                </div>
              )}
            </div>

            {/* Live Formula Preview Card */}
            <div className="scroll-fade-up delay-200">
              <div className="butter-card" style={{ padding: '28px', textAlign: 'center', marginBottom: '24px' }}>
                <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text-subtle)', fontWeight: '700' }}>
                  Computed Potentiality Index
                </span>

                <div style={{
                  fontSize: '3.6rem',
                  fontWeight: '800',
                  color: '#4f46e5',
                  lineHeight: 1,
                  margin: '14px 0 10px',
                  letterSpacing: '-1px'
                }}>
                  {totalScore}%
                </div>

                <span className={`butter-badge ${status.color}`} style={{ padding: '6px 16px', fontSize: '0.84rem' }}>
                  {status.label}
                </span>

                {/* Breakdown List */}
                <div style={{ marginTop: '28px', textAlign: 'left', background: 'var(--bg-surface)', padding: '20px', borderRadius: '14px', border: '1px solid var(--border-subtle)' }}>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '12px', fontWeight: '700' }}>
                    Mathematical Breakdown:
                  </h4>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    <span>• Academic: 40% × {academic}</span>
                    <strong style={{ color: '#4f46e5' }}>{academicWeight}%</strong>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    <span>• Mental &amp; IoT: 30% × {iotActivity}</span>
                    <strong style={{ color: '#0891b2' }}>{iotWeight}%</strong>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                    <span>• Faculty Direct: 30% × {facultyDirect}</span>
                    <strong style={{ color: '#7c3aed' }}>{facultyWeight}%</strong>
                  </div>

                  <div style={{ paddingTop: '10px', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-main)' }}>
                    <span>Final Weighted Sum</span>
                    <span style={{ color: '#4f46e5' }}>{totalScore}%</span>
                  </div>
                </div>

              </div>

              <div className="butter-card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                <Sparkles size={24} color="#4f46e5" />
                <div style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', lineHeight: 1.5 }}>
                  Scores are automatically factored into student recommendations, scholarship eligibility, and research cohort placement.
                </div>
              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}
