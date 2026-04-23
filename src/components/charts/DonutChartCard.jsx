import {
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer,
} from 'recharts';
import { SFT, SFD } from '../../constants/typography';
import ChartCardShell from './ChartCardShell';

const DEFAULT_COLORS = [
  'var(--selected-background-strong)',
  'var(--success-background-strong)',
  'var(--danger-background-strong)',
  'var(--warning-background-strong)',
  'var(--chart-4)',
  'var(--chart-6)',
];

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const p = payload[0];
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 6,
      padding: '8px 10px',
      fontSize: 12, fontFamily: SFT, color: 'var(--text)',
      boxShadow: 'var(--shadow-md)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ width: 8, height: 8, borderRadius: 2, background: p.payload.color ?? p.color, display: 'inline-block' }} />
        <span>{p.name}: {p.value}</span>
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
  style,
}) {
  const palette = colors ?? DEFAULT_COLORS;
  const slices = data.map((d, i) => ({
    ...d,
    color: d.color ?? palette[i % palette.length],
  }));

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
              >
                {slices.map((s, i) => <Cell key={i} fill={s.color} />)}
              </Pie>
              <RechartsTooltip content={<CustomTooltip />} />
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
