import { useState } from 'react';
import Navbar from '../components/Navbar';
import RoleModal from '../components/RoleModal';
import FaceAnalysisWidget from '../components/FaceAnalysisWidget';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  GraduationCap,
  School,
  ChevronDown,
  Cpu,
  BrainCircuit,
  Award,
  BookOpen
} from 'lucide-react';

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState('student');

  // Interactive Live Simulator State
  const [simAcademic, setSimAcademic] = useState(88);
  const [simIot, setSimIot] = useState(82);
  const [simFaculty, setSimFaculty] = useState(90);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeTab, setActiveTab] = useState('formula');

  // Tri-Metric Calculation: 40% Academic + 30% IoT + 30% Faculty
  const simScore = (simAcademic * 0.40 + simIot * 0.30 + simFaculty * 0.30).toFixed(1);

  const openWithRole = (role) => {
    setSelectedRole(role);
    setIsModalOpen(true);
  };

  const triggerCelebration = () => {
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const faqs = [
    {
      q: 'How does the Tri-Metric Potentiality Index work?',
      a: 'POTENTIA dynamically balances 40% formal academic coursework records, 30% IoT sensor lab attendance and dwell metrics, and 30% direct qualitative faculty mentoring evaluations to calculate an objective holistic score.'
    },
    {
      q: 'What role does DeepFace AI play in student evaluation?',
      a: 'The DeepFace microservice processes classroom and lab visual telemetry to analyze emotional engagement (neutral, happy, attentive vs fatigued) over time, helping identify students who may need academic or emotional support.'
    },
    {
      q: 'Can students access their records and recommendations directly?',
      a: 'Yes! The Student Portal offers transparent access to performance trajectories, IoT engagement analytics, faculty feedback, and automated skill-elevation recommendations.'
    },
    {
      q: 'How secure is the student biometric and facial data?',
      a: 'All biometric analysis runs strictly within the private institutional network. Facial representations are computed on-the-fly and aggregated into numeric emotion vectors without storing raw surveillance video.'
    }
  ];

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: 'var(--text-main)', overflowX: 'hidden' }}>
      
      {/* Ambient background glow orbs (Soft Light Pastels) */}
      <div className="ambient-glow-wrapper">
        <div className="ambient-orb-1"></div>
        <div className="ambient-orb-2"></div>
        <div className="ambient-orb-3"></div>
      </div>

      <div className="tech-grid-pattern"></div>

      <Navbar onOpenRoleModal={() => setIsModalOpen(true)} />

      {/* Hero Section */}
      <section style={{ maxWidth: '1240px', margin: '0 auto', padding: '120px 20px 60px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
          
          <div className="scroll-fade-up">
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '999px',
              background: 'var(--bg-accent-indigo)',
              border: '1px solid var(--border-accent-indigo)',
              color: '#4f46e5',
              fontSize: '0.82rem',
              fontWeight: '700',
              marginBottom: '20px'
            }}>
              <Sparkles size={15} color="#4f46e5" />
              <span>MCA Minor Project • AI-Driven Analytics</span>
            </div>

            <h1 style={{
              fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
              fontWeight: '800',
              lineHeight: 1.12,
              letterSpacing: '-1.5px',
              color: 'var(--text-main)',
              marginBottom: '20px'
            }}>
              Discover &amp; Elevate <br />
              <span style={{
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #0891b2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Student Potential
              </span>
            </h1>

            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: '540px', marginBottom: '32px' }}>
              POTENTIA unifies <strong>academic marks</strong>, <strong>faculty mentoring</strong>, and <strong>IoT sensor activity with DeepFace computer vision</strong> to generate an accurate, actionable Potentiality Index.
            </p>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <button
                onClick={() => openWithRole('student')}
                className="butter-btn butter-btn-primary hover-lift"
                style={{ padding: '13px 26px', fontSize: '0.98rem', cursor: 'pointer' }}
              >
                <span>Explore Student Portal</span>
                <ArrowRight size={17} />
              </button>

              <button
                onClick={() => openWithRole('faculty')}
                className="butter-btn butter-btn-secondary hover-lift"
                style={{ padding: '13px 24px', fontSize: '0.98rem', cursor: 'pointer' }}
              >
                <span>Faculty Console</span>
              </button>
            </div>

            {/* Quick Micro-stats */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '24px',
              marginTop: '40px',
              paddingTop: '24px',
              borderTop: '1px solid var(--border-subtle)'
            }}>
              <div style={{ minWidth: '120px' }}>
                <strong style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', display: 'block' }}>
                  40 : 30 : 30
                </strong>
                <small style={{ color: 'var(--text-subtle)', fontSize: '0.8rem', fontWeight: '500' }}>Tri-Metric Formula</small>
              </div>
              <div style={{ minWidth: '120px' }}>
                <strong style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0891b2', display: 'block' }}>
                  DeepFace AI
                </strong>
                <small style={{ color: 'var(--text-subtle)', fontSize: '0.8rem', fontWeight: '500' }}>Facial Emotion Vision</small>
              </div>
              <div style={{ minWidth: '120px' }}>
                <strong style={{ fontSize: '1.5rem', fontWeight: '800', color: '#10b981', display: 'block' }}>
                  Real-Time
                </strong>
                <small style={{ color: 'var(--text-subtle)', fontSize: '0.8rem', fontWeight: '500' }}>IoT Sensor Stream</small>
              </div>
            </div>

          </div>

          {/* Hero Visual Card / Interactive Live Simulator */}
          <div className="butter-card scroll-fade-up delay-200" style={{ padding: '28px', position: 'relative' }}>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'var(--bg-accent-indigo)',
                  border: '1px solid var(--border-accent-indigo)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#4f46e5'
                }}>
                  <TrendingUp size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>
                    Live Potentiality Simulator
                  </h4>
                  <small style={{ color: 'var(--text-subtle)', fontSize: '0.78rem' }}>Drag sliders to test formula</small>
                </div>
              </div>
              <span className={`butter-badge ${parseFloat(simScore) >= 80 ? 'butter-badge-emerald' : parseFloat(simScore) >= 65 ? 'butter-badge-amber' : 'butter-badge-indigo'}`}>
                {parseFloat(simScore) >= 80 ? 'High Potential' : parseFloat(simScore) >= 65 ? 'Moderate' : 'Developing'}
              </span>
            </div>

            {/* Circular Gauge Representation */}
            <div style={{
              width: '144px',
              height: '144px',
              borderRadius: '50%',
              margin: '0 auto 24px',
              background: `radial-gradient(circle at center, var(--bg-card) 60%, transparent 62%), conic-gradient(#4f46e5 0% ${simScore}%, var(--border-subtle) ${simScore}% 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              boxShadow: '0 4px 20px rgba(79, 70, 229, 0.15)',
              transition: 'background 0.3s ease'
            }}>
              <strong style={{ fontSize: '2.4rem', fontWeight: '800', color: 'var(--text-main)', lineHeight: 1 }}>
                {simScore}%
              </strong>
              <small style={{ color: '#4f46e5', fontWeight: '700', fontSize: '0.76rem', marginTop: '4px' }}>
                Calculated
              </small>
            </div>

            {/* Interactive Sliders */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: 'var(--text-slider)', fontWeight: '600', marginBottom: '6px' }}>
                  <span>Academic Marks (40%)</span>
                  <span style={{ color: '#4f46e5' }}>{simAcademic}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={simAcademic}
                  onChange={(e) => setSimAcademic(Number(e.target.value))}
                  className="potentia-slider"
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: 'var(--text-slider)', fontWeight: '600', marginBottom: '6px' }}>
                  <span>Mental Potentiality &amp; IoT (30%)</span>
                  <span style={{ color: '#0891b2' }}>{simIot}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={simIot}
                  onChange={(e) => setSimIot(Number(e.target.value))}
                  className="potentia-slider"
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', color: 'var(--text-slider)', fontWeight: '600', marginBottom: '6px' }}>
                  <span>Faculty Direct Evaluation (30%)</span>
                  <span style={{ color: '#7c3aed' }}>{simFaculty}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={simFaculty}
                  onChange={(e) => setSimFaculty(Number(e.target.value))}
                  className="potentia-slider"
                />
              </div>
            </div>

            {parseFloat(simScore) >= 85 && (
              <button
                onClick={triggerCelebration}
                className="butter-btn butter-btn-secondary hover-lift"
                style={{ width: '100%', marginTop: '18px', padding: '9px', fontSize: '0.86rem', cursor: 'pointer' }}
              >
                <Sparkles size={15} color="#4f46e5" />
                <span>Celebrate High Potential 🎉</span>
              </button>
            )}

          </div>

        </div>
      </section>

      {/* Role Selection Showcase */}
      <section id="features" style={{ maxWidth: '1240px', margin: '0 auto', padding: '60px 20px', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <span className="butter-badge butter-badge-indigo" style={{ marginBottom: '12px' }}>
            Portal Selection
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.3rem)', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.5px' }}>
            Tailored Experiences for Every Stakeholder
          </h2>
          <p style={{ color: 'var(--text-subtle)', fontSize: '0.98rem', maxWidth: '580px', margin: '8px auto 0' }}>
            Choose whether you are evaluating students or monitoring your academic journey.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          
          {/* Faculty Card */}
          <div className="butter-card hover-lift" style={{ padding: '32px 26px' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: 'var(--bg-accent-indigo)',
              border: '1px solid var(--border-accent-indigo)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#4f46e5',
              marginBottom: '20px'
            }}>
              <School size={28} />
            </div>

            <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '10px' }}>
              Faculty Workspace
            </h3>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '24px' }}>
              Evaluate student potential with dynamic weighted sliders, review IoT lab engagement, analyze performance distributions, and leave mentoring feedback.
            </p>

            <button
              onClick={() => openWithRole('faculty')}
              className="butter-btn butter-btn-primary hover-lift"
              style={{ width: '100%', cursor: 'pointer' }}
            >
              <span>Continue as Faculty</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Student Card */}
          <div className="butter-card hover-lift" style={{ padding: '32px 26px' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: 'var(--bg-accent-cyan)',
              border: '1px solid var(--border-accent-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0891b2',
              marginBottom: '20px'
            }}>
              <GraduationCap size={28} />
            </div>

            <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '10px' }}>
              Student Portal
            </h3>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '24px' }}>
              Track your holistic potentiality score, inspect real-time IoT attention analytics, review upcoming assessments, and explore faculty recommendations.
            </p>

            <button
              onClick={() => openWithRole('student')}
              className="butter-btn butter-btn-secondary hover-lift"
              style={{ width: '100%', cursor: 'pointer' }}
            >
              <span>Continue as Student</span>
              <ArrowRight size={16} />
            </button>
          </div>

        </div>
      </section>

      {/* Tri-Metric Algorithm Details Section */}
      <section id="algorithm" style={{ maxWidth: '1240px', margin: '0 auto', padding: '60px 20px', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="butter-badge butter-badge-cyan" style={{ marginBottom: '12px' }}>
            Algorithmic Engine
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.3rem)', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.5px' }}>
            Multi-Source Tri-Metric Evaluation
          </h2>
          <p style={{ color: 'var(--text-subtle)', fontSize: '0.98rem', maxWidth: '580px', margin: '8px auto 0' }}>
            Mathematically balanced to prevent bias and reward holistic consistency.
          </p>

          {/* Tabs */}
          <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '8px', background: 'var(--bg-surface)', padding: '4px', borderRadius: '12px', border: '1px solid var(--border-subtle)', marginTop: '24px', justifyContent: 'center' }}>
            <button
              onClick={() => setActiveTab('formula')}
              className={`tech-tab ${activeTab === 'formula' ? 'active' : ''}`}
            >
              Formula Weights
            </button>
            <button
              onClick={() => setActiveTab('iot')}
              className={`tech-tab ${activeTab === 'iot' ? 'active' : ''}`}
            >
              IoT &amp; Vision
            </button>
            <button
              onClick={() => setActiveTab('faculty')}
              className={`tech-tab ${activeTab === 'faculty' ? 'active' : ''}`}
            >
              Mentoring Feedback
            </button>
          </div>
        </div>

        {activeTab === 'formula' && (
          <div className="scroll-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            <div className="butter-card hover-lift" style={{ padding: '26px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--bg-accent-indigo)', color: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <BookOpen size={18} />
                </div>
                <strong style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>40% Academic Records</strong>
              </div>
              <p style={{ color: 'var(--text-subtle)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                Aggregated semester marks, quiz evaluations, project milestones, and cumulative grade point averages (CGPA).
              </p>
            </div>

            <div className="butter-card hover-lift" style={{ padding: '26px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--bg-accent-cyan)', color: '#0891b2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Cpu size={18} />
                </div>
                <strong style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>30% IoT Activity &amp; Vision</strong>
              </div>
              <p style={{ color: 'var(--text-subtle)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                RFID lab dwell duration, practical workstation engagement, and DeepFace biometric facial attention recognition.
              </p>
            </div>

            <div className="butter-card hover-lift" style={{ padding: '26px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--bg-accent-purple)', color: '#a21caf', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Award size={18} />
                </div>
                <strong style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>30% Faculty Mentoring</strong>
              </div>
              <p style={{ color: 'var(--text-subtle)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                Direct qualitative faculty score evaluating teamwork, initiative, analytical problem-solving, and laboratory discipline.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'iot' && (
          <div className="scroll-fade-in butter-card" style={{ padding: '28px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '12px' }}>
              IoT Telemetry &amp; DeepFace Computer Vision Architecture
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '20px' }}>
              Workstations equipped with low-cost ESP32 IoT sensors track active session time and RFID lab access. Meanwhile, an edge camera stream feeds frames to the lightweight DeepFace microservice to quantify attentive expression rates without persistent video retention.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              <div style={{ padding: '16px', background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                <strong style={{ color: 'var(--text-main)', display: 'block', fontSize: '0.92rem' }}>Dwell Time</strong>
                <small style={{ color: 'var(--text-subtle)' }}>Accurate hours in research &amp; coding lab</small>
              </div>
              <div style={{ padding: '16px', background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                <strong style={{ color: 'var(--text-main)', display: 'block', fontSize: '0.92rem' }}>Expression Balance</strong>
                <small style={{ color: 'var(--text-subtle)' }}>Happy, neutral, engaged face tracking</small>
              </div>
              <div style={{ padding: '16px', background: 'var(--bg-surface)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                <strong style={{ color: 'var(--text-main)', display: 'block', fontSize: '0.92rem' }}>Privacy Assured</strong>
                <small style={{ color: 'var(--text-subtle)' }}>No video files stored to disk</small>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'faculty' && (
          <div className="scroll-fade-in butter-card" style={{ padding: '28px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '12px' }}>
              Qualitative Mentorship &amp; Continuous Growth
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.6 }}>
              Numbers alone do not capture human grit, intellectual curiosity, and team leadership. Faculty members record weighted qualitative ratings and qualitative remarks directly into the database, empowering students with constructive guidance.
            </p>
          </div>
        )}
      </section>

      {/* Embedded Live AI Vision Check */}
      <section id="iot" style={{ maxWidth: '1000px', margin: '0 auto', padding: '30px 20px 60px', position: 'relative', zIndex: 1 }}>
        <FaceAnalysisWidget />
      </section>

      {/* Frequently Asked Questions */}
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '0 20px 80px', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <span className="butter-badge butter-badge-indigo" style={{ marginBottom: '12px' }}>
            Questions &amp; Answers
          </span>
          <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.1rem)', fontWeight: '800', color: 'var(--text-main)' }}>
            Frequently Asked Questions
          </h2>
        </div>

        <div>
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="faq-accordion-item">
                <div
                  className="faq-header"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  style={{ cursor: 'pointer' }}
                >
                  <strong style={{ fontSize: '1rem', color: 'var(--text-main)' }}>{item.q}</strong>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                      color: '#4f46e5'
                    }}
                  />
                </div>
                {isOpen && (
                  <div className="faq-body scroll-fade-in">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border-subtle)',
        padding: '40px 20px',
        background: 'var(--bg-card)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff' }}>
                <BrainCircuit size={16} />
              </div>
              <span style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-main)' }}>POTENTIA</span>
            </div>
            <p style={{ color: 'var(--text-subtle)', fontSize: '0.86rem', margin: 0 }}>
              MCA Minor Project • Algorithmic Student Potentiality Analytics System
            </p>
          </div>
          <div style={{ color: 'var(--text-subtle)', fontSize: '0.86rem' }}>
            Built with React 19, Tailwind CSS, Express, MongoDB &amp; DeepFace AI
          </div>
        </div>
      </footer>

      {/* Role Selection Modal */}
      <RoleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialRole={selectedRole}
      />

    </div>
  );
}
