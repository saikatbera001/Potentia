import { useTheme } from '../context/ThemeContext';

/**
 * PotentiaLogo – Inline SVG React component
 * Renders the full Potentia brand logo (icon + wordmark + tagline).
 *
 * Props:
 *   size      – height in px (default 48)
 *   iconOnly  – show only the icon mark (default false)
 *   animated  – enable hover/entry animation (default true)
 *   className – extra CSS class names
 *   style     – inline style overrides
 */
export default function PotentiaLogo({
  size = 48,
  iconOnly = false,
  animated = true,
  className = '',
  style = {},
}) {
  const { isDark } = useTheme();

  const wordColor = isDark ? '#f1f5f9' : 'url(#pg)';
  const tagColor  = isDark ? '#94a3b8' : '#64748b';

  if (iconOnly) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 52 52"
        fill="none"
        width={size}
        height={size}
        className={`potentia-logo-icon ${animated ? 'potentia-logo-animated' : ''} ${className}`}
        style={{ display: 'inline-block', verticalAlign: 'middle', ...style }}
      >
        <defs>
          <linearGradient id="ig" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="50" height="50" rx="14" fill="url(#ig)" />
        <path
          d="M16 13 L16 39 M16 13 L30 13 C36 13 38 17 38 21 C38 25 36 29 30 29 L16 29"
          stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"
        />
        <ellipse cx="24" cy="25" rx="18" ry="7"
          stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none"
          transform="rotate(-30 24 25)"
        />
        <circle cx="38" cy="15" r="3" fill="#38bdf8" className={animated ? 'electron-pulse' : ''} />
        <circle cx="38" cy="15" r="1.5" fill="white" />
      </svg>
    );
  }

  const wordmarkScale = size / 60; // viewBox height is 60
  const svgWidth = 280 * wordmarkScale;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 280 60"
      fill="none"
      width={svgWidth}
      height={size}
      className={`potentia-logo-full ${animated ? 'potentia-logo-animated' : ''} ${className}`}
      style={{ display: 'inline-block', verticalAlign: 'middle', ...style }}
    >
      <defs>
        <linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="50%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#0891b2" />
        </linearGradient>
        <linearGradient id="ig2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>

      {/* Icon */}
      <rect x="2" y="6" width="48" height="48" rx="14" fill="url(#ig2)" />
      <path
        d="M18 18 L18 42 M18 18 L32 18 C38 18 40 22 40 26 C40 30 38 34 32 34 L18 34"
        stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none"
      />
      <ellipse cx="26" cy="30" rx="18" ry="7"
        stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" fill="none"
        transform="rotate(-30 26 30)"
      />
      <circle cx="40" cy="20" r="3" fill="#38bdf8" className={animated ? 'electron-pulse' : ''} />
      <circle cx="40" cy="20" r="1.5" fill="white" />

      {/* Wordmark */}
      <text x="62" y="40"
        fontFamily="'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif"
        fontSize="32" fontWeight="800" letterSpacing="-0.5"
        fill={wordColor}
      >
        POTENTIA
      </text>

      {/* Tagline */}
      <text x="63" y="53"
        fontFamily="'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif"
        fontSize="9" fontWeight="600" letterSpacing="2.5"
        fill={tagColor}
      >
        ELEVATE STUDENT POTENTIAL
      </text>
    </svg>
  );
}

