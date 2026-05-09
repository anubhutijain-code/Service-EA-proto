import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip as RechartsTooltip, ResponsiveContainer,
} from 'recharts';
import { SFT } from '../../constants/typography';
import ChartCardShell from './ChartCardShell';

const TICK = { fontSize: 10, fill: 'var(--text-disabled)', fontFamily: SFT };

function formatK(v) {
  if (v == null) return '';
  if (Math.abs(v) >= 1000) return `${(v / 1000).toFixed(0)}k`;
  return String(v);
}

function CustomTooltip({ active, payload, label, formatValue }) {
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
          <span>{p.name}: {formatValue ? formatValue(p.value) : p.value}</span>
        </div>
      ))}
    </div>
  );
}

function InlineLegend({ actualColor, actualLabel, referenceColor, referenceLabel }) {
  const item = (color, label) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT }}>
      <span style={{ width: 12, height: 10, background: color, borderRadius: 2, display: 'inline-block' }} />
      {label}
    </span>
  );
  return (
    <div style={{
      position: 'absolute', right: 12, bottom: 4,
      display: 'flex', gap: 14, alignItems: 'center',
      pointerEvents: 'none',
    }}>
      {item(referenceColor, referenceLabel)}
      {item(actualColor, actualLabel)}
    </div>
  );
}

export default function AreaChartCard({
  title,
  data,
  xKey,
  actualKey,
  actualLabel = 'Actual',
  referenceKey,
  referenceLabel = 'Target',
  yUnit,
  yAxisLabel,
  height = 260,
  filterCount,
  showSeeAll = false,
  showMore = false,
  style,
  actualColor: actualColorProp,
  actualFillOpacity = 0.12,
  actualStrokeDasharray,
  referenceColor: referenceColorProp,
  referenceFillOpacity = 0.08,
  referenceStrokeWidth = 1,
  referenceStrokeDasharray = '4 3',
}) {
  const actualColor = actualColorProp ?? 'var(--chart-2)';
  const referenceColor = referenceColorProp ?? 'var(--chart-neutral)';

  const formatValue = v => yUnit === 'k' ? formatK(v) : v;

  return (
    <ChartCardShell
      title={title}
      filterCount={filterCount}
      showSeeAll={showSeeAll}
      showMore={showMore}
      style={style}
    >
      <div style={{ position: 'relative' }}>
        {yAxisLabel && (
          <div style={{
            position: 'absolute', left: 0, top: 2,
            fontSize: 10, color: 'var(--text-weak)', fontFamily: SFT,
          }}>{yAxisLabel}</div>
        )}
        <ResponsiveContainer width="100%" height={height}>
          <AreaChart data={data} margin={{ top: 20, right: 16, bottom: 20, left: -8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
            <XAxis
              dataKey={xKey}
              tick={{ ...TICK, angle: -45, textAnchor: 'end' }}
              axisLine={false}
              tickLine={false}
              interval={0}
              height={40}
            />
            <YAxis
              tick={TICK}
              axisLine={false}
              tickLine={false}
              width={48}
              tickFormatter={v => yUnit === 'k' ? formatK(v) : String(v)}
            />
            <RechartsTooltip content={<CustomTooltip formatValue={formatValue} />} />
            {referenceKey && (
              <Area
                type="monotone"
                dataKey={referenceKey}
                name={referenceLabel}
                stroke={referenceColor}
                strokeWidth={referenceStrokeWidth}
                strokeDasharray={referenceStrokeDasharray}
                fill={referenceColor}
                fillOpacity={referenceFillOpacity}
                isAnimationActive={false}
              />
            )}
            <Area
              type="monotone"
              dataKey={actualKey}
              name={actualLabel}
              stroke={actualColor}
              strokeWidth={2}
              strokeDasharray={actualStrokeDasharray}
              fill={actualColor}
              fillOpacity={actualFillOpacity}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
        <InlineLegend
          actualColor={actualColor}
          actualLabel={actualLabel}
          referenceColor={referenceColor}
          referenceLabel={referenceLabel}
        />
      </div>
    </ChartCardShell>
  );
}
