import { SFT } from '../../constants/typography';

const AVATAR_COLORS = [
  'red', 'orange', 'yellow-orange', 'yellow', 'yellow-green', 'green',
  'blue-green', 'aqua', 'blue', 'indigo', 'purple', 'magenta', 'hot-pink', 'pink', 'cool-gray',
];

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function hashName(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return h;
}

function getFontSize(size) {
  if (size >= 120) return 48;
  if (size >= 48) return 16;
  return 12;
}

export default function Avatar({ name = '', src, size = 28, colorName, className = '' }) {
  const circleStyle = { width: size, height: size, borderRadius: '50%', flexShrink: 0 };

  if (src) {
    return (
      <img
        src={src}
        alt={name || 'avatar'}
        className={`object-cover ${className}`}
        style={circleStyle}
      />
    );
  }

  const initials = getInitials(name);
  const color = colorName ?? AVATAR_COLORS[hashName(name) % AVATAR_COLORS.length];
  const bg = `var(--color-avatar-${color}-background)`;
  const fg = `var(--color-avatar-${color}-text)`;
  const fontSize = getFontSize(size);

  return (
    <div
      className={className}
      style={{ ...circleStyle, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
      aria-label={name || 'avatar'}
    >
      <span style={{ fontSize, fontFamily: SFT, fontWeight: 400, color: fg, lineHeight: 1, userSelect: 'none' }}>
        {initials}
      </span>
    </div>
  );
}
