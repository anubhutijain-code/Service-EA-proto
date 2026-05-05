import { useVersion } from '../contexts/VersionContext';

const VERSIONS = ['ea-mvp', 'ea-ideal', 'vision'];
const LABELS = { 'ea-mvp': 'EA-MVP', 'ea-ideal': 'EA-Ideal', vision: 'Vision' };

export default function VersionToggle() {
  const { version, setVersion } = useVersion();

  return (
    <div style={{
      position: 'fixed',
      right: 24,
      bottom: 24,
      zIndex: 200,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: 6,
    }}>
      <span style={{
        fontSize: 9,
        fontWeight: 600,
        letterSpacing: '0.08em',
        color: 'var(--text-disabled)',
        textTransform: 'uppercase',
      }}>
        Proto version
      </span>
      <div style={{
        display: 'flex',
        borderRadius: 20,
        border: '1px solid var(--border)',
        background: 'var(--surface)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
        overflow: 'hidden',
      }}>
        {VERSIONS.map((v, i) => (
          <button
            key={v}
            onClick={() => setVersion(v)}
            style={{
              padding: '5px 12px',
              fontSize: 12,
              fontWeight: version === v ? 600 : 400,
              fontFamily: 'inherit',
              background: version === v ? 'var(--text)' : 'transparent',
              color: version === v ? 'var(--surface)' : 'var(--text-weak)',
              border: 'none',
              borderLeft: i > 0 ? '1px solid var(--border)' : 'none',
              cursor: 'pointer',
              transition: 'background 0.15s, color 0.15s',
              lineHeight: '20px',
            }}
          >
            {LABELS[v]}
          </button>
        ))}
      </div>
    </div>
  );
}
