import { useState, useEffect } from 'react';
import FaceAnalysisWidget from './FaceAnalysisWidget';
import { api } from '../services/api';
import { loadStoredIotLogs } from '../utils/potentiality';
import {
  Brain,
  Activity,
  Radio,
  ShieldAlert,
  Sliders,
  Download,
  BarChart3,
  Search,
  CheckCircle2,
  AlertTriangle,
  Lock
} from 'lucide-react';

function getMentalFitnessTier(score, stressLevel = 'Low') {
  const num = Number(score || 0);
  if (stressLevel === 'Elevated' || num < 68) {
    return { label: 'Needs Support', color: '#f43f5e', badgeClass: 'butter-badge-rose', bar: '#f43f5e' };
  }
  if (num >= 85) {
    return { label: 'Optimal Fitness', color: '#10b981', badgeClass: 'butter-badge-emerald', bar: '#10b981' };
  }
  if (num >= 76) {
    return { label: 'Mentally Fit', color: '#0891b2', badgeClass: 'butter-badge-cyan', bar: '#0891b2' };
  }
  return { label: 'Moderate Load', color: '#d97706', badgeClass: 'butter-badge-amber', bar: '#d97706' };
}

export function FacultyIotMentalStreamView({ students, onStudentUpdated, onNotify }) {
  const [selectedId, setSelectedId] = useState(students[0]?.id || 'ST1001');
  const activeStudent = students.find((s) => s.id === selectedId) || students[0];

  const [fitnessSearch, setFitnessSearch] = useState('');
  const [fitnessFilter, setFitnessFilter] = useState('ALL'); // 'ALL' | 'FIT' | 'MODERATE' | 'SUPPORT'
  const [logs, setLogs] = useState(() => loadStoredIotLogs());

  const handleSelectStudent = (newId) => {
    setSelectedId(newId);
  };

  useEffect(() => {
    if (!selectedId) return;
    api.getStudentMentalIot(selectedId)
      .then((res) => {
        if (Array.isArray(res?.iotLogs) && res.iotLogs.length > 0) {
          setLogs(res.iotLogs);
        }
      })
      .catch(() => { /* fallback to stored logs */ });
  }, [selectedId]);

  const activeMh = activeStudent?.mentalHealthMetrics || {};
  const focus = activeMh.attentionFocus ?? Math.round(activeStudent?.iot ?? 80);
  const resilience = activeMh.stressResilience ?? Math.round(activeStudent?.iot ?? 80);
  const presence = activeMh.iotLabPresence ?? Math.round(activeStudent?.iot ?? 80);
  const activity = activeMh.workstationActivity ?? Math.round(activeStudent?.iot ?? 80);
  const emotion = activeMh.dominantEmotion || 'neutral';
  const stressLevel = resilience >= 78 ? 'Low' : resilience >= 58 ? 'Moderate' : 'Elevated';
  const activeTier = getMentalFitnessTier(activeStudent?.iot ?? 80, stressLevel);

  const avgMental = (
    students.reduce((acc, s) => acc + Number(s.iot || 0), 0) / (students.length || 1)
  ).toFixed(1);
  const fitCount = students.filter((s) => Number(s.iot || 0) >= 76).length;
  const modCount = students.filter((s) => Number(s.iot || 0) >= 68 && Number(s.iot || 0) < 76).length;
  const supportCount = students.filter((s) => Number(s.iot || 0) < 68 || s.mentalHealthMetrics?.mentalState === 'Needs Support').length;

  const filteredFitnessStudents = students.filter((s) => {
    const q = fitnessSearch.trim().toLowerCase();
    const mh = s.mentalHealthMetrics || {};
    const matchesSearch = !q ||
      s.name.toLowerCase().includes(q) ||
      s.id.toLowerCase().includes(q) ||
      (s.dept || '').toLowerCase().includes(q) ||
      (mh.dominantEmotion || '').toLowerCase().includes(q) ||
      (mh.mentalState || '').toLowerCase().includes(q);

    const score = Number(s.iot || 0);
    const matchesTier =
      fitnessFilter === 'ALL' ||
      (fitnessFilter === 'FIT' && score >= 76) ||
      (fitnessFilter === 'MODERATE' && score >= 68 && score < 76) ||
      (fitnessFilter === 'SUPPORT' && (score < 68 || mh.mentalState === 'Needs Support'));

    return matchesSearch && matchesTier;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '32px' }}>
      {/* ALL STUDENTS CURRENT MENTAL FITNESS OVERVIEW */}
      <div className="butter-card" style={{ padding: '24px', borderRadius: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px', marginBottom: '18px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0891b2', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>
              <Brain size={16} />
              <span>Real-Time Cohort Mental Health &amp; IoT Readiness</span>
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
              All Students Current Mental Fitness ({students.length} Students)
            </h3>
            <small style={{ color: 'var(--text-subtle)' }}>
              Read-only telemetry view · Mental Fitness updates automatically from DeepFace AI Vision &amp; IoT sensors
            </small>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="butter-badge butter-badge-cyan">Cohort Avg: {avgMental}%</span>
            <span className="butter-badge butter-badge-emerald">
              <CheckCircle2 size={12} /> {fitCount} Mentally Fit
            </span>
            <span className="butter-badge butter-badge-amber">
              <AlertTriangle size={12} /> {supportCount} Need Support
            </span>
          </div>
        </div>

        {/* Search & Mental Fitness Tier Filter Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
          <div className="butter-input-wrap" style={{ width: '260px', maxWidth: '100%' }}>
            <Search size={15} className="butter-input-icon" />
            <input
              type="text"
              value={fitnessSearch}
              onChange={(e) => setFitnessSearch(e.target.value)}
              placeholder="Search student, mood, state..."
              className="butter-input"
              style={{ padding: '8px 12px 8px 36px', fontSize: '0.84rem' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', background: 'var(--bg-surface)', padding: '4px', borderRadius: '10px', border: '1px solid var(--border-subtle)' }}>
            {[
              { key: 'ALL', label: `All (${students.length})` },
              { key: 'FIT', label: `Fit (${fitCount})` },
              { key: 'MODERATE', label: `Moderate (${modCount})` },
              { key: 'SUPPORT', label: `Needs Support (${supportCount})` }
            ].map((pill) => (
              <button
                key={pill.key}
                type="button"
                onClick={() => setFitnessFilter(pill.key)}
                style={{
                  padding: '5px 11px',
                  borderRadius: '7px',
                  border: 'none',
                  background: fitnessFilter === pill.key ? '#0891b2' : 'transparent',
                  color: fitnessFilter === pill.key ? '#ffffff' : 'var(--text-subtle)',
                  fontSize: '0.76rem',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* All Students Mental Fitness Table */}
        <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.86rem' }}>
            <thead>
              <tr style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-subtle)', fontSize: '0.74rem', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                <th style={{ padding: '12px 14px' }}>Student</th>
                <th style={{ padding: '12px 14px' }}>Mental Fitness Score</th>
                <th style={{ padding: '12px 14px' }}>Fitness Status</th>
                <th style={{ padding: '12px 14px' }}>Focus Index</th>
                <th style={{ padding: '12px 14px' }}>Stress Resilience</th>
                <th style={{ padding: '12px 14px' }}>Mood &amp; Lab IoT</th>
                <th style={{ padding: '12px 14px', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredFitnessStudents.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '28px', color: 'var(--text-muted)' }}>
                    No students match the selected mental fitness filter.
                  </td>
                </tr>
              ) : (
                filteredFitnessStudents.map((st) => {
                  const mh = st.mentalHealthMetrics || {};
                  const focusVal = mh.attentionFocus ?? Math.round(st.iot || 80);
                  const resVal = mh.stressResilience ?? Math.round(st.iot || 80);
                  const presVal = mh.iotLabPresence ?? Math.round(st.iot || 80);
                  const mood = mh.dominantEmotion || 'neutral';
                  const stStress = resVal >= 78 ? 'Low' : resVal >= 58 ? 'Moderate' : 'Elevated';
                  const tier = getMentalFitnessTier(st.iot, stStress);
                  const isSelected = st.id === selectedId;

                  return (
                    <tr
                      key={st.id}
                      onClick={() => handleSelectStudent(st.id)}
                      style={{
                        borderBottom: '1px solid var(--border-subtle)',
                        background: isSelected ? 'var(--bg-accent-cyan)' : 'transparent',
                        cursor: 'pointer',
                        transition: 'background 0.15s ease'
                      }}
                    >
                      <td style={{ padding: '12px 14px' }}>
                        <strong style={{ color: 'var(--text-main)', display: 'block', fontSize: '0.9rem' }}>
                          {st.name} {isSelected ? '• Selected' : ''}
                        </strong>
                        <small style={{ color: 'var(--text-subtle)', fontSize: '0.74rem' }}>
                          {st.id} · {st.dept} Sem {st.sem}
                        </small>
                      </td>

                      <td style={{ padding: '12px 14px', minWidth: '150px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <strong style={{ color: tier.color, fontSize: '0.98rem' }}>{st.iot}%</strong>
                          <small style={{ color: 'var(--text-subtle)', fontSize: '0.72rem' }}>30% Weight</small>
                        </div>
                        <div className="butter-progress" style={{ height: '6px' }}>
                          <div className="butter-progress-bar" style={{ width: `${Math.min(100, Math.max(4, st.iot))}%`, background: tier.bar }}></div>
                        </div>
                      </td>

                      <td style={{ padding: '12px 14px' }}>
                        <span className={`butter-badge ${tier.badgeClass}`} style={{ fontSize: '0.72rem' }}>
                          {tier.label}
                        </span>
                      </td>

                      <td style={{ padding: '12px 14px', fontWeight: '700', color: '#0891b2' }}>
                        {focusVal}%
                      </td>

                      <td style={{ padding: '12px 14px' }}>
                        <strong style={{ color: resVal >= 75 ? '#10b981' : resVal >= 60 ? '#d97706' : '#f43f5e', display: 'block' }}>
                          {resVal}%
                        </strong>
                        <small style={{ color: 'var(--text-subtle)', fontSize: '0.72rem' }}>
                          {stStress} Stress
                        </small>
                      </td>

                      <td style={{ padding: '12px 14px' }}>
                        <strong style={{ color: 'var(--text-main)', textTransform: 'capitalize', fontSize: '0.82rem', display: 'block' }}>
                          {mood}
                        </strong>
                        <small style={{ color: 'var(--text-subtle)', fontSize: '0.72rem' }}>
                          RFID Lab: {presVal}%
                        </small>
                      </td>

                      <td style={{ padding: '12px 14px', textAlign: 'right' }}>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectStudent(st.id);
                          }}
                          className={`butter-btn ${isSelected ? 'butter-btn-primary' : 'butter-btn-secondary'}`}
                          style={{ padding: '5px 12px', fontSize: '0.76rem', cursor: 'pointer' }}
                        >
                          {isSelected ? 'Inspecting' : 'Inspect'}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Read-Only Selected Student Mental Fitness & Telemetry Inspector */}
      <div className="butter-card" style={{ padding: '24px', borderRadius: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px', marginBottom: '18px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0891b2', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>
              <Lock size={15} />
              <span>Read-Only Telemetry · Admin Manual Edit Disabled</span>
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
              {activeStudent?.name || 'Student'} — Current Mental Fitness Breakdown
            </h3>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <select
              value={selectedId}
              onChange={(e) => handleSelectStudent(e.target.value)}
              style={{
                background: 'var(--bg-surface)',
                color: 'var(--text-main)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '6px 12px',
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
            >
              {students.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.name} ({st.id} · {st.iot}%)
                </option>
              ))}
            </select>
            <span className={`butter-badge ${activeTier.badgeClass}`}>
              {activeTier.label} · {activeStudent?.iot ?? 80}%
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
          {[
            { label: 'Attention & Mental Focus (30%)', val: focus, color: '#0891b2' },
            { label: 'Stress Resilience & Calm (25%)', val: resilience, color: '#10b981' },
            { label: 'RFID & Lab Presence (25%)', val: presence, color: '#4f46e5' },
            { label: 'ESP32 Workstation Activity (20%)', val: activity, color: '#7c3aed' }
          ].map((m) => (
            <div key={m.label} style={{ padding: '14px 16px', borderRadius: '12px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '6px' }}>
                <span style={{ color: 'var(--text-muted)', fontWeight: '600' }}>{m.label}</span>
                <strong style={{ color: m.color }}>{m.val}%</strong>
              </div>
              <div className="butter-progress" style={{ height: '6px' }}>
                <div className="butter-progress-bar" style={{ width: `${Math.min(100, Math.max(4, m.val))}%`, background: m.color }}></div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '14px', padding: '12px 16px', borderRadius: '10px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <span>
            Dominant Emotion: <strong style={{ color: 'var(--text-main)', textTransform: 'capitalize' }}>{emotion}</strong> · Stress Level: <strong>{stressLevel}</strong>
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#0891b2', fontWeight: '600' }}>
            <Lock size={13} /> Updated automatically only by DeepFace Vision &amp; IoT Sensors
          </span>
        </div>
      </div>

      {/* Embedded DeepFace Live AI Vision synced to selected Student */}
      <FaceAnalysisWidget
        studentId={selectedId}
        onAnalysisComplete={({ updatedStudent }) => {
          if (updatedStudent) {
            onStudentUpdated(updatedStudent);
            onNotify(`DeepFace scan updated ${updatedStudent.name}'s Mental & IoT score to ${updatedStudent.iot}%.`);
          }
          setLogs(loadStoredIotLogs());
        }}
      />

      {/* Telemetry Log Stream */}
      <div className="butter-card" style={{ padding: '24px', borderRadius: '18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} color="#0891b2" />
            <h3 style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
              Recent IoT &amp; Mental Potentiality Telemetry Logs
            </h3>
          </div>
          <span className="butter-badge butter-badge-indigo">
            <Radio size={12} /> Stream Active
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {logs.slice(0, 8).map((log, i) => (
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
                  {log.deviceId || 'ESP32 Sensor'} · Student {log.studentId}
                </strong>
                <small style={{ color: 'var(--text-subtle)', fontSize: '0.76rem' }}>
                  {log.location} · Focus: {log.mentalFocusScore ?? log.attentionScore}% · Resilience: {log.stressResilience ?? 80}% · Mood: {log.dominantEmotion || 'neutral'}
                </small>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="butter-badge butter-badge-cyan" style={{ fontSize: '0.72rem', padding: '2px 8px' }}>
                  Score {log.mentalPotentialityScore ?? log.attentionScore}% · {log.stressLevel || 'Low'} Stress
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FacultyEvaluationMatrixView({ students, onOpenDrawer }) {
  return (
    <div className="butter-card" style={{ padding: '24px', borderRadius: '18px', marginBottom: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#4f46e5', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>
            <Sliders size={15} />
            <span>Cohort Potentiality &amp; Mental Rubric Console</span>
          </div>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
            Student Evaluation &amp; Mental Potentiality Matrix
          </h3>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        {students.map((st) => (
          <div key={st.id} style={{ padding: '18px', borderRadius: '14px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <strong style={{ fontSize: '0.98rem', color: 'var(--text-main)', display: 'block' }}>{st.name}</strong>
                <small style={{ color: 'var(--text-subtle)', fontSize: '0.75rem' }}>{st.roll} · {st.dept} Sem {st.sem}</small>
              </div>
              <span className={`butter-badge ${st.status === 'High' ? 'butter-badge-emerald' : st.status === 'Moderate' ? 'butter-badge-amber' : 'butter-badge-indigo'}`} style={{ fontSize: '0.7rem' }}>
                {st.total}% ({st.status})
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', fontSize: '0.75rem', textAlign: 'center' }}>
              <div style={{ padding: '8px', borderRadius: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-subtle)' }}>Acad (40%)</div>
                <strong style={{ color: '#4f46e5' }}>{st.acad}%</strong>
              </div>
              <div style={{ padding: '8px', borderRadius: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px' }}>
                  <Lock size={10} /> Mental/IoT
                </div>
                <strong style={{ color: '#0891b2' }}>{st.iot}%</strong>
              </div>
              <div style={{ padding: '8px', borderRadius: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ color: 'var(--text-subtle)' }}>Faculty</div>
                <strong style={{ color: '#7c3aed' }}>{st.eval}%</strong>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              <span>Mental State: <strong>{st.mentalHealthMetrics?.mentalState || 'Balanced'}</strong></span>
              <button
                type="button"
                onClick={() => onOpenDrawer(st)}
                className="butter-btn butter-btn-primary"
                style={{ padding: '6px 12px', fontSize: '0.76rem', cursor: 'pointer' }}
              >
                Evaluate Rubric
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FacultyReportsView({ students, onNotify }) {
  const highCount = students.filter((s) => Number(s.total) >= 80).length;
  const modCount = students.filter((s) => Number(s.total) >= 65 && Number(s.total) < 80).length;
  const lowCount = students.filter((s) => Number(s.total) < 65).length;

  const exportCsv = () => {
    const header = ['StudentID', 'Roll', 'Name', 'Dept', 'Attendance', 'Academic_40', 'Mental_IoT_30', 'MentalState', 'Faculty_30', 'TotalPotentiality', 'Status'];
    const rows = students.map((s) => [
      s.id, s.roll, `"${s.name}"`, s.dept, s.attendance, s.acad, s.iot,
      `"${s.mentalHealthMetrics?.mentalState || 'Balanced'}"`, s.eval, s.total, `"${s.status}"`
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `potentia_cohort_report_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Exported cohort Mental Potentiality & Tri-Metric CSV report.');
  };

  return (
    <div className="butter-card" style={{ padding: '24px', borderRadius: '18px', marginBottom: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#4f46e5', fontSize: '0.8rem', fontWeight: '700', marginBottom: '4px' }}>
            <BarChart3 size={15} />
            <span>Cohort Analytics &amp; Export</span>
          </div>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
            Potentiality &amp; Mental Readiness Distribution Report
          </h3>
        </div>

        <button type="button" onClick={exportCsv} className="butter-btn butter-btn-primary hover-lift" style={{ padding: '8px 16px', fontSize: '0.82rem', cursor: 'pointer' }}>
          <Download size={15} />
          <span>Export CSV Report</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
        <div style={{ padding: '18px', borderRadius: '12px', background: 'var(--bg-accent-emerald)', border: '1px solid var(--border-accent-emerald)' }}>
          <span style={{ fontSize: '0.74rem', fontWeight: '700', color: '#047857', textTransform: 'uppercase' }}>High Potential (≥80%)</span>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#047857' }}>{highCount} Students</div>
        </div>
        <div style={{ padding: '18px', borderRadius: '12px', background: 'var(--bg-accent-amber)', border: '1px solid var(--border-accent-amber)' }}>
          <span style={{ fontSize: '0.74rem', fontWeight: '700', color: '#b45309', textTransform: 'uppercase' }}>Moderate (65–79.9%)</span>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#b45309' }}>{modCount} Students</div>
        </div>
        <div style={{ padding: '18px', borderRadius: '12px', background: 'rgba(244, 63, 94, 0.08)', border: '1px solid rgba(244, 63, 94, 0.25)' }}>
          <span style={{ fontSize: '0.74rem', fontWeight: '700', color: '#f43f5e', textTransform: 'uppercase' }}>Needs Support (&lt;65%)</span>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#f43f5e' }}>{lowCount} Students</div>
        </div>
      </div>

      <div style={{ padding: '16px', borderRadius: '12px', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
        <ShieldAlert size={18} color="#0891b2" />
        <span>
          Tri-Metric weights: <strong>40% Academic</strong> + <strong>30% Mental Potentiality &amp; IoT</strong> + <strong>30% Faculty Rubric</strong>.
        </span>
      </div>
    </div>
  );
}
