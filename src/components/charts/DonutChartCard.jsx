import { useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer,
} from 'recharts';
import { SFT, SFD } from '../../constants/typography';
import ChartCardShell from './ChartCardShell';

const DEFAULT_COLORS = [
  'var(--chart-3)',
  'var(--success-background-strong)',
  'var(--warning-background-strong)',
  'var(--danger-background-strong)',
  'var(--chart-5)',
  'var(--chart-neutral)',
];

function CustomTooltip({ active, payload, total, showPercent }) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  const pct = showPercent && total ? ` (${Math.round(p.value / total * 100)}%)` : '';
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 6,
      padding: '8px 10px',
      fontSize: 12, fontFamily: SFT, color: 'var(--text)',
      boxShadow: 'var(--shadow-md)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ width: 8, height: 8, borderRadius: 2, background: p.payload.color ?? p.color, display: 'inline-block' }} />
        <span>{p.name}: {p.value}{pct}</span>
      </div>
    </div>
  );
}

function LegendItem({ color, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{
        width: 12, height: 12, borderRadius: 3, background: color,
        flexShrink: 0,
      }} />
      <span style={{ fontSize: 13, color: 'var(--text)', fontFamily: SFT }}>{label}</span>
    </div>
  );
}

export default function DonutChartCard({
  title,
  data,
  valueKey = 'value',
  nameKey = 'name',
  centerLabel,
  centerSublabel,
  colors,
  height = 260,
  filterCount,
  showSeeAll = false,
  showMore = false,
  showPercent = false,
  style,
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const palette = colors ?? DEFAULT_COLORS;
  const slices = data.map((d, i) => ({
    ...d,
    color: d.color ?? palette[i % palette.length],
  }));
  const total = slices.reduce((sum, s) => sum + (s[valueKey] ?? 0), 0);
  const opacity = i => hoveredIndex === null || hoveredIndex === i ? 1 : 0.2;

  return (
    <ChartCardShell
      title={title}
      filterCount={filterCount}
      showSeeAll={showSeeAll}
      showMore={showMore}
      style={style}
    >
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
          <ResponsiveContainer width="100%" height={height}>
            <PieChart>
              <Pie
                data={slices}
                dataKey={valueKey}
                nameKey={nameKey}
                innerRadius="60%"
                outerRadius="92%"
                paddingAngle={1}
                stroke="var(--surface)"
                strokeWidth={2}
                startAngle={90}
                endAngle={-270}
                onMouseEnter={(_, i) => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {slices.map((s, i) => (
                  <Cell key={i} fill={s.color} fillOpacity={opacity(i)} style={{ transition: 'fill-opacity 0.15s' }} />
                ))}
              </Pie>
              <RechartsTooltip content={<CustomTooltip total={total} showPercent={showPercent} />} wrapperStyle={{ zIndex: 10 }} />
            </PieChart>
          </ResponsiveContainer>
          {centerLabel != null && (
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              pointerEvents: 'none',
            }}>
              <div style={{
                fontFamily: SFD, fontSize: 32, fontWeight: 400,
                color: 'var(--text)', lineHeight: '36px',
                letterSpacing: '0.2px',
                fontFeatureSettings: "'liga' off, 'clig' off",
              }}>{centerLabel}</div>
              {centerSublabel && (
                <div style={{
                  fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT,
                  marginTop: 2,
                }}>{centerSublabel}</div>
              )}
            </div>
          )}
        </div>
        <div style={{
          display: 'flex', flexDirection: 'column', gap: 12,
          flexShrink: 0, minWidth: 120,
        }}>
          {slices.map(s => (
            <LegendItem key={s[nameKey]} color={s.color} label={s[nameKey]} />
          ))}
        </div>
      </div>
    </ChartCardShell>
  );
}
