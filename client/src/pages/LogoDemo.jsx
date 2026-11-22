import { useTheme } from '../context/ThemeContext';
import PotentiaLogo from '../components/PotentiaLogo';
import Navbar from '../components/Navbar';
import { Download } from 'lucide-react';

export default function LogoDemo() {
  const { isDark } = useTheme();

  const downloadSVG = (type) => {
    const link = document.createElement('a');
    link.href = type === 'full'
      ? new URL('../assets/potentia-logo.svg', import.meta.url).href
      : new URL('../assets/potentia-icon.svg', import.meta.url).href;
    link.download = type === 'full' ? 'potentia-logo.svg' : 'potentia-icon.svg';
    link.click();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: isDark
        ? 'linear-gradient(135deg, #0b0f1a 0%, #111827 50%, #0f172a 100%)'
        : 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 50%, #f0f9ff 100%)',
      color: 'var(--text-main)',
      fontFamily: "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif",
      transition: 'background 0.4s ease'
    }}>
      <Navbar onOpenRoleModal={() => {}} />

      <main style={{ maxWidth: '960px', margin: '0 auto', padding: '100px 24px 60px' }}>

        {/* Page Title */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h1 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
            fontWeight: '800',
            letterSpacing: '-1px',
            marginBottom: '12px',
            background: 'linear-gradient(135deg, #4f46e5, #7c3aed, #0891b2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Potentia Brand Logo
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '520px', margin: '0 auto' }}>
            Logo system for the Potentia platform — icon mark, full wordmark, and usage guidelines.
          </p>
        </div>

        {/* Full Logo Showcase */}
        <section style={{
          background: isDark ? 'rgba(255,255,255,0.04)' : 'white',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : '#e2e8f0'}`,
          borderRadius: '20px',
          padding: '48px 32px',
          marginBottom: '32px',
          textAlign: 'center',
          transition: 'all 0.3s ease'
        }}>
          <h2 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', color: '#4f46e5', marginBottom: '28px' }}>
            Full Logo
          </h2>

          {/* Light bg preview */}
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '40px',
            marginBottom: '16px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <PotentiaLogo size={56} />
          </div>

          {/* Dark bg preview */}
          <div style={{
            background: '#0b0f1a',
            borderRadius: '16px',
            padding: '40px',
            marginBottom: '20px',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <PotentiaLogo size={56} />
          </div>

          <button
            onClick={() => downloadSVG('full')}
            className="butter-btn butter-btn-primary"
            style={{ padding: '10px 24px', fontSize: '0.88rem', cursor: 'pointer' }}
          >
            <Download size={15} />
            <span>Download Full Logo SVG</span>
          </button>
        </section>

        {/* Icon Mark Showcase */}
        <section style={{
          background: isDark ? 'rgba(255,255,255,0.04)' : 'white',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : '#e2e8f0'}`,
          borderRadius: '20px',
          padding: '48px 32px',
          marginBottom: '32px',
          textAlign: 'center',
          transition: 'all 0.3s ease'
        }}>
          <h2 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', color: '#4f46e5', marginBottom: '28px' }}>
            Icon Mark
          </h2>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', marginBottom: '28px' }}>
            {/* Sizes */}
            {[24, 36, 48, 64, 96].map(s => (
              <div key={s} style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px'
              }}>
                <div style={{
                  width: `${Math.max(s + 32, 80)}px`,
                  height: `${Math.max(s + 32, 80)}px`,
                  background: isDark ? 'rgba(255,255,255,0.06)' : '#f8fafc',
                  border: `1px dashed ${isDark ? 'rgba(255,255,255,0.12)' : '#cbd5e1'}`,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <PotentiaLogo iconOnly size={s} />
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  {s}px
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={() => downloadSVG('icon')}
            className="butter-btn butter-btn-secondary"
            style={{ padding: '10px 24px', fontSize: '0.88rem', cursor: 'pointer' }}
          >
            <Download size={15} />
            <span>Download Icon SVG</span>
          </button>
        </section>

        {/* Color Palette */}
        <section style={{
          background: isDark ? 'rgba(255,255,255,0.04)' : 'white',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : '#e2e8f0'}`,
          borderRadius: '20px',
          padding: '48px 32px',
          marginBottom: '32px',
          textAlign: 'center',
          transition: 'all 0.3s ease'
        }}>
          <h2 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', color: '#4f46e5', marginBottom: '28px' }}>
            Brand Colors
          </h2>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
            {[
              { name: 'Primary Indigo', hex: '#4f46e5' },
              { name: 'Vivid Purple', hex: '#7c3aed' },
              { name: 'Accent Teal', hex: '#0891b2' },
              { name: 'Electron Blue', hex: '#38bdf8' },
              { name: 'Dark BG', hex: '#0b0f1a' },
              { name: 'Light BG', hex: '#f8fafc' },
            ].map(c => (
              <div key={c.hex} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '14px',
                  background: c.hex,
                  border: `2px solid ${isDark ? 'rgba(255,255,255,0.1)' : '#e2e8f0'}`,
                  boxShadow: `0 4px 12px ${c.hex}33`
                }} />
                <span style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--text-main)' }}>{c.name}</span>
                <span style={{ fontSize: '0.7rem', fontWeight: '500', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{c.hex}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Usage Guidelines */}
        <section style={{
          background: isDark ? 'rgba(255,255,255,0.04)' : 'white',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : '#e2e8f0'}`,
          borderRadius: '20px',
          padding: '36px 32px',
          marginBottom: '32px',
          transition: 'all 0.3s ease'
        }}>
          <h2 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px', color: '#4f46e5', marginBottom: '20px', textAlign: 'center' }}>
            Usage Guidelines
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px'
          }}>
            {[
              { title: 'Minimum Size', desc: 'Icon mark: 24px height. Full logo: 32px height.' },
              { title: 'Clear Space', desc: 'Keep 1× icon height of padding around the logo.' },
              { title: 'Dark Mode', desc: 'The component auto-adapts text color for dark backgrounds.' },
              { title: 'File Formats', desc: 'SVG for web. Export PNG @2x for print & email.' },
            ].map((g, i) => (
              <div key={i} style={{
                padding: '16px',
                borderRadius: '12px',
                background: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : '#e2e8f0'}`
              }}>
                <strong style={{ display: 'block', fontSize: '0.88rem', marginBottom: '6px', color: 'var(--text-main)' }}>{g.title}</strong>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{g.desc}</span>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

