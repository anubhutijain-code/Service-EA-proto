import { useState } from 'react';
import { SFT, SFD } from '../../constants/typography';
import { FilterChip } from './ChartCardShell';

export default function MetricCard({
  title,
  value,
  sublabel,
  filterCount,
  style,
}) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
      background: 'var(--surface)',
      borderRadius: 10,
      padding: '20px 24px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      minHeight: 160,
      ...style,
      border: hov ? '1px solid var(--color-border-strong)' : '1px solid var(--color-border)',
      boxShadow: hov ? 'var(--shadow-md)' : 'none',
      transition: 'box-shadow 0.15s, border-color 0.15s',
    }}>
      <p style={{
        fontSize: 14, fontWeight: 500, color: 'var(--text)',
        fontFamily: SFT, lineHeight: '20px', letterSpacing: '-0.2px',
        margin: 0, textAlign: 'center',
      }}>{title}</p>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flex: 1, justifyContent: 'center' }}>
        <div style={{
          fontFamily: SFD, fontSize: 48, fontWeight: 400,
          color: 'var(--text)', lineHeight: '56px',
          letterSpacing: '0.35px',
          fontFeatureSettings: "'liga' off, 'clig' off",
        }}>{value}</div>
        {sublabel && (
          <div style={{
            fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT,
            textAlign: 'center',
          }}>{sublabel}</div>
        )}
      </div>

      {filterCount != null && <FilterChip count={filterCount} />}
    </div>
  );
}
