import { useState } from 'react';
import { SFT } from '../../constants/typography';

function FilterIcon() {
  return (
    <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M1 3h12M3.5 7h7M6 11h2" />
    </svg>
  );
}

export function FilterChip({ count = 1 }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      height: 24, padding: '0 10px',
      background: 'var(--surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 999,
      fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT,
    }}>
      <FilterIcon />
      {count} {count === 1 ? 'Filter' : 'Filters'}
    </span>
  );
}

export function MoreLink() {
  return (
    <span style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT, cursor: 'pointer' }}>
      + more
    </span>
  );
}

export function SeeAllButton() {
  return (
    <button type="button" style={{
      height: 28, padding: '0 12px',
      background: 'var(--surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 6,
      fontSize: 12, color: 'var(--text)', fontFamily: SFT, fontWeight: 400,
      cursor: 'pointer',
    }}>
      See all
    </button>
  );
}

export default function ChartCardShell({
  title,
  children,
  filterCount,
  showSeeAll = false,
  showMore = false,
  style,
  bodyStyle,
}) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
      background: 'var(--surface)',
      borderRadius: 10,
      padding: '20px 24px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      height: '100%',
      boxSizing: 'border-box',
      ...style,
      border: hov ? '1px solid var(--color-border-strong)' : '1px solid var(--color-border)',
      boxShadow: hov ? 'var(--shadow-md)' : 'none',
      transition: 'box-shadow 0.15s, border-color 0.15s',
    }}>
      {title && (
        <p style={{
          fontSize: 16, fontWeight: 500, color: 'var(--text)',
          fontFamily: SFT, lineHeight: '20px', letterSpacing: '-0.32px',
          fontFeatureSettings: "'liga' off, 'clig' off",
          margin: 0,
        }}>{title}</p>
      )}

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', ...bodyStyle }}>
        {children}
      </div>

      {(filterCount != null || showSeeAll || showMore) && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 8,
        }}>
          <div>{filterCount != null ? <FilterChip count={filterCount} /> : <span />}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {showMore && <MoreLink />}
            {showSeeAll && <SeeAllButton />}
          </div>
        </div>
      )}
    </div>
  );
}
