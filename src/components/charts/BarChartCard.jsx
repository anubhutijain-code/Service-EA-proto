import { useState } from 'react';
import {
  BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartsTooltip, ResponsiveContainer, LabelList,
} from 'recharts';
import { SFT } from '../../constants/typography';
import ChartCardShell from './ChartCardShell';

const TICK = { fontSize: 11, fill: 'var(--text-disabled)', fontFamily: SFT };

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 6,
      padding: '8px 10px',
      fontSize: 12, fontFamily: SFT, color: 'var(--text)',
      boxShadow: 'var(--shadow-md)',
    }}>
      <div style={{ color: 'var(--text-weak)', marginBottom: 4 }}>{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, background: p.color, display: 'inline-block' }} />
          <span>{p.name}: {p.value}</span>
        </div>
      ))}
    </div>
  );
}

function ValueLabel({ x, y, width, value }) {
  return (
    <text
      x={x + width / 2}
      y={y - 6}
      fill="var(--text)"
      fontSize={11}
      fontFamily={SFT}
      textAnchor="middle"
    >
      {value}
    </text>
  );
}

function LegendItem({ color, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{
        width: 12, height: 12, borderRadius: 3, background: color,
        flexShrink: 0,
      }} />
      <div style={{ fontSize: 13, color: 'var(--text)', fontFamily: SFT, lineHeight: '18px' }}>{label}</div>
    </div>
  );
}

export default function BarChartCard({
  title,
  data,
  xKey,
  seriesA,
  seriesB,
  height = 260,
  filterCount,
  showSeeAll = false,
  showMore = false,
  angledLabels = false,
  barGap = 1,
  style,
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const colorA = seriesA.color ?? 'var(--selected-background-strong)';
  const colorB = seriesB.color ?? 'var(--success-background-strong)';
  const opacity = i => hoveredIndex === null || hoveredIndex === i ? 1 : 0.2;

  return (
    <ChartCardShell
      title={title}
      filterCount={filterCount}
      showSeeAll={showSeeAll}
      showMore={showMore}
      style={style}
    >
      <div style={{ display: 'flex', gap: 16, alignItems: 'stretch' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height={height}>
            <BarChart data={data} margin={{ top: 20, right: 8, bottom: angledLabels ? 0 : 8, left: -16 }} barGap={barGap} onMouseLeave={() => setHoveredIndex(null)}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey={xKey} tick={angledLabels ? { ...TICK, fontSize: 10 } : TICK} axisLine={false} tickLine={false} {...(angledLabels ? { interval: 0, angle: -25, textAnchor: 'end', height: 48 } : {})} />
              <YAxis tick={TICK} axisLine={false} tickLine={false} width={44} />
              <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: 'var(--background-medium)', opacity: 0.5 }} />
              <Bar dataKey={seriesA.key} name={seriesA.label} fill={colorA} radius={[3, 3, 0, 0]} maxBarSize={48} onMouseEnter={(_, i) => setHoveredIndex(i)}>
                {data.map((_, i) => <Cell key={i} fill={colorA} fillOpacity={opacity(i)} style={{ transition: 'fill-opacity 0.15s' }} />)}
                <LabelList dataKey={seriesA.key} content={<ValueLabel />} />
              </Bar>
              <Bar dataKey={seriesB.key} name={seriesB.label} fill={colorB} radius={[3, 3, 0, 0]} maxBarSize={48} onMouseEnter={(_, i) => setHoveredIndex(i)}>
                {data.map((_, i) => <Cell key={i} fill={colorB} fillOpacity={opacity(i)} style={{ transition: 'fill-opacity 0.15s' }} />)}
                <LabelList dataKey={seriesB.key} content={<ValueLabel />} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{
          display: 'flex', flexDirection: 'column', gap: 14,
          justifyContent: 'center', flexShrink: 0, width: 140,
        }}>
          <LegendItem color={colorA} label={seriesA.label} />
          <LegendItem color={colorB} label={seriesB.label} />
        </div>
      </div>
    </ChartCardShell>
  );
}
