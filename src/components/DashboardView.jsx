import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import './_deflection_volume_card.scss';
import {
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer, Label,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  BarChart, Bar, Legend, LabelList,
  AreaChart, Area,
  Treemap, ReferenceArea,
} from 'recharts';
import { DASHBOARD_DATA, QUEUE_OPTIONS, TICKET_RESOLUTION_BY_TYPE, KB_PERFORMANCE, TEAM_DATA, TICKET_TOPICS, EA_OVERVIEW_DATA, TOPIC_TREND, TOPIC_TREND_DAILY } from '../data/dashboard';
import { SFT } from '../constants/typography';
import { useVersion } from '../contexts/VersionContext';
import { BarChartCard, DonutChartCard, AreaChartCard, MetricCard, ChartCardShell } from './charts';
import Avatar from './ui/Avatar';
import { ReactGridLayout as GridLayout, WidthProvider } from 'react-grid-layout/legacy';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const TICK = { fontSize: 11, fill: 'var(--text-disabled)', fontFamily: SFT };
const CARD = {
  background: 'var(--background-weak)',
  border: '1px solid var(--color-border)',
  borderRadius: 8,
};

// ─── Icons ─────────────────────────────────────────────────────────────────────

function AiGradientIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" style={{ flexShrink: 0 }}>
      <defs>
        <linearGradient id="aiGradDash" x1="3.375" y1="3.1875" x2="9.904" y2="10.437" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF594B" /><stop offset="1" stopColor="#4786FF" />
        </linearGradient>
      </defs>
      <path d="M8.8125 0H8.1875C8.1875 0.580161 7.95703 1.13656 7.5468 1.5468C7.13656 1.95703 6.58016 2.1875 6 2.1875V2.8125C6.58016 2.8125 7.13656 3.04297 7.5468 3.4532C7.95703 3.86344 8.1875 4.41984 8.1875 5H8.8125C8.8125 4.41984 9.04297 3.86344 9.4532 3.4532C9.86344 3.04297 10.4198 2.8125 11 2.8125V2.1875C10.4198 2.1875 9.86344 1.95703 9.4532 1.5468C9.04297 1.13656 8.8125 0.580161 8.8125 0ZM6.5 5.125C4.8335 5.125 3.875 4.1665 3.875 2.5H3.125C3.125 4.1665 2.1665 5.125 0.5 5.125V5.875C2.1665 5.875 3.125 6.8335 3.125 8.5H3.875C3.875 6.8335 4.8335 5.875 6.5 5.875V5.125ZM7.8125 7H7.1875C7.1875 7.28727 7.13092 7.57172 7.02099 7.83712C6.91105 8.10252 6.74992 8.34367 6.5468 8.5468C6.34367 8.74992 6.10252 8.91105 5.83712 9.02099C5.57172 9.13092 5.28727 9.1875 5 9.1875V9.8125C5.58016 9.8125 6.13656 10.043 6.5468 10.4532C6.95703 10.8634 7.1875 11.4198 7.1875 12H7.8125C7.8125 11.4198 8.04297 10.8634 8.4532 10.4532C8.86344 10.043 9.41984 9.8125 10 9.8125V9.1875C9.41984 9.1875 8.86344 8.95703 8.4532 8.5468C8.04297 8.13656 7.8125 7.58016 7.8125 7Z" fill="url(#aiGradDash)" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 12 12" width="10" height="10" fill="currentColor" aria-hidden="true">
      <path d="M9.09 3.93L6 6.52 2.91 3.93a.75.75 0 10-.97 1.14l3.58 3a.75.75 0 001.0 0l3.57-3a.75.75 0 10-.97-1.14z" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d="M1 3h12M3.5 7h7M6 11h2" />
    </svg>
  );
}

function TrendUp({ color = 'currentColor', size = 10 }) {
  return (
    <svg viewBox="0 0 10 10" width={size} height={size} fill={color} aria-hidden="true">
      <path d="M5 1L9 5.5H6.5V9h-3V5.5H1L5 1Z" />
    </svg>
  );
}

function TrendDown({ color = 'currentColor', size = 10 }) {
  return (
    <svg viewBox="0 0 10 10" width={size} height={size} fill={color} aria-hidden="true">
      <path d="M5 9L1 4.5H3.5V1h3v3.5H9L5 9Z" />
    </svg>
  );
}

// ─── Shared helpers ────────────────────────────────────────────────────────────

function ChartCard({ title, subtitle, children, style }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        ...CARD, padding: '20px 24px', ...style,
        border: hov ? '1px solid var(--color-border-strong)' : '1px solid var(--color-border)',
        boxShadow: hov ? 'var(--shadow-md)' : 'none',
        transition: 'box-shadow 0.15s, border-color 0.15s',
      }}>
      <p style={{ fontSize: 16, fontWeight: 500, color: 'var(--text)', fontFamily: SFT, lineHeight: '20px', letterSpacing: '-0.32px', fontFeatureSettings: "'liga' off, 'clig' off", margin: '0 0 2px' }}>{title}</p>
      {subtitle && <p style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT, margin: '0 0 16px' }}>{subtitle}</p>}
      {children}
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ ...CARD, padding: '8px 12px', boxShadow: 'var(--shadow-md)', fontFamily: SFT, fontSize: 12 }}>
      {label && <p style={{ color: 'var(--text-weak)', marginBottom: 4, fontSize: 11 }}>{label}</p>}
      {payload.map((item, i) => (
        <p key={i} style={{ color: item.color || 'var(--text)', margin: '2px 0', fontWeight: 500 }}>
          {item.name}: {item.value ?? '—'}
        </p>
      ))}
    </div>
  );
}

// ─── KPI Card — borderless + sparkline ────────────────────────────────────────

function KpiCard({ label, value, trend, trendGood, spark = [] }) {
  const [hov, setHov] = useState(false);
  const trendColor  = trendGood ? 'var(--success-text)' : 'var(--danger-text)';
  const strokeColor = 'var(--selected-background-strong)';
  const trendPrefix = trendGood ? '↑' : '↓';
  const data = spark.map((v, i) => ({ i, v }));
  const minV = Math.min(...spark);
  const maxV = Math.max(...spark);
  const pad  = (maxV - minV) * 0.25 || 1;
  const domain = [minV - pad, maxV + pad];

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: 'var(--background-weak)',
        borderRadius: 10,
        padding: '18px 20px',
        border: hov ? '1px solid var(--color-border-strong)' : '1px solid var(--color-border)',
        boxShadow: hov ? 'var(--shadow-md)' : 'none',
        transition: 'box-shadow 0.15s, border-color 0.15s',
      }}>
      <p style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT, margin: '0 0 8px', lineHeight: '16px' }}>{label}</p>
      <p style={{ fontFamily: '"SF Pro Display"', fontSize: 48, fontWeight: 400, color: 'var(--text)', lineHeight: '56px', letterSpacing: '0.35px', margin: '0 0 6px', fontFeatureSettings: "'liga' off, 'clig' off" }}>{value}</p>
      <p style={{ fontSize: 12, color: trendColor, fontFamily: SFT, margin: 0, lineHeight: '18px' }}>
        {trendPrefix} {trend}
      </p>
    </div>
  );
}

// ─── Topic Volume Card ─────────────────────────────────────────────────────────

// Blue scale: index 0 = highest volume (darkest) → index 7 = lowest (lightest)
const TOPIC_BLUES = [
  'var(--chart-0)', 'var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)',
  'var(--chart-4)', 'var(--chart-5)', 'var(--chart-6)', 'var(--chart-7)',
];

function TreemapContent(props) {
  const { x, y, width, height, name, count, sla, colorIdx } = props;
  if (!width || !height || width < 4 || height < 4) return null;
  const bg = TOPIC_BLUES[colorIdx ?? 0];
  const isDarkTheme = document.documentElement.getAttribute('data-theme') === 'dark';
  const idx = colorIdx ?? 0;
  const needsWhiteText = isDarkTheme ? idx >= 3 : idx < 5;
  const textFill = needsWhiteText ? 'white' : 'var(--text)';
  return (
    <g>
      <rect
        x={x + 1} y={y + 1}
        width={Math.max(0, width - 2)} height={Math.max(0, height - 2)}
        fill={bg} rx={4}
      />
      {width > 52 && height > 28 && (
        <text x={x + 9} y={y + 18} fill={textFill} fontSize={11} fontWeight={600} fontFamily={SFT} style={{ userSelect: 'none' }}>
          {name}
        </text>
      )}
      {width > 52 && height > 44 && (
        <text x={x + 9} y={y + 32} fill={textFill} fontSize={10} opacity={0.8} fontFamily={SFT} style={{ userSelect: 'none' }}>
          {count} requests
        </text>
      )}
      {width > 52 && height > 58 && (
        <text x={x + 9} y={y + 46} fill={textFill} fontSize={10} opacity={0.7} fontFamily={SFT} style={{ userSelect: 'none' }}>
          {sla}% SLA
        </text>
      )}
    </g>
  );
}

function TopicVolumeCard() {
  const treemapData = TICKET_TOPICS.map((t, i) => ({
    name: t.name, count: t.count, sla: t.sla, colorIdx: i, value: t.count,
  }));

  return (
    <div style={{ ...CARD, display: 'flex', height: 480, overflow: 'hidden' }}>

      {/* ── Left: treemap ──────────────────────────────────────────────── */}
      <div style={{ flex: '0 0 60%', borderRight: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px 8px', flexShrink: 0 }}>
          <p style={{ fontSize: 16, fontWeight: 500, color: 'var(--text)', fontFamily: SFT, lineHeight: '20px', letterSpacing: '-0.32px', fontFeatureSettings: "'liga' off, 'clig' off", margin: '0 0 1px' }}>Request topics</p>
          <p style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT, margin: 0 }}>Volume by category · this month</p>
        </div>
        <div style={{ flex: 1, minHeight: 0, padding: '0 16px 16px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <Treemap
              data={treemapData}
              dataKey="value"
              aspectRatio={1.4}
              content={<TreemapContent />}
              isAnimationActive={false}
            />
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Right: sparkline rows ──────────────────────────────────────── */}
      <div style={{ flex: '0 0 40%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '14px 20px 8px', flexShrink: 0 }}>
          <p style={{ fontSize: 16, fontWeight: 500, color: 'var(--text)', fontFamily: SFT, lineHeight: '20px', letterSpacing: '-0.32px', fontFeatureSettings: "'liga' off, 'clig' off", margin: '0 0 1px' }}>7-day trend</p>
          <p style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT, margin: 0 }}>Daily request volume per topic</p>
        </div>
        <div style={{ flex: 1, padding: '0 16px', display: 'flex', flexDirection: 'column' }}>
          {TICKET_TOPICS.map((topic, i) => (
            <div key={topic.name} style={{
              flex: 1, display: 'flex', alignItems: 'center', gap: 8,
              borderBottom: i < TICKET_TOPICS.length - 1 ? '1px solid var(--color-border)' : 'none',
              minHeight: 0,
            }}>
              <span style={{ width: 86, fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT, flexShrink: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {topic.name}
              </span>
              <div style={{ flex: 1, minWidth: 0, height: 26 }}>
                <ResponsiveContainer width="100%" height={26}>
                  <AreaChart data={topic.spark.map((v, idx) => ({ i: idx, v }))} margin={{ top: 2, right: 0, bottom: 2, left: 0 }}>
                    <YAxis domain={['dataMin - 2', 'dataMax + 2']} hide />
                    <Area
                      type="monotone" dataKey="v"
                      stroke={TOPIC_BLUES[i]} fill={TOPIC_BLUES[i]}
                      fillOpacity={0.18} strokeWidth={1.5}
                      dot={false} isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <span style={{ width: 28, fontSize: 11, fontWeight: 600, color: 'var(--text)', fontFamily: SFT, textAlign: 'right', flexShrink: 0 }}>
                {topic.count}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// ─── Period filter button (EA) ──────────────────────────────────────────────────

function PeriodFilterButton({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handler(e) {
      if (open && !ref.current?.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          height: 32, padding: '0 10px',
          fontFamily: SFT, fontSize: 13, fontWeight: 500,
          border: 'none', borderRadius: 6, cursor: 'pointer',
          background: value ? 'var(--selected-background)' : 'var(--background-medium)',
          color: value ? 'var(--selected-text)' : 'var(--text)',
          transition: 'background 0.1s, color 0.1s',
        }}
      >
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <path d="M2 4h12M5 8h6M7 12h2" />
        </svg>
        {value || 'All time'}
        {value ? (
          <svg
            viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"
            style={{ marginLeft: -2, cursor: 'pointer' }}
            onMouseDown={e => { e.stopPropagation(); e.preventDefault(); onChange(null); setOpen(false); }}
          >
            <path d="M2 2l8 8M10 2l-8 8" />
          </svg>
        ) : (
          <svg viewBox="0 0 12 12" width="10" height="10" fill="currentColor" aria-hidden="true" style={{ marginLeft: -2 }}>
            <path d="M9.09 3.93L6 6.52 2.91 3.93a.75.75 0 10-.97 1.14l3.58 3a.75.75 0 001.0 0l3.57-3a.75.75 0 10-.97-1.14z" />
          </svg>
        )}
      </button>

      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 4px)', left: 0,
          background: 'var(--background-weak)', border: '1px solid var(--color-border)',
          borderRadius: 8, boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
          zIndex: 50, minWidth: 160, paddingBlock: 4,
        }}>
          {OVERVIEW_PERIODS.map(p => {
            const active = p === value;
            return (
              <button
                key={p}
                type="button"
                onMouseDown={e => { e.preventDefault(); onChange(p); setOpen(false); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  width: '100%', textAlign: 'left', padding: '7px 12px',
                  fontFamily: SFT, fontSize: 13,
                  color: active ? 'var(--selected-text)' : 'var(--text-weak)',
                  fontWeight: active ? 500 : 400,
                  background: active ? 'var(--selected-background)' : 'transparent',
                  border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
                  transition: 'background 0.1s',
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--background-medium)'; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = active ? 'var(--selected-background)' : 'transparent'; }}
              >
                {active ? (
                  <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M2 6l3 3 5-5" />
                  </svg>
                ) : <span style={{ width: 11, flexShrink: 0 }} />}
                {p}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Queue dropdown ─────────────────────────────────────────────────────────────

function QueueDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  function handleBlur(e) { if (!ref.current?.contains(e.relatedTarget)) setOpen(false); }
  const label = QUEUE_OPTIONS.find(o => o.id === value)?.label ?? 'All Queues';
  return (
    <div ref={ref} tabIndex="-1" onBlur={handleBlur} style={{ position: 'relative' }}>
      <button type="button" onClick={() => setOpen(o => !o)}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'var(--background-weak)'; }}
        style={{
          height: 30, padding: '0 10px', display: 'flex', alignItems: 'center', gap: 5,
          fontSize: 12, fontFamily: SFT, fontWeight: 500, color: 'var(--text)',
          background: 'var(--background-weak)', border: '1px solid var(--color-border)',
          borderRadius: 6, cursor: 'pointer', transition: 'background 0.1s',
        }}>
        {label}<ChevronDownIcon />
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: '100%', right: 0, marginTop: 4,
          background: 'var(--background-weak)', border: '1px solid var(--color-border)',
          borderRadius: 8, boxShadow: 'var(--shadow-md)', zIndex: 30, minWidth: 150, paddingBlock: 4,
        }}>
          {QUEUE_OPTIONS.map(opt => (
            <button key={opt.id} type="button"
              onMouseDown={e => { e.preventDefault(); onChange(opt.id); setOpen(false); }}
              onMouseEnter={e => { if (opt.id !== value) e.currentTarget.style.background = 'var(--background-medium)'; }}
              onMouseLeave={e => { if (opt.id !== value) e.currentTarget.style.background = 'transparent'; }}
              style={{
                display: 'block', width: '100%', textAlign: 'left', padding: '7px 14px',
                fontSize: 13, fontFamily: SFT,
                color: opt.id === value ? 'var(--text)' : 'var(--text-weak)',
                fontWeight: opt.id === value ? 500 : 400,
                background: opt.id === value ? 'var(--background-medium)' : 'transparent',
                border: 'none', cursor: 'pointer', transition: 'background 0.1s',
              }}
            >{opt.label}</button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Donut center label ────────────────────────────────────────────────────────

function DonutCenter({ viewBox, total }) {
  const { cx, cy } = viewBox;
  return (
    <text textAnchor="middle" dominantBaseline="middle">
      <tspan x={cx} y={cy - 7} fontSize="20" fontWeight="700" fill="var(--text)" fontFamily={SFT}>{total}</tspan>
      <tspan x={cx} y={cy + 11} fontSize="10" fill="var(--text-disabled)" fontFamily={SFT}>requests</tspan>
    </text>
  );
}

// ─── Automation Coverage card ──────────────────────────────────────────────────

function AutomationCoverageCard({ data }) {
  const pct = Math.round((data.aiResolved + data.ruleBased) / data.total * 100);
  return (
    <ChartCard title="Automation Coverage" subtitle="% requests resolved by AI or rules">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <AiGradientIcon />
          <span style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT }}>Automated Resolution</span>
        </div>
        <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)', fontFamily: SFT }}>{pct}%</span>
      </div>
      <div style={{ height: 5, borderRadius: 3, background: 'var(--background-strong)', overflow: 'hidden', marginBottom: 18 }}>
        <div style={{ height: '100%', width: `${pct}%`, background: 'var(--selected-background-strong)', borderRadius: 3, transition: 'width 0.4s' }} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {[['AI-Resolved', data.aiResolved], ['Rule-Based', data.ruleBased]].map(([label, val]) => (
          <div key={label} style={{ background: 'var(--background-medium)', borderRadius: 6, padding: '10px 14px' }}>
            <p style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT, margin: '0 0 3px' }}>{label}</p>
            <p style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)', fontFamily: SFT, margin: 0, lineHeight: 1 }}>{val}</p>
          </div>
        ))}
      </div>
    </ChartCard>
  );
}

// ─── Integrations Card (dashboard) ────────────────────────────────────────────

const CONNECTED_INTEGRATIONS = [
  { id: 'okta',  name: 'Okta'          },
  { id: 'ms365', name: 'Microsoft 365' },
];
const RECOMMENDED_INTEGRATIONS = [
  { id: 'workday', name: 'Workday', desc: 'Auto-provision accounts on hire — estimated 8 fewer tickets/week' },
  { id: 'slack',   name: 'Slack',   desc: 'Surface SLA alerts in team channels — reduce response lag by ~40 min' },
];

function SlackLogo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M6.72313 20.2219C6.72313 22.0721 5.21173 23.5835 3.36156 23.5835C1.5114 23.5835 0 22.0721 0 20.2219C0 18.3718 1.5114 16.8604 3.36156 16.8604H6.72313V20.2219Z" fill="#E01E5A"/>
      <path d="M8.41602 20.2219C8.41602 18.3718 9.92742 16.8604 11.7776 16.8604C13.6277 16.8604 15.1391 18.3718 15.1391 20.2219V28.6389C15.1391 30.489 13.6277 32.0004 11.7776 32.0004C9.92742 32.0004 8.41602 30.489 8.41602 28.6389V20.2219Z" fill="#E01E5A"/>
      <path d="M11.7776 6.72313C9.92742 6.72313 8.41602 5.21173 8.41602 3.36156C8.41602 1.5114 9.92742 0 11.7776 0C13.6277 0 15.1391 1.5114 15.1391 3.36156V6.72313H11.7776Z" fill="#36C5F0"/>
      <path d="M11.7785 8.41699C13.6287 8.41699 15.1401 9.92839 15.1401 11.7786C15.1401 13.6287 13.6287 15.1401 11.7785 15.1401H3.36156C1.5114 15.1401 0 13.6287 0 11.7786C0 9.92839 1.5114 8.41699 3.36156 8.41699H11.7785Z" fill="#36C5F0"/>
      <path d="M25.2793 11.7776C25.2793 9.92742 26.7907 8.41602 28.6409 8.41602C30.491 8.41602 32.0024 9.92742 32.0024 11.7776C32.0024 13.6277 30.491 15.1391 28.6409 15.1391H25.2793V11.7776Z" fill="#2EB67D"/>
      <path d="M23.5825 11.7785C23.5825 13.6287 22.0711 15.1401 20.2209 15.1401C18.3708 15.1401 16.8594 13.6287 16.8594 11.7785V3.36156C16.8594 1.5114 18.3708 0 20.2209 0C22.0711 0 23.5825 1.5114 23.5825 3.36156V11.7785Z" fill="#2EB67D"/>
      <path d="M20.2209 25.2773C22.0711 25.2773 23.5825 26.7887 23.5825 28.6389C23.5825 30.4891 22.0711 32.0005 20.2209 32.0005C18.3708 32.0005 16.8594 30.4891 16.8594 28.6389V25.2773H20.2209Z" fill="#ECB22E"/>
      <path d="M20.2209 23.5835C18.3708 23.5835 16.8594 22.0721 16.8594 20.2219C16.8594 18.3718 18.3708 16.8604 20.2209 16.8604H28.6379C30.488 16.8604 31.9994 18.3718 31.9994 20.2219C31.9994 22.0721 30.488 23.5835 28.6379 23.5835H20.2209Z" fill="#ECB22E"/>
    </svg>
  );
}
function WorkdayLogo({ size = 28 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ borderRadius: 6, flexShrink: 0 }}>
      <rect width="24" height="24" rx="5" fill="#F7941D"/>
      <path d="M5 15L8 8l3 5 3-5 3 7" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}
function OktaLogo({ size = 28 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ borderRadius: 6, flexShrink: 0 }}>
      <rect width="24" height="24" rx="5" fill="#007DC1"/>
      <circle cx="12" cy="12" r="5" stroke="white" strokeWidth="1.8" fill="none"/>
      <circle cx="12" cy="12" r="2" fill="white"/>
    </svg>
  );
}
function Microsoft365Logo({ size = 28 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ borderRadius: 6, flexShrink: 0 }}>
      <rect width="24" height="24" rx="5" fill="#fff" stroke="#E5E7EB" strokeWidth="0.75"/>
      <rect x="5"  y="5"  width="6" height="6" rx="1" fill="#F25022"/>
      <rect x="13" y="5"  width="6" height="6" rx="1" fill="#7FBA00"/>
      <rect x="5"  y="13" width="6" height="6" rx="1" fill="#00A4EF"/>
      <rect x="13" y="13" width="6" height="6" rx="1" fill="#FFB900"/>
    </svg>
  );
}

const DASH_LOGO = {
  okta: <OktaLogo size={20} />, ms365: <Microsoft365Logo size={20} />,
  workday: <WorkdayLogo size={32} />, slack: <SlackLogo size={28} />,
};

function DashRecommendedTile({ item }) {
  const [hov, setHov] = useState(false);
  return (
    <div role="button" tabIndex={0} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: hov ? 'var(--background-medium)' : 'var(--surface)', borderRadius: 8, padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8, cursor: 'pointer', transition: 'background 0.1s' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 36, height: 36, borderRadius: 8, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {DASH_LOGO[item.id]}
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', fontFamily: SFT, lineHeight: '18px' }}>{item.name}</span>
      </div>
      <p style={{ fontSize: 12, color: 'var(--text-weak)', margin: 0, lineHeight: '17px', fontFamily: SFT }}>{item.desc}</p>
    </div>
  );
}

function DashIntegrationsCard() {
  return (
    <div style={{ ...CARD, overflow: 'hidden' }}>
      <div style={{ padding: '20px 20px 18px' }}>
        <p style={{ fontSize: 16, fontWeight: 500, color: 'var(--text)', fontFamily: SFT, lineHeight: '20px', letterSpacing: '-0.32px', fontFeatureSettings: "'liga' off, 'clig' off", margin: '0 0 10px' }}>Integrations</p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 12 }}>
          <span style={{ fontFamily: SFT, fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>23pp</span>
          <span style={{ fontSize: 14, color: 'var(--text-weak)', fontFamily: SFT }}>of AI deflection driven by integrations</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 11, color: 'var(--text-disabled)', fontFamily: SFT }}>Connected</span>
          {CONNECTED_INTEGRATIONS.map(int => (
            <div key={int.id} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '3px 8px 3px 4px', borderRadius: 20, background: 'var(--background-medium)', border: '1px solid var(--color-border)' }}>
              {DASH_LOGO[int.id]}
              <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text)', fontFamily: SFT }}>{int.name}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background: 'var(--background-medium)', padding: '14px 20px 20px', borderTop: '1px solid var(--color-border)' }}>
        <p style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', fontFamily: SFT, margin: '0 0 12px' }}>Recommended integrations</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {RECOMMENDED_INTEGRATIONS.map(item => <DashRecommendedTile key={item.id} item={item} />)}
        </div>
      </div>
    </div>
  );
}

// ─── Ticket Resolution by Type ─────────────────────────────────────────────────

const COL  = 'text-xs font-medium text-text-weak px-2 py-2 text-left whitespace-nowrap flex items-center';
const divStyle = { borderRight: '1px solid var(--color-border)' };

function TicketResolutionTable() {
  const rows = TICKET_RESOLUTION_BY_TYPE;
  return (
    <div style={{ ...CARD, overflow: 'hidden' }}>
      <div style={{ padding: '20px 24px 16px' }}>
        <p style={{ fontSize: 16, fontWeight: 500, color: 'var(--text)', fontFamily: SFT, lineHeight: '20px', letterSpacing: '-0.32px', fontFeatureSettings: "'liga' off, 'clig' off", margin: '0 0 3px' }}>Request Resolution by Type</p>
        <p style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT, margin: 0 }}>Detailed breakdown of resolution methods by request category</p>
      </div>

      <div style={{ padding: '0 24px' }}>
      {/* Column headers — no background */}
      <div className="flex items-center w-full" style={{ borderBottom: '1px solid var(--color-border)' }}>
        <div className={COL} style={{ ...divStyle, flex: 1 }}>Request Type</div>
        <div className={`${COL} w-[110px] text-right`} style={divStyle}>Total</div>
        <div className={`${COL} w-[110px] text-right`} style={divStyle}>AI Self-Service</div>
        <div className={`${COL} w-[110px] text-right`} style={divStyle}>AI-Assisted</div>
        <div className={`${COL} w-[110px] text-right`} style={divStyle}>Human Only</div>
        <div className={`${COL} w-[110px] text-right`}>Avg Time</div>
      </div>

      {/* Rows */}
      {rows.map((row, i) => (
        <div key={i}
          className="group flex items-stretch w-full bg-background-weak hover:bg-background-medium transition-colors"
          style={{ borderBottom: '1px solid var(--color-border)' }}>
          <div className="px-2 flex flex-col justify-center" style={{ flex: 1, ...divStyle, paddingTop: 8, paddingBottom: 8, minHeight: 52 }}>
            <p style={{ fontSize: 14, color: 'var(--text)', fontFamily: SFT, margin: 0, lineHeight: '22px' }}>{row.type}</p>
            {row.insight && (
              <p style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT, margin: '2px 0 0', lineHeight: '18px' }}>{row.insight}</p>
            )}
          </div>
          <div className="flex items-center justify-end px-4 w-[110px]" style={divStyle}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', fontFamily: SFT }}>{row.total}</span>
          </div>
          <div className="flex flex-col justify-center items-end px-4 w-[110px]" style={divStyle}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', fontFamily: SFT }}>{row.aiSelf.count}</span>
            <span style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT }}>{row.aiSelf.pct}%</span>
          </div>
          <div className="flex flex-col justify-center items-end px-4 w-[110px]" style={divStyle}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', fontFamily: SFT }}>{row.aiAssisted.count}</span>
            <span style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT }}>{row.aiAssisted.pct}%</span>
          </div>
          <div className="flex flex-col justify-center items-end px-4 w-[110px]" style={divStyle}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', fontFamily: SFT }}>{row.humanOnly.count}</span>
            <span style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT }}>{row.humanOnly.pct}%</span>
          </div>
          <div className="flex flex-col justify-center items-end px-4 w-[110px]">
            <span style={{ fontSize: 14, color: 'var(--text)', fontFamily: SFT, marginBottom: 4 }}>{row.avgTime}</span>
            <div style={{ height: 3, borderRadius: 2, background: 'var(--background-strong)', overflow: 'hidden', width: 56 }}>
              <div style={{ height: '100%', width: `${row.avgTimePct}%`, background: 'var(--selected-background-strong)', borderRadius: 2 }} />
            </div>
          </div>
        </div>
      ))}
      </div>
    </div>
  );
}

// ─── KB Performance ─────────────────────────────────────────────────────────────

const KB_INSIGHTS = [
  {
    id: 'kb-001',
    category: 'Content gap',
    impact: 'high',
    gap: 'No guidance on MFA re-enrollment after device replacement',
    ticketCount: 8,
    suggestion: 'Create article: MFA Device Re-enrollment After Hardware Replacement',
  },
  {
    id: 'kb-002',
    category: 'Action gap',
    impact: 'high',
    gap: 'Salesforce login article missing SSO troubleshooting steps — low deflect rate',
    ticketCount: 12,
    suggestion: 'Add SSO and MFA reset instructions to Salesforce Login Issues article',
  },
  {
    id: 'kb-003',
    category: 'Content gap',
    impact: 'medium',
    gap: 'VPN article screenshots outdated — reported in 12 recent tickets',
    ticketCount: 12,
    suggestion: 'Update VPN Setup screenshots for latest client version',
  },
];

const KB_CAT_STYLES = {
  'Content gap': { bg: 'var(--warning-background-strong)', color: 'var(--warning-text)' },
  'Action gap':  { bg: 'var(--danger-background)',  color: 'var(--danger-text)'  },
};

function KBImpactPill({ impact }) {
  const styles = {
    high:   { bg: 'var(--danger-background)',  color: 'var(--danger-text)'  },
    medium: { bg: 'var(--warning-background-strong)', color: 'var(--warning-text)' },
    low:    { bg: 'var(--background-medium)',  color: 'var(--text-weak)'    },
  }[impact] ?? { bg: 'var(--background-medium)', color: 'var(--text-weak)' };
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: 11, fontWeight: 500, fontFamily: SFT, padding: '2px 7px', borderRadius: 4, background: styles.bg, color: styles.color, flexShrink: 0 }}>
      {impact.charAt(0).toUpperCase() + impact.slice(1)} impact
    </span>
  );
}

function KBInsightRow({ insight, divider }) {
  const catStyle = KB_CAT_STYLES[insight.category] ?? { bg: 'var(--background-medium)', color: 'var(--text-weak)' };
  return (
    <div style={{ padding: '13px 0', borderBottom: divider ? '1px solid var(--color-border)' : 'none' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 11, fontWeight: 500, fontFamily: SFT, padding: '2px 7px', borderRadius: 4, background: catStyle.bg, color: catStyle.color, flexShrink: 0 }}>
          {insight.category}
        </span>
        <KBImpactPill impact={insight.impact} />
        <span style={{ fontSize: 11, fontFamily: SFT, padding: '2px 7px', borderRadius: 4, background: 'var(--background-medium)', color: 'var(--text-disabled)' }}>
          {insight.ticketCount} tickets
        </span>
      </div>
      <p style={{ fontSize: 14, fontWeight: 400, color: 'var(--text)', fontFamily: SFT, margin: '0 0 4px', lineHeight: '22px', letterSpacing: '-0.15px' }}>{insight.gap}</p>
      <p style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT, margin: 0, lineHeight: '18px' }}>{insight.suggestion}</p>
    </div>
  );
}

function KBPerformanceCard() {
  const kb = KB_PERFORMANCE;
  return (
    <div style={{ ...CARD, overflow: 'hidden' }}>
      <div style={{ padding: '20px 24px 16px' }}>
        <p style={{ fontSize: 16, fontWeight: 500, color: 'var(--text)', fontFamily: SFT, lineHeight: '20px', letterSpacing: '-0.32px', fontFeatureSettings: "'liga' off, 'clig' off", margin: '0 0 3px' }}>Knowledge Base Performance</p>
        <p style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT, margin: 0 }}>Article views, request deflections, and content gaps</p>
      </div>
      <div style={{ padding: '0 24px' }}>
        <div className="flex items-center w-full" style={{ borderBottom: '1px solid var(--color-border)' }}>
          <div className={COL} style={{ ...divStyle, flex: 1 }}>Article</div>
          <div className={`${COL} w-[110px] text-right`} style={divStyle}>Views</div>
          <div className={`${COL} w-[110px] text-right`} style={divStyle}>Deflections</div>
          <div className={`${COL} w-[110px] text-right`}>Deflect %</div>
        </div>
        {kb.topArticles.map((a, i) => (
          <div key={i}
            className="group flex items-stretch w-full bg-background-weak hover:bg-background-medium transition-colors"
            style={{ borderBottom: '1px solid var(--color-border)' }}>
            <div className="px-4 flex items-center" style={{ flex: 1, ...divStyle, minHeight: 52 }}>
              <span style={{ fontSize: 14, color: 'var(--text)', fontFamily: SFT }}>{a.title}</span>
            </div>
            <div className="flex items-center justify-end px-4 w-[110px]" style={divStyle}>
              <span style={{ fontSize: 14, color: 'var(--text)', fontFamily: SFT }}>{a.views.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-end px-4 w-[110px]" style={divStyle}>
              <span style={{ fontSize: 14, color: 'var(--text)', fontFamily: SFT }}>{a.deflections.toLocaleString()}</span>
            </div>
            <div className="flex flex-col justify-center items-end px-4 w-[110px]">
              <span style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT, marginBottom: 3 }}>{a.pct}%</span>
              <div style={{ height: 3, borderRadius: 2, background: 'var(--background-strong)', overflow: 'hidden', width: 48 }}>
                <div style={{ height: '100%', width: `${a.pct}%`, background: 'var(--success-background-strong)', borderRadius: 2 }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function KBOptimizationsCard() {
  return (
    <div style={{ ...CARD, overflow: 'hidden' }}>
      <div style={{ padding: '20px 24px 16px' }}>
        <p style={{ fontSize: 16, fontWeight: 500, color: 'var(--text)', fontFamily: SFT, lineHeight: '20px', letterSpacing: '-0.32px', fontFeatureSettings: "'liga' off, 'clig' off", margin: '0 0 3px' }}>KB Optimizations</p>
        <p style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT, margin: 0 }}>Suggested improvements to KB content</p>
      </div>
      <div style={{ padding: '0 24px' }}>
        {KB_INSIGHTS.map((insight, i) => (
          <KBInsightRow key={insight.id} insight={insight} divider={i < KB_INSIGHTS.length - 1} />
        ))}
      </div>
    </div>
  );
}

// ─── Team Tab ──────────────────────────────────────────────────────────────────

const CAPACITY = 40;
const PX_PER_DAY = 30;
const N_DAYS = TEAM_DATA.dates.length;
const CHART_W = (N_DAYS - 1) * PX_PER_DAY; // 39 * 30 = 1170

const WEEK_STARTS = [
  { label: 'Jan 13', index: 0  },
  { label: 'Jan 20', index: 5  },
  { label: 'Jan 27', index: 10 },
  { label: 'Feb 3',  index: 15 },
  { label: 'Feb 10', index: 20 },
  { label: 'Feb 17', index: 25 },
  { label: 'Feb 24', index: 30 },
  { label: 'Mar 3',  index: 35 },
];

const STATUS_STYLE = {
  danger: { color: 'var(--danger-text)', bg: 'var(--danger-background)' },
  normal: { color: 'var(--text-weak)',   bg: 'var(--background-medium)' },
};

function getBadgeStatus(count) {
  return (count / CAPACITY) >= 0.85 ? 'danger' : 'normal';
}

const WL_THRESHOLD = CAPACITY * 0.85; // 34

function slaColor(v) {
  if (v >= 90) return 'var(--success-text)';
  if (v >= 75) return 'var(--warning-text)';
  return 'var(--danger-text)';
}
function csatColor(v) {
  if (v >= 4.5) return 'var(--success-text)';
  if (v >= 4.0) return 'var(--text)';
  return 'var(--warning-text)';
}

function WorkloadPortalTooltip({ tooltip }) {
  if (!tooltip) return null;
  const { x, y, agent, open, date } = tooltip;
  return createPortal(
    <div style={{
      position: 'fixed', left: x + 14, top: y - 14,
      zIndex: 9999, pointerEvents: 'none',
      ...CARD, padding: '10px 14px', boxShadow: 'var(--shadow-md)', fontFamily: SFT, minWidth: 180,
    }}>
      {date && <p style={{ color: 'var(--text-weak)', margin: '0 0 6px', fontSize: 11 }}>{date}</p>}
      <p style={{ color: open >= WL_THRESHOLD ? 'var(--danger-text)' : 'var(--text)', margin: '0 0 8px', fontWeight: 600, fontSize: 13 }}>
        {open} open
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, borderTop: '1px solid var(--color-border)', paddingTop: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
          <span style={{ fontSize: 11, color: 'var(--text-weak)' }}>Resolved (wk)</span>
          <span style={{ fontSize: 11, color: 'var(--text)', fontWeight: 500 }}>{agent.resolvedThisWeek}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
          <span style={{ fontSize: 11, color: 'var(--text-weak)' }}>Avg resolution</span>
          <span style={{ fontSize: 11, color: 'var(--text)', fontWeight: 500 }}>{agent.avgResolution}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
          <span style={{ fontSize: 11, color: 'var(--text-weak)' }}>SLA health</span>
          <span style={{ fontSize: 11, fontWeight: 500, color: slaColor(agent.slaHealth) }}>{agent.slaHealth}%</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
          <span style={{ fontSize: 11, color: 'var(--text-weak)' }}>CSAT</span>
          <span style={{ fontSize: 11, fontWeight: 500, color: csatColor(agent.csat) }}>{agent.csat.toFixed(1)}</span>
        </div>
      </div>
    </div>,
    document.body
  );
}

function TeamKpiCard({ label, value }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: 'var(--background-weak)',
        borderRadius: 10,
        padding: '18px 20px',
        border: hov ? '1px solid var(--color-border-strong)' : '1px solid var(--color-border)',
        boxShadow: hov ? 'var(--shadow-md)' : 'none',
        transition: 'box-shadow 0.15s, border-color 0.15s',
      }}>
      <p style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT, margin: '0 0 8px', lineHeight: '16px' }}>{label}</p>
      <p style={{ fontFamily: '"SF Pro Display"', fontSize: 48, fontWeight: 400, color: 'var(--text)', lineHeight: '56px', letterSpacing: '0.35px', margin: 0, fontFeatureSettings: "'liga' off, 'clig' off" }}>{value}</p>
    </div>
  );
}

function AgentDropdown({ agents, selectedAgent, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  function handleBlur(e) { if (!ref.current?.contains(e.relatedTarget)) setOpen(false); }
  const options = [{ id: null, label: 'All Agents' }, ...agents.map(a => ({ id: a.id, label: a.name }))];
  const label = options.find(o => o.id === selectedAgent)?.label ?? 'All Agents';
  return (
    <div ref={ref} tabIndex="-1" onBlur={handleBlur} style={{ position: 'relative' }}>
      <button type="button" onClick={() => setOpen(o => !o)}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'var(--background-weak)'; }}
        style={{
          height: 30, padding: '0 10px', display: 'flex', alignItems: 'center', gap: 5,
          fontSize: 12, fontFamily: SFT, fontWeight: 500, color: 'var(--text)',
          background: 'var(--background-weak)', border: '1px solid var(--color-border)',
          borderRadius: 6, cursor: 'pointer', transition: 'background 0.1s',
        }}>
        {label}<ChevronDownIcon />
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, marginTop: 4,
          background: 'var(--background-weak)', border: '1px solid var(--color-border)',
          borderRadius: 8, boxShadow: 'var(--shadow-md)', zIndex: 30, minWidth: 180, paddingBlock: 4,
        }}>
          {options.map(opt => (
            <button key={opt.id ?? 'all'} type="button"
              onMouseDown={e => { e.preventDefault(); onChange(opt.id); setOpen(false); }}
              onMouseEnter={e => { if (opt.id !== selectedAgent) e.currentTarget.style.background = 'var(--background-medium)'; }}
              onMouseLeave={e => { if (opt.id !== selectedAgent) e.currentTarget.style.background = 'transparent'; }}
              style={{
                display: 'block', width: '100%', textAlign: 'left', padding: '7px 14px',
                fontSize: 13, fontFamily: SFT,
                color: opt.id === selectedAgent ? 'var(--text)' : 'var(--text-weak)',
                fontWeight: opt.id === selectedAgent ? 500 : 400,
                background: opt.id === selectedAgent ? 'var(--background-medium)' : 'transparent',
                border: 'none', cursor: 'pointer', transition: 'background 0.1s',
              }}
            >{opt.label}</button>
          ))}
        </div>
      )}
    </div>
  );
}

function TeamTab() {
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [tooltip, setTooltip] = useState(null);
  const { dates, agents, summary, todayIndex } = TEAM_DATA;
  const todayX = todayIndex * PX_PER_DAY;
  const scrollRef = useRef(null);
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = Math.max(0, todayX - 200);
    }
  }, []);
  const chartHeight = selectedAgent ? 200 : 80;
  const visibleAgents = selectedAgent ? agents.filter(a => a.id === selectedAgent) : agents;
  const selectedAgentData = selectedAgent ? agents.find(a => a.id === selectedAgent) : null;

  const kpiCards = selectedAgentData
    ? [
        { label: 'Open Requests',   value: String(selectedAgentData.daily[todayIndex]) },
        { label: 'CSAT Score',     value: `${selectedAgentData.csat.toFixed(1)} / 5` },
        { label: 'Avg Resolution', value: selectedAgentData.avgResolution },
        { label: 'SLA Health',     value: `${selectedAgentData.slaHealth}%` },
      ]
    : [
        { label: 'Total Open',    value: String(summary.totalOpen) },
        { label: 'Avg CSAT',      value: `${summary.avgCsat.toFixed(1)} / 5` },
        { label: 'SLA Breaches',  value: String(summary.slaBreaches) },
        { label: 'Resolved / wk', value: String(summary.resolvedThisWeek) },
      ];

  return (
    <>
    <WorkloadPortalTooltip tooltip={tooltip} />
    <div>
      {/* Toolbar */}
      <div style={{ marginBottom: 12 }}>
        <AgentDropdown agents={agents} selectedAgent={selectedAgent} onChange={setSelectedAgent} />
      </div>

      {/* KPI strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 24 }}>
        {kpiCards.map((card, i) => <TeamKpiCard key={i} {...card} />)}
      </div>

      {/* Timeline block */}
      <div style={{ ...CARD, border: 'none', display: 'flex', overflow: 'hidden' }}>

        {/* Left column — agent names/badges (does not scroll) */}
        <div style={{ width: 200, flexShrink: 0, borderRight: '1px solid var(--color-border)' }}>
          {/* Header cell matching date header height */}
          <div style={{
            height: 32, background: 'white',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex', alignItems: 'center', padding: '0 10px',
            fontSize: 12, fontWeight: 500, color: 'var(--text-weak)', fontFamily: SFT,
          }}>Agent</div>
          {/* Agent rows */}
          {visibleAgents.map((agent, i) => (
            <div key={agent.id} style={{
              height: chartHeight,
              borderBottom: i < visibleAgents.length - 1 ? '1px solid var(--color-border)' : 'none',
              display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px',
            }}>
              <div style={{
                width: 26, height: 26, borderRadius: '50%', background: agent.color, flexShrink: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 9, fontWeight: 700, color: '#fff',
              }}>
                {agent.initials}
              </div>
              <p style={{
                fontSize: 14, fontFamily: SFT, color: 'var(--text)', margin: 0,
                whiteSpace: 'nowrap', lineHeight: '22px', letterSpacing: '-0.15px',
              }}>{agent.name}</p>
            </div>
          ))}
        </div>

        {/* Right — horizontally scrollable chart area */}
        <div ref={scrollRef} style={{ flex: 1, overflowX: 'auto' }}>
          <div style={{ width: CHART_W, position: 'relative' }}>

            {/* Today vertical line spanning all rows */}
            <div style={{
              position: 'absolute', left: todayX, top: 0, bottom: 0,
              width: 1, background: 'var(--selected-background-strong)', opacity: 0.4,
              zIndex: 2, pointerEvents: 'none',
            }} />

            {/* Date header */}
            <div style={{
              height: 32, borderBottom: '1px solid var(--color-border)',
              background: 'white', position: 'relative',
            }}>
              {WEEK_STARTS.map(ws => (
                <span key={ws.label} style={{
                  position: 'absolute',
                  left: ws.index * PX_PER_DAY + 4,
                  top: '50%', transform: 'translateY(-50%)',
                  fontSize: 10, color: 'var(--text-weak)', fontFamily: SFT, whiteSpace: 'nowrap',
                }}>{ws.label}</span>
              ))}
              {/* Today label */}
              <span style={{
                position: 'absolute', left: todayX,
                top: '50%', transform: 'translateY(-50%) translateX(-50%)',
                fontSize: 10, fontWeight: 600,
                color: 'var(--selected-background-strong)', fontFamily: SFT,
                zIndex: 3, whiteSpace: 'nowrap',
              }}>Today</span>
            </div>

            {/* Agent chart rows */}
            {visibleAgents.map((agent, i) => (
              <div key={agent.id} style={{
                height: chartHeight,
                borderBottom: i < visibleAgents.length - 1 ? '1px solid var(--color-border)' : 'none',
                overflow: 'hidden',
              }}>
                <AreaChart
                  data={agent.daily.map((v, idx) => ({ idx, base: v, over: v > WL_THRESHOLD ? v : null }))}
                  width={CHART_W}
                  height={chartHeight}
                  margin={{ top: 8, right: 0, bottom: 8, left: 0 }}
                  syncId="wl"
                  onMouseMove={(data, event) => {
                    if (data.activePayload?.length && event) {
                      const base = data.activePayload.find(p => p.dataKey === 'base');
                      const idx = Math.round(Number(data.activeLabel));
                      setTooltip({ x: event.clientX, y: event.clientY, agent, open: base?.value ?? 0, date: dates?.[idx] ?? '' });
                    }
                  }}
                  onMouseLeave={() => setTooltip(null)}
                >
                  <YAxis domain={[0, CAPACITY]} hide />
                  <XAxis dataKey="idx" type="number" domain={[0, N_DAYS - 1]} hide />
                  <Area
                    type="monotone" dataKey="base" name={agent.name}
                    stroke="var(--chart-neutral)" fill="var(--chart-neutral)" fillOpacity={0.15}
                    strokeWidth={1.5} dot={false}
                    activeDot={{ r: 3, fill: 'var(--chart-neutral)', strokeWidth: 0 }}
                  />
                  <Area
                    type="monotone" dataKey="over"
                    stroke="var(--chart-danger)" fill="var(--chart-danger)" fillOpacity={0.3}
                    strokeWidth={1.5} dot={false} connectNulls={false} activeDot={false}
                  />
                  <RechartsTooltip content={() => null} />
                </AreaChart>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
    </>
  );
}

// ─── LeaderboardTab ────────────────────────────────────────────────────────────

const LEADERBOARD_AGENTS = [
  { id: 'me',  name: 'Sarah Mitchell', initials: 'SM', color: '#c0856a', resolved: 12, csat: 4.6, fcr: 87, mtta: 1.8, sla: 94, isMe: true  },
  { id: 'a3',  name: 'Priya Nair',     initials: 'PN', color: '#5DA182', resolved: 15, csat: 4.5, fcr: 85, mtta: 2.0, sla: 92, isMe: false },
  { id: 'a2',  name: 'Jamie Chen',     initials: 'JC', color: '#4273D1', resolved: 11, csat: 4.4, fcr: 83, mtta: 2.2, sla: 91, isMe: false },
  { id: 'a1',  name: 'Marcus Rivera',  initials: 'MR', color: '#D43D5D', resolved: 14, csat: 4.3, fcr: 80, mtta: 2.3, sla: 89, isMe: false },
  { id: 'a4',  name: 'Devon Walsh',    initials: 'DW', color: '#7C5EA8', resolved: 10, csat: 4.2, fcr: 79, mtta: 2.5, sla: 88, isMe: false },
  { id: 'a5',  name: 'Sana Okafor',   initials: 'SO', color: '#7C5EA8', resolved:  9, csat: 4.0, fcr: 76, mtta: 2.8, sla: 85, isMe: false },
  { id: 'a6',  name: 'Tom Reyes',      initials: 'TR', color: '#ECBD85', resolved:  8, csat: 3.8, fcr: 72, mtta: 3.1, sla: 81, isMe: false },
];

const LB_COLS = [
  { key: 'resolved', label: 'Resolved',    fmt: v => v,          higherBetter: true  },
  { key: 'csat',     label: 'CSAT',         fmt: v => v.toFixed(1), higherBetter: true  },
  { key: 'fcr',      label: 'FCR %',        fmt: v => `${v}%`,    higherBetter: true  },
  { key: 'mtta',     label: 'MTTA',         fmt: v => `${v}h`,    higherBetter: false },
  { key: 'sla',      label: 'SLA compliance', fmt: v => `${v}%`,  higherBetter: true  },
];

const RANK_STYLE = {
  1: { bg: '#FEF9C3', color: '#854D0E', label: '#1' },
  2: { bg: '#F1F5F9', color: '#475569', label: '#2' },
  3: { bg: '#FEF3C7', color: '#92400E', label: '#3' },
};

const LB_PERIODS = ['This week', 'This month', 'Last quarter'];

function LeaderboardTab() {
  const [sortKey, setSortKey] = useState('csat');
  const [sortDir, setSortDir] = useState('desc');
  const [period, setPeriod] = useState('This week');

  function handleSort(key) {
    if (key === sortKey) {
      setSortDir(d => d === 'desc' ? 'asc' : 'desc');
    } else {
      setSortKey(key);
      const col = LB_COLS.find(c => c.key === key);
      setSortDir(col?.higherBetter ? 'desc' : 'asc');
    }
  }

  const sorted = [...LEADERBOARD_AGENTS].sort((a, b) => {
    const diff = a[sortKey] - b[sortKey];
    return sortDir === 'desc' ? -diff : diff;
  });

  return (
    <div>
      {/* Sub-header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <p style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)', fontFamily: SFT, margin: '0 0 2px' }}>Team performance</p>
          <p style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT, margin: 0 }}>Ranked by {LB_COLS.find(c => c.key === sortKey)?.label ?? sortKey} · click any column to re-sort</p>
        </div>
        <div style={{ display: 'flex', background: 'var(--background-medium)', borderRadius: 8, padding: 3, gap: 2 }}>
          {LB_PERIODS.map(p => (
            <button key={p} type="button" onClick={() => setPeriod(p)} style={{
              padding: '5px 12px', borderRadius: 6, border: 'none', cursor: 'pointer',
              fontSize: 12, fontWeight: period === p ? 500 : 400, fontFamily: SFT,
              background: period === p ? 'var(--surface)' : 'transparent',
              color: period === p ? 'var(--text)' : 'var(--text-weak)',
              boxShadow: period === p ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.12s',
            }}>{p}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: 'var(--background-weak)', border: '1px solid var(--color-border)', borderRadius: 8, overflow: 'hidden' }}>
        {/* Header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '48px 1fr 100px 80px 80px 80px 120px',
          padding: '0 20px', height: 36, alignItems: 'center',
          borderBottom: '1px solid var(--color-border)', background: 'var(--surface)',
        }}>
          <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-weak)', fontFamily: SFT }}>#</span>
          <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-weak)', fontFamily: SFT }}>Agent</span>
          {LB_COLS.map(col => (
            <button key={col.key} type="button" onClick={() => handleSort(col.key)} style={{
              display: 'flex', alignItems: 'center', gap: 3,
              background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              fontSize: 11, fontWeight: sortKey === col.key ? 600 : 500,
              color: sortKey === col.key ? 'var(--text)' : 'var(--text-weak)',
              fontFamily: SFT, textAlign: 'left', whiteSpace: 'nowrap',
            }}>
              {col.label}
              {sortKey === col.key && (
                <svg viewBox="0 0 8 8" width="8" height="8" fill="currentColor">
                  {sortDir === 'desc'
                    ? <path d="M4 6L1 2h6L4 6z"/>
                    : <path d="M4 2l3 4H1L4 2z"/>}
                </svg>
              )}
            </button>
          ))}
        </div>

        {/* Rows */}
        {sorted.map((agent, i) => {
          const rank = i + 1;
          const rs = RANK_STYLE[rank];
          return (
            <LbRow key={agent.id} agent={agent} rank={rank} rankStyle={rs} last={i === sorted.length - 1} />
          );
        })}
      </div>

      {/* Team averages footer */}
      <div style={{ marginTop: 16, padding: '12px 20px', background: 'var(--background-medium)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 32 }}>
        <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-weak)', fontFamily: SFT, minWidth: 80 }}>Team avg</span>
        {LB_COLS.map(col => {
          const avg = LEADERBOARD_AGENTS.reduce((s, a) => s + a[col.key], 0) / LEADERBOARD_AGENTS.length;
          return (
            <span key={col.key} style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT, minWidth: col.key === 'sla' ? 120 : 80 }}>
              {col.fmt(Math.round(avg * 10) / 10)}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function LbRow({ agent, rank, rankStyle, last }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'grid', gridTemplateColumns: '48px 1fr 100px 80px 80px 80px 120px',
        padding: '0 20px', height: 52, alignItems: 'center',
        borderBottom: last ? 'none' : '1px solid var(--color-border)',
        background: agent.isMe
          ? 'rgba(71, 134, 255, 0.06)'
          : hov ? 'var(--background-medium)' : 'transparent',
        transition: 'background 0.1s',
        cursor: 'pointer',
      }}
    >
      {/* Rank */}
      <div>
        {rankStyle ? (
          <span style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 24, height: 20, borderRadius: 4,
            background: rankStyle.bg, color: rankStyle.color,
            fontSize: 11, fontWeight: 700, fontFamily: SFT,
          }}>
            {rankStyle.label}
          </span>
        ) : (
          <span style={{ fontSize: 12, color: 'var(--text-disabled)', fontFamily: SFT }}>#{rank}</span>
        )}
      </div>

      {/* Agent */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: agent.color, color: 'white',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 10, fontWeight: 600, fontFamily: SFT, flexShrink: 0,
        }}>
          {agent.initials}
        </div>
        <div>
          <span style={{ fontSize: 13, color: 'var(--text)', fontFamily: SFT, fontWeight: agent.isMe ? 500 : 400 }}>
            {agent.name}
          </span>
          {agent.isMe && (
            <span style={{ fontSize: 10, color: 'var(--selected-background-strong)', fontFamily: SFT, marginLeft: 6, fontWeight: 500 }}>you</span>
          )}
        </div>
      </div>

      {/* Metrics */}
      {LB_COLS.map(col => (
        <span key={col.key} style={{ fontSize: 13, color: 'var(--text)', fontFamily: SFT }}>
          {col.fmt(agent[col.key])}
        </span>
      ))}
    </div>
  );
}

// ─── Draggable / resizable chart grid ─────────────────────────────────────────

const DndGrid = WidthProvider(GridLayout);
const GRID_ROW_H  = 34;
const GRID_MARGIN = [24, 16];

function GripIcon() {
  return (
    <svg viewBox="0 0 10 16" width="10" height="16" fill="currentColor" aria-hidden="true">
      <circle cx="3" cy="2"  r="1.5" />
      <circle cx="7" cy="2"  r="1.5" />
      <circle cx="3" cy="8"  r="1.5" />
      <circle cx="7" cy="8"  r="1.5" />
      <circle cx="3" cy="14" r="1.5" />
      <circle cx="7" cy="14" r="1.5" />
    </svg>
  );
}

function GridItemWrapper({ children }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      style={{ height: '100%', position: 'relative' }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {/* Content — overflow:hidden clips chart overflow within the slot */}
      <div style={{ height: '100%', overflow: 'hidden', borderRadius: 10, position: 'relative' }}>
        <div
          className="drag-handle"
          title="Drag to reorder"
          style={{
            position: 'absolute', top: 10, right: 10, zIndex: 20,
            cursor: 'grab', padding: '4px 6px', borderRadius: 4,
            opacity: hov ? 1 : 0, transition: 'opacity 0.15s',
            color: 'var(--text-disabled)',
            background: 'var(--surface)',
            border: '1px solid var(--color-border)',
            lineHeight: 0,
          }}
        >
          <GripIcon />
        </div>
        {children}
      </div>
    </div>
  );
}

const GRID_COLS = 4;

function DraggableChartGrid({ items }) {
  const [layout, setLayout] = useState(
    () => items.map(it => ({ i: it.id, ...it.layout }))
  );

  function handleResizeStop(newLayout, _oldItem, resizedItem) {
    // Find all items on the same row as the resized item
    const rowItems = newLayout
      .filter(item => item.y === resizedItem.y)
      .sort((a, b) => a.x - b.x);

    if (rowItems.length <= 1) {
      setLayout(newLayout);
      return;
    }

    // Redistribute widths: items before resized keep their w,
    // items after resized take remaining space equally
    const updated = newLayout.map(item => ({ ...item }));
    const resizedIdx = rowItems.findIndex(item => item.i === resizedItem.i);
    const spaceUsed = rowItems.slice(0, resizedIdx + 1).reduce((sum, item) => sum + item.w, 0);
    const remaining = GRID_COLS - spaceUsed;
    const itemsAfter = rowItems.slice(resizedIdx + 1);

    if (itemsAfter.length > 0) {
      const perItem = Math.max(1, Math.floor(remaining / itemsAfter.length));
      let cursor = spaceUsed;
      itemsAfter.forEach((rowItem, idx) => {
        const target = updated.find(l => l.i === rowItem.i);
        target.x = cursor;
        target.w = idx === itemsAfter.length - 1
          ? Math.max(1, GRID_COLS - cursor)
          : perItem;
        cursor += target.w;
      });
    } else {
      // Resized item is the last in the row — expand it to fill
      const target = updated.find(l => l.i === resizedItem.i);
      const usedByOthers = rowItems
        .filter(item => item.i !== resizedItem.i)
        .reduce((sum, item) => sum + item.w, 0);
      target.w = Math.max(1, GRID_COLS - usedByOthers);
    }

    setLayout(updated);
  }

  return (
    <DndGrid
      layout={layout}
      onLayoutChange={setLayout}
      onResizeStop={handleResizeStop}
      cols={4}
      rowHeight={GRID_ROW_H}
      margin={GRID_MARGIN}
      containerPadding={[0, 0]}
      isDraggable
      isResizable
      draggableHandle=".drag-handle"
      resizeHandles={['se']}
      compactType="vertical"
      style={{ marginBottom: 24 }}
    >
      {items.map(it => (
        <div key={it.id}>
          <GridItemWrapper>{it.chart}</GridItemWrapper>
        </div>
      ))}
    </DndGrid>
  );
}

// ─── MVP Overview — reusable-chart composition ─────────────────────────────────
// Uses the 4 canonical chart components from ./charts. Only rendered when
// useVersion() returns 'ea'; GA/Vision keep the bespoke Overview above.

const C_DEFLECTED = 'var(--chart-blue-fill-6)';
const C_ESCALATED = 'var(--chart-red-fill-5)';
const AREA_TICK   = { fontSize: 10, fill: 'var(--color-text-disabled)', fontFamily: SFT };

function DeflectionVolumeCard({ data }) {
  const [chartType, setChartType] = useState('area');

  return (
    <div className="DeflectionVolumeCard">
      <div className="DeflectionVolumeCard-header">
        <h3 className="DeflectionVolumeCard-title">Requests — deflected vs escalated</h3>
        <div className="DeflectionVolumeCard-toggle">
          {['area', 'bar'].map(type => (
            <button
              key={type}
              type="button"
              onClick={() => setChartType(type)}
              className={`DeflectionVolumeCard-toggleButton${chartType === type ? ' DeflectionVolumeCard-toggleButton--active' : ''}`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="DeflectionVolumeCard-chartArea">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={data} margin={{ top: 20, right: 16, bottom: 20, left: -8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="day" tick={{ ...AREA_TICK, angle: -45, textAnchor: 'end' }} axisLine={false} tickLine={false} interval={0} height={40} />
              <YAxis tick={AREA_TICK} axisLine={false} tickLine={false} width={48} />
              <RechartsTooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="Deflected" name="AI deflected" stackId="a" stroke={C_DEFLECTED} fill={C_DEFLECTED} fillOpacity={0.15} strokeWidth={2} isAnimationActive={false} />
              <Area type="monotone" dataKey="Resolved"  name="Escalated"   stackId="a" stroke={C_ESCALATED}  fill={C_ESCALATED}  fillOpacity={0.15} strokeWidth={2} isAnimationActive={false} />
            </AreaChart>
          ) : (
            <BarChart data={data} margin={{ top: 20, right: 16, bottom: 20, left: -8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="day" tick={{ ...AREA_TICK, angle: -45, textAnchor: 'end' }} axisLine={false} tickLine={false} interval={0} height={40} />
              <YAxis tick={AREA_TICK} axisLine={false} tickLine={false} width={48} />
              <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: 'var(--color-background-medium)', opacity: 0.5 }} />
              <Bar dataKey="Deflected" name="AI deflected" fill={C_DEFLECTED} radius={[3, 3, 0, 0]} maxBarSize={32} isAnimationActive={false} />
              <Bar dataKey="Resolved"  name="Escalated"   fill={C_ESCALATED}  radius={[3, 3, 0, 0]} maxBarSize={32} isAnimationActive={false} />
            </BarChart>
          )}
        </ResponsiveContainer>
        <div className="DeflectionVolumeCard-legend">
          <span className="DeflectionVolumeCard-legendItem">
            <span className="DeflectionVolumeCard-legendSwatch DeflectionVolumeCard-legendSwatch--deflected" />
            AI deflected
          </span>
          <span className="DeflectionVolumeCard-legendItem">
            <span className="DeflectionVolumeCard-legendSwatch DeflectionVolumeCard-legendSwatch--escalated" />
            Escalated
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── MVP-only chart components ────────────────────────────────────────────────

function TopicDonutCard() {
  const total = TICKET_TOPICS.reduce((s, t) => s + t.count, 0);
  const donutData = TICKET_TOPICS.map((t, i) => ({ name: t.name, value: t.count, color: TOPIC_BLUES[i] }));
  return (
    <DonutChartCard
      title="Request topics"
      data={donutData}
      centerLabel={total}
      centerSublabel="requests"
    />
  );
}

function ResolvedVsEscalatedCard({ eaData }) {
  const chartData = eaData.deflectionByCategory.map(d => ({
    topic: d.category,
    resolved: d.deflected,
    escalated: d.escalated,
  }));
  return (
    <BarChartCard
      title="Resolved vs. escalated by topic"
      data={chartData}
      xKey="topic"
      seriesA={{ key: 'resolved',  label: 'Resolved',  color: 'var(--chart-2)' }}
      seriesB={{ key: 'escalated', label: 'Escalated', color: 'var(--chart-5)' }}
      angledLabels
    />
  );
}

const COL_ASSIGNED    = 80;
const COL_IN_PROGRESS = 100;
const COL_RESOLVED    = 80;
const COL_SLA         = 80;

function AgentWorkloadTableCard({ eaData }) {
  return (
    <ChartCardShell title="Agent workload & SLA health">
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 8, borderBottom: '1px solid var(--color-border)', marginBottom: 2 }}>
        <div style={{ width: 28, flexShrink: 0 }} />
        <div style={{ flex: 1, fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT, textAlign: 'left' }}>Agent</div>
        <div style={{ width: COL_ASSIGNED,    fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT }}>Open</div>
        <div style={{ width: COL_IN_PROGRESS, fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT }}>In progress</div>
        <div style={{ width: COL_RESOLVED,    fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT }}>Resolved</div>
        <div style={{ width: COL_SLA,         fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT }}>SLA</div>
      </div>
      {/* Data rows */}
      {eaData.agentSlaHealth.map((agent, i) => {
        const teamAgent  = TEAM_DATA.agents.find(a => a.name === agent.name);
        const open       = teamAgent ? teamAgent.daily[TEAM_DATA.todayIndex] : '—';
        const inProgress = agent.inProgress ?? '—';
        const resolved   = teamAgent ? teamAgent.resolvedThisWeek : '—';
        const sla = agent.slaHealth;
        const badgeBg    = sla >= 90 ? 'var(--success-background)' : sla >= 70 ? 'var(--warning-background)' : 'var(--danger-background)';
        const badgeColor = sla >= 90 ? 'var(--success-text)'       : sla >= 70 ? 'var(--warning-text)'       : 'var(--danger-text)';
        return (
          <div key={agent.name} style={{ display: 'flex', alignItems: 'center', height: 44, gap: 10 }}>
            <Avatar name={agent.name} size={28} />
            <div style={{ flex: 1, fontSize: 13, color: 'var(--text)', fontFamily: SFT, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {agent.name}
            </div>
            <div style={{ width: COL_ASSIGNED,    fontSize: 13, color: 'var(--text)', fontFamily: SFT, flexShrink: 0 }}>
              {open}
            </div>
            <div style={{ width: COL_IN_PROGRESS, fontSize: 13, color: 'var(--text)', fontFamily: SFT, flexShrink: 0 }}>
              {inProgress}
            </div>
            <div style={{ width: COL_RESOLVED,    fontSize: 13, color: 'var(--text)', fontFamily: SFT, flexShrink: 0 }}>
              {resolved}
            </div>
            <div style={{ width: COL_SLA, flexShrink: 0 }}>
              <span style={{
                fontSize: 12, fontWeight: 600, fontFamily: SFT,
                padding: '2px 8px', borderRadius: 4,
                background: badgeBg, color: badgeColor,
              }}>
                {sla}%
              </span>
            </div>
          </div>
        );
      })}
    </ChartCardShell>
  );
}

function ChannelIntakeResolvedCard({ eaData }) {
  return (
    <BarChartCard
      title="Resolution vs escalation by channel"
      data={eaData.channelIntakeResolved}
      xKey="channel"
      seriesA={{ key: 'intake',   label: 'Intake',        color: 'var(--color-chart-blue-fill-5)' }}
      seriesB={{ key: 'resolved', label: 'Resolved by AI', color: 'var(--color-chart-indigo-fill-2)' }}
    />
  );
}

function SlaPriorityCard({ eaData }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const opacity = i => hoveredIndex === null || hoveredIndex === i ? 1 : 0.2;
  return (
    <ChartCardShell title="SLA compliance by priority">
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={eaData.slaByPriority} layout="vertical" margin={{ top: 4, right: 48, bottom: 0, left: 8 }} onMouseLeave={() => setHoveredIndex(null)}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
          <XAxis type="number" domain={[0, 100]} tick={TICK} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
          <YAxis type="category" dataKey="priority" tick={{ ...TICK, fontSize: 11 }} axisLine={false} tickLine={false} width={100} />
          <RechartsTooltip
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              return (
                <div style={{ background: 'var(--surface)', border: '1px solid var(--color-border)', borderRadius: 6, padding: '8px 10px', fontSize: 12, fontFamily: SFT, color: 'var(--text)', boxShadow: 'var(--shadow-md)' }}>
                  <div style={{ color: 'var(--text-weak)', marginBottom: 2 }}>{label}</div>
                  <div style={{ fontWeight: 500 }}>{payload[0].value}% within SLA</div>
                </div>
              );
            }}
            cursor={{ fill: 'var(--background-medium)', opacity: 0.5 }}
          />
          <Bar dataKey="compliance" name="SLA compliance" radius={[0, 3, 3, 0]} maxBarSize={28} onMouseEnter={(_, i) => setHoveredIndex(i)}>
            {eaData.slaByPriority.map((_, i) => (
              <Cell key={i} fill={`var(--color-chart-blue-fill-${i * 2 + 1})`} fillOpacity={opacity(i)} style={{ transition: 'fill-opacity 0.15s' }} />
            ))}
            <LabelList dataKey="compliance" position="right" formatter={v => `${v}%`} style={{ fontSize: 11, fill: 'var(--text-weak)', fontFamily: SFT }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCardShell>
  );
}

function OverviewMVP({ data, total, eaData }) {
  const MVP_KPIS = ['Total Requests', 'SLA Compliance', 'AI resolution rate', 'MTTA'];
  const filteredKpis = MVP_KPIS.map(label => data.kpis.find(k => k.label === label)).filter(Boolean);

  const intakeData  = [...eaData.intakeChannels]
    .sort((a, b) => b.value - a.value)
    .map((d, i) => ({ ...d, color: EA_INTAKE_COLORS[i] }));
  const intakeTotal = intakeData.reduce((s, d) => s + d.value, 0);

  const totalKpi   = filteredKpis.find(k => k.label === 'Total Requests');
  const slaKpi     = filteredKpis.find(k => k.label === 'SLA Compliance');
  const aiKpi      = filteredKpis.find(k => k.label === 'AI resolution rate');
  const mttaKpi    = filteredKpis.find(k => k.label === 'MTTA');
  const totalCount = parseInt(totalKpi?.value || '0');
  const slaCount   = Math.floor(totalCount * (parseFloat(slaKpi?.value || '0') / 100));
  const aiCount    = Math.floor(totalCount * (parseFloat(aiKpi?.value || '0') / 100));
  const escalated  = totalCount - aiCount;

  const hoverDetails = {
    'Total Requests':  `${totalCount} requests created, ${totalKpi?.secondary}`,
    'SLA Compliance': `${slaCount} requests resolved within deadline`,
    'AI resolution rate': `${aiCount} requests resolved by AI without agent involvement`,
    'MTTA':           `${escalated} requests get agent responses within ${mttaKpi?.value}`,
  };

  const items = [
    {
      id: 'mvp-deflection',
      layout: { x: 0, y: 0, w: 2, h: 8, minH: 5, minW: 1 },
      chart: <DeflectionByCategory eaData={eaData} blueScale />,
    },
    {
      id: 'mvp-agent-table',
      layout: { x: 2, y: 0, w: 2, h: 8, minH: 5, minW: 1 },
      chart: <AgentWorkloadTableCard eaData={eaData} />,
    },
    {
      id: 'mvp-intake-donut',
      layout: { x: 0, y: 8, w: 1, h: 8, minH: 5, minW: 1 },
      chart: (
        <DonutChartCard
          title="Request intake by channel"
          data={intakeData}
          valueKey="value"
          nameKey="name"
          centerLabel={intakeTotal}
          centerSublabel="requests"
          showPercent
        />
      ),
    },
    {
      id: 'mvp-channel-intake',
      layout: { x: 1, y: 8, w: 2, h: 8, minH: 5, minW: 1 },
      chart: <ChannelIntakeResolvedCard eaData={eaData} />,
    },
    {
      id: 'mvp-sla-priority',
      layout: { x: 3, y: 8, w: 1, h: 8, minH: 5, minW: 1 },
      chart: <SlaPriorityCard eaData={eaData} />,
    },
    {
      id: 'mvp-backlog',
      layout: { x: 0, y: 16, w: 4, h: 8, minH: 5, minW: 1 },
      chart: <BacklogGrowthCard data={eaData.backlogGrowth} blueScale />,
    },
  ];

  return (
    <>
      {/* KPI strip — 4 cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 24, marginBottom: 24, marginTop: 24 }}>
        {filteredKpis.map((k, i) => (
          <DashboardKpiCard key={i} {...k} secondary={null} hoverDetail={hoverDetails[k.label]} />
        ))}
      </div>

      <DraggableChartGrid items={items} />
    </>
  );
}

// ─── Dashboard KPI Card ───────────────────────────────────────────────────────

function DashboardKpiCard({ label, value, secondary, trend, trendGood, description, hoverDetail, inlineHover }) {
  const [hov, setHov] = useState(false);
  const tooltipContent = hoverDetail || description;
  const showInline = inlineHover && hov && hoverDetail;

  return (
    <div
      style={{ position: 'relative' }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {!inlineHover && hov && tooltipContent && (
        <div style={{
          position: 'absolute',
          bottom: 'calc(100% + 8px)',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'var(--surface)',
          border: '1px solid var(--color-border)',
          color: 'var(--text)',
          fontFamily: SFT,
          fontSize: 12,
          lineHeight: '18px',
          padding: '8px 12px',
          borderRadius: 6,
          maxWidth: 260,
          whiteSpace: 'normal',
          pointerEvents: 'none',
          zIndex: 10,
          boxShadow: 'var(--shadow-md)',
        }}>
          {tooltipContent}
        </div>
      )}
      <div style={{
        background: 'var(--surface)',
        border: hov ? '1px solid var(--color-border-strong)' : '1px solid var(--color-border)',
        borderRadius: 10, padding: '20px 24px',
        boxShadow: hov ? 'var(--shadow-md)' : 'none',
        transition: 'box-shadow 0.15s, border-color 0.15s',
        display: 'flex', flexDirection: 'column', gap: 4, height: '100%', boxSizing: 'border-box',
      }}>
        <div style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT }}>{label}</div>
        <div style={{ position: 'relative', flex: 1, minHeight: 44 }}>
          <div style={{ opacity: showInline ? 0 : 1, transition: 'opacity 0.2s', pointerEvents: showInline ? 'none' : 'auto' }}>
            <div style={{ fontSize: 32, fontFamily: SFT, fontWeight: 400, color: 'var(--text)', lineHeight: 1.2 }}>{value}</div>
            {secondary && (
              <div style={{ fontSize: 13, fontFamily: SFT, marginTop: 4 }}>
                <span style={{ color: 'var(--danger-text)', fontWeight: 500 }}>{secondary}</span>
              </div>
            )}
          </div>
          {inlineHover && hoverDetail && (
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              opacity: showInline ? 1 : 0,
              transition: 'opacity 0.2s',
              pointerEvents: showInline ? 'auto' : 'none',
              fontSize: 14, fontFamily: SFT, fontWeight: 400,
              color: 'var(--text)', lineHeight: '20px',
            }}>
              {hoverDetail}
            </div>
          )}
        </div>
        <div style={{ fontSize: 12, fontFamily: SFT, color: trendGood ? 'var(--success-text)' : 'var(--danger-text)', marginTop: 'auto', paddingTop: 8 }}>
          {trend.startsWith('–') || trend.startsWith('-') ? '↓' : '↑'} {trend}
        </div>
      </div>
    </div>
  );
}

// ─── EA SLA Breaches card ─────────────────────────────────────────────────────

function SlaBrechesCard({ eaData }) {
  return (
    <ChartCardShell title="SLA breaches by week" filterCount={1} showMore>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={eaData.teamWorkloadBySla} margin={{ top: 16, right: 8, bottom: 0, left: -16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
          <XAxis dataKey="week" tick={TICK} axisLine={false} tickLine={false} />
          <YAxis tick={TICK} axisLine={false} tickLine={false} width={44} />
          <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: 'var(--background-medium)', opacity: 0.5 }} />
          {eaData.slaBreachWeeks.map(w => (
            <ReferenceArea key={w} x1={w} x2={w} fill="var(--danger-background)" fillOpacity={0.6} />
          ))}
          <Bar dataKey="resolved" name="Requests resolved" fill="var(--selected-background-strong)" radius={[3, 3, 0, 0]} maxBarSize={48} />
        </BarChart>
      </ResponsiveContainer>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--selected-background-strong)', display: 'inline-block', flexShrink: 0 }} />
          <span style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT }}>Requests resolved</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--danger-background)', display: 'inline-block', flexShrink: 0 }} />
          <span style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT }}>SLA breach week</span>
        </div>
      </div>
    </ChartCardShell>
  );
}

// ─── EA Backlog Growth card ──────────────────────────────────────────────────

function BacklogGrowthTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const ai = payload.find(p => p.dataKey === 'aiActioned')?.value ?? 0;
  const agent = payload.find(p => p.dataKey === 'agentActioned')?.value ?? 0;
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--color-border)', borderRadius: 6, padding: '8px 10px', fontSize: 12, fontFamily: SFT, color: 'var(--text)', boxShadow: 'var(--shadow-md)' }}>
      <div style={{ color: 'var(--text-weak)', marginBottom: 4 }}>{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, background: p.color || p.stroke, display: 'inline-block' }} />
          <span>{p.name}: {p.value}</span>
        </div>
      ))}
      <div style={{ marginTop: 4, color: 'var(--text-weak)', borderTop: '1px solid var(--color-border)', paddingTop: 4 }}>
        Total resolved: {ai + agent}
      </div>
    </div>
  );
}

function BacklogGrowthCard({ data, blueScale = false }) {
  const createdColor       = blueScale ? 'var(--color-chart-blue-fill-7)' : 'var(--warning-background-strong)';
  const aiActionedColor    = blueScale ? 'var(--color-chart-indigo-fill-2)' : 'var(--selected-background-strong)';
  const agentActionedColor = blueScale ? 'var(--color-chart-blue-fill-4)' : 'var(--success-background-strong)';

  return (
    <ChartCardShell title="Request backlog trend">
      <div style={{ display: 'flex', gap: 16, alignItems: 'stretch' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="month" tick={TICK} axisLine={false} tickLine={false} />
              <YAxis tick={TICK} axisLine={false} tickLine={false} width={44} />
              <RechartsTooltip content={<BacklogGrowthTooltip />} cursor={{ stroke: 'var(--color-border)', strokeWidth: 1 }} />
              <Area type="monotone" dataKey="created" name="Open" stroke={createdColor} fill={createdColor} fillOpacity={0.06} strokeWidth={2} strokeDasharray="4 3" dot={false} />
              <Area type="monotone" dataKey="aiActioned" name="Resolved by AI" stroke={aiActionedColor} fill={aiActionedColor} fillOpacity={0.35} strokeWidth={2} stackId="resolved" dot={false} />
              <Area type="monotone" dataKey="agentActioned" name="Resolved by agent" stroke={agentActionedColor} fill={agentActionedColor} fillOpacity={0.35} strokeWidth={2} stackId="resolved" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center', flexShrink: 0, width: 140 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: createdColor, flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: 'var(--text)', fontFamily: SFT }}>Open</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: aiActionedColor, flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: 'var(--text)', fontFamily: SFT }}>Resolved by AI</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: agentActionedColor, flexShrink: 0 }} />
            <span style={{ fontSize: 12, color: 'var(--text)', fontFamily: SFT }}>Resolved by agent</span>
          </div>
        </div>
      </div>
    </ChartCardShell>
  );
}

// ─── EA Agent Workload card ──────────────────────────────────────────────────

const SLA_DANGER_THRESHOLD = 85;

function AgentSparkTooltip({ active, payload, coordinate, agentName, slaHealth, csat, containerRef }) {
  if (!active || !payload?.length || !containerRef?.current) return null;
  const point = payload[0]?.payload;
  if (!point) return null;

  // Calculate position relative to viewport for portal rendering
  const rect = containerRef.current.getBoundingClientRect();
  const left = rect.left + (coordinate?.x ?? 0);
  const top = rect.top - 8; // just above the sparkline container

  return createPortal(
    <div style={{
      position: 'fixed', left, top, transform: 'translate(-50%, -100%)',
      background: 'var(--color-inverse-background-strong)', border: 'none', borderRadius: 6,
      padding: '8px 10px', fontSize: 12, fontFamily: SFT, color: 'var(--color-inverse-text)',
      boxShadow: '0 4px 16px rgba(0,0,0,0.2)', whiteSpace: 'nowrap', zIndex: 9999,
      pointerEvents: 'none',
    }}>
      <div style={{ fontWeight: 500, marginBottom: 4 }}>{agentName}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span>Open: {point.open}</span>
        <span>Resolved: {point.resolved}</span>
        <span>SLA health: {slaHealth}%</span>
        <span>CSAT: {csat}</span>
      </div>
    </div>,
    document.body
  );
}

function AgentWorkloadRow({ agent, teamAgent }) {
  const sparkRef = useRef(null);
  const daily = teamAgent?.daily ?? [];
  const avgResolved = Math.round((teamAgent?.resolvedThisWeek ?? 20) / 5);
  const sparkData = daily.map((open, i) => ({
    i,
    open,
    resolved: Math.max(1, avgResolved + (daily[i - 1] != null ? daily[i - 1] - open : 0)),
  }));
  const belowThreshold = agent.slaHealth < SLA_DANGER_THRESHOLD;
  const areaColor = belowThreshold ? 'var(--danger-background-strong)' : agent.color;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 38 }}>
      {/* Avatar */}
      <div style={{
        width: 26, height: 26, borderRadius: '50%', background: agent.color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 10, fontWeight: 600, color: '#fff', fontFamily: SFT, flexShrink: 0,
      }}>
        {agent.initials}
      </div>
      {/* Name */}
      <div style={{
        width: 110, flexShrink: 0, fontSize: 13, fontFamily: SFT,
        color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
      }}>
        {agent.name}
      </div>
      {/* Sparkline */}
      <div ref={sparkRef} style={{ flex: 1, minWidth: 0, height: 32 }}>
        <ResponsiveContainer width="100%" height={32}>
          <AreaChart data={sparkData} margin={{ top: 2, right: 0, bottom: 2, left: 0 }}>
            <XAxis dataKey="i" hide />
            <YAxis hide domain={[0, 'auto']} />
            <RechartsTooltip
              content={<AgentSparkTooltip agentName={agent.name} slaHealth={agent.slaHealth} csat={teamAgent?.csat ?? '–'} containerRef={sparkRef} />}
              cursor={{ stroke: 'var(--color-border)', strokeWidth: 1 }}
              isAnimationActive={false}
            />
            <Area type="monotone" dataKey="open" stroke={areaColor} fill={areaColor} fillOpacity={0.2} strokeWidth={1.5} dot={false} isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      {/* SLA badge */}
      <div style={{
        flexShrink: 0, minWidth: 44, textAlign: 'right',
        fontSize: 12, fontWeight: 600, fontFamily: SFT,
        padding: '2px 8px', borderRadius: 4,
        background: belowThreshold ? 'var(--danger-background)' : 'var(--success-background)',
        color: belowThreshold ? 'var(--danger-text)' : 'var(--success-text)',
      }}>
        {agent.slaHealth}%
      </div>
    </div>
  );
}

function AgentWorkloadCard({ eaData }) {
  return (
    <ChartCardShell title="Agent workload & SLA health">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {eaData.agentSlaHealth.map(agent => (
          <AgentWorkloadRow key={agent.name} agent={agent} teamAgent={TEAM_DATA.agents.find(a => a.name === agent.name)} />
        ))}
      </div>
    </ChartCardShell>
  );
}

// ─── EA Overview ──────────────────────────────────────────────────────────────

function DeflectionByCategory({ eaData, blueScale = false }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const deflectedColor = blueScale ? 'var(--color-chart-indigo-fill-2)' : 'var(--selected-background-strong)';
  const escalatedColor = blueScale ? 'var(--color-chart-blue-fill-5)' : 'var(--danger-background-strong)';
  const openColor      = blueScale ? 'var(--color-chart-blue-fill-7)' : 'var(--warning-background-strong)';
  const opacity = i => hoveredIndex === null || hoveredIndex === i ? 1 : 0.2;

  return (
    <ChartCardShell title="Status by request types">
      <div style={{ display: 'flex', gap: 16, alignItems: 'stretch' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={eaData.deflectionByCategory} margin={{ top: 8, right: 8, bottom: 0, left: -16 }} onMouseLeave={() => setHoveredIndex(null)}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="category" tick={{ ...TICK, fontSize: 10 }} axisLine={false} tickLine={false} interval={0} angle={-25} textAnchor="end" height={48} />
              <YAxis tick={TICK} axisLine={false} tickLine={false} width={44} />
              <RechartsTooltip content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null;
                const deflected = payload.find(p => p.dataKey === 'deflected')?.value ?? 0;
                const escalated = payload.find(p => p.dataKey === 'escalated')?.value ?? 0;
                const open = payload.find(p => p.dataKey === 'open')?.value ?? 0;
                const total = deflected + escalated + open;
                return (
                  <div style={{ background: 'var(--surface)', border: '1px solid var(--color-border)', borderRadius: 6, padding: '8px 10px', fontSize: 12, fontFamily: SFT, color: 'var(--text)', boxShadow: 'var(--shadow-md)' }}>
                    <div style={{ color: 'var(--text-weak)', marginBottom: 4 }}>{label} — {total} total</div>
                    {payload.map(p => (
                      <div key={p.dataKey} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ width: 8, height: 8, borderRadius: 2, background: p.color, display: 'inline-block' }} />
                        <span>{p.name}: {p.value}</span>
                      </div>
                    ))}
                  </div>
                );
              }} cursor={{ fill: 'var(--background-medium)', opacity: 0.5 }} />
              <Bar dataKey="deflected" name="Resolved by AI" fill={deflectedColor} stackId="a" radius={[0, 0, 0, 0]} maxBarSize={40} onMouseEnter={(_, i) => setHoveredIndex(i)}>
                {eaData.deflectionByCategory.map((_, i) => <Cell key={i} fill={deflectedColor} fillOpacity={opacity(i)} style={{ transition: 'fill-opacity 0.15s' }} />)}
              </Bar>
              <Bar dataKey="escalated" name="Escalated" fill={escalatedColor} stackId="a" radius={[0, 0, 0, 0]} maxBarSize={40} onMouseEnter={(_, i) => setHoveredIndex(i)}>
                {eaData.deflectionByCategory.map((_, i) => <Cell key={i} fill={escalatedColor} fillOpacity={opacity(i)} style={{ transition: 'fill-opacity 0.15s' }} />)}
              </Bar>
              <Bar dataKey="open" name="Open" fill={openColor} stackId="a" radius={[3, 3, 0, 0]} maxBarSize={40} onMouseEnter={(_, i) => setHoveredIndex(i)}>
                {eaData.deflectionByCategory.map((_, i) => <Cell key={i} fill={openColor} fillOpacity={opacity(i)} style={{ transition: 'fill-opacity 0.15s' }} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center', flexShrink: 0, width: 160 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: deflectedColor, flexShrink: 0, marginTop: 3 }} />
            <div>
              <div style={{ fontSize: 13, color: 'var(--text)', fontFamily: SFT, lineHeight: '18px' }}>Resolved by AI</div>
              <div style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT, lineHeight: '14px' }}>Resolved without agent</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: escalatedColor, flexShrink: 0, marginTop: 3 }} />
            <div>
              <div style={{ fontSize: 13, color: 'var(--text)', fontFamily: SFT, lineHeight: '18px' }}>Escalated</div>
              <div style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT, lineHeight: '14px' }}>Required human help</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: openColor, flexShrink: 0, marginTop: 3 }} />
            <div>
              <div style={{ fontSize: 13, color: 'var(--text)', fontFamily: SFT, lineHeight: '18px' }}>Open</div>
              <div style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT, lineHeight: '14px' }}>Still open</div>
            </div>
          </div>
        </div>
      </div>
    </ChartCardShell>
  );
}

const EA_INTAKE_COLORS = [
  'var(--color-chart-blue-fill-1)',
  'var(--color-chart-blue-fill-4)',
  'var(--color-chart-blue-fill-7)',
];

// ─── Topic Trend Heatmap ────────────────────────────────────────────────────────
const INDIGO_SCALE = [
  'var(--color-chart-indigo-fill-8)',
  'var(--color-chart-indigo-fill-7)',
  'var(--color-chart-indigo-fill-6)',
  'var(--color-chart-indigo-fill-5)',
  'var(--color-chart-indigo-fill-4)',
  'var(--color-chart-indigo-fill-3)',
  'var(--color-chart-indigo-fill-2)',
  'var(--color-chart-indigo-fill-1)',
];

const HEATMAP_TOPICS = ['Access & Auth', 'Hardware', 'Network', 'Software', 'Onboarding', 'Email & Comms', 'Printing', 'Other'];

function getHeatmapConfig(timePeriod = 'Last 3 months') {
  timePeriod = timePeriod || 'Last 3 months';
  const today = new Date(2026, 4, 8); // May 8 2026
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const DAYS   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  if (timePeriod === 'This week') {
    // Mon May 4 → Sun May 10
    const monday = new Date(today);
    monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
    const labels = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      return `${DAYS[d.getDay()]} ${d.getDate()}`;
    });
    return { labels, count: 7 };
  }

  if (timePeriod === 'This month') {
    // 31 daily columns for May 2026
    const labels = Array.from({ length: 31 }, (_, i) => String(i + 1));
    return { labels, count: 31, daily: true };
  }

  // "Last 3 months" — 12 weekly Monday anchors
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  const labels = Array.from({ length: 12 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() - (11 - i) * 7);
    return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
  });
  return { labels, count: 12 };
}

const TOPIC_MTTR = {
  'Access & Auth':  '2.1 hrs',
  'Hardware':       '4.2 hrs',
  'Network':        '3.1 hrs',
  'Software':       '2.8 hrs',
  'Onboarding':     '1.8 hrs',
  'Email & Comms':  '1.4 hrs',
  'Printing':       '2.0 hrs',
  'Other':          '3.5 hrs',
};

function HeatmapDetailPanel({ selected, onClose }) {
  if (!selected) return null;
  const { topic, label, value } = selected;
  const aiDeflected   = Math.round(value * 0.46);
  const agentResolved = Math.round(value * 0.44);
  const escalated     = value - aiDeflected - agentResolved;
  const mttr          = TOPIC_MTTR[topic] || '2.4 hrs';
  const rows = [
    { label: 'AI resolved',    count: aiDeflected,   color: 'var(--color-chart-indigo-fill-2)' },
    { label: 'Agent resolved', count: agentResolved, color: 'var(--color-chart-blue-fill-1)'   },
    { label: 'Escalated',      count: escalated,     color: 'var(--chart-neutral)'              },
  ];
  return (
    <div style={{ width: 220, paddingLeft: 20, borderLeft: '1px solid var(--color-border)', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', fontFamily: SFT, lineHeight: '18px' }}>{topic}</div>
          <div style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT, marginTop: 2 }}>{label}</div>
        </div>
        <button type="button" onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-disabled)', padding: 2, lineHeight: 1 }}>
          <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M2 2l8 8M10 2l-8 8" />
          </svg>
        </button>
      </div>

      {/* Total */}
      <div>
        <div style={{ fontSize: 28, fontFamily: SFT, fontWeight: 400, color: 'var(--text)', lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT, marginTop: 4 }}>total requests</div>
      </div>

      {/* Stacked bar — full width = total */}
      <div>
        <div style={{ display: 'flex', height: 8, borderRadius: 4, overflow: 'hidden', gap: 1 }}>
          {rows.map(row => (
            <div key={row.label} style={{ width: `${(row.count / value) * 100}%`, background: row.color, transition: 'width 0.3s ease' }} />
          ))}
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {rows.map(row => (
          <div key={row.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: row.color, flexShrink: 0 }} />
              <span style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT }}>{row.label}</span>
            </div>
            <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--text)', fontFamily: SFT }}>{row.count}</span>
          </div>
        ))}
      </div>

      {/* Time to resolution */}
      <div style={{ paddingTop: 12, borderTop: '1px solid var(--color-border)' }}>
        <div style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT, marginBottom: 4 }}>Avg time to resolution</div>
        <div style={{ fontSize: 22, fontFamily: SFT, fontWeight: 400, color: 'var(--text)', lineHeight: 1 }}>{mttr}</div>
      </div>
    </div>
  );
}

function TopicTrendHeatmap({ data, timePeriod = 'Last 3 months' }) {
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const { labels, count, daily } = getHeatmapConfig(timePeriod);
  const sourceData = daily ? TOPIC_TREND_DAILY : data;
  const visibleData = sourceData.slice(0, count);

  const allValues = visibleData.flatMap(week => HEATMAP_TOPICS.map(t => week[t]));
  const maxVal = Math.max(...allValues);

  function colorForValue(v) {
    const idx = Math.min(7, Math.floor((v / maxVal) * 8));
    return INDIGO_SCALE[idx];
  }

  function textColorForValue(v) {
    const norm = v / maxVal;
    return norm > 0.55 ? 'var(--color-chart-indigo-fill-8)' : 'var(--color-chart-indigo-fill-1)';
  }

  function handleCellClick(topic, colIdx, val) {
    const key = `${topic}-${colIdx}`;
    setSelected(prev => prev?.key === key ? null : { key, topic, colIdx, label: labels[colIdx], value: val });
  }

  const panelOpen = selected !== null;

  return (
    <ChartCardShell title="Request volume by topic" style={{ height: 'auto', gap: 48 }}>
      <div style={{ display: 'flex', gap: 0 }}>

        {/* Heatmap */}
        <div style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
          {/* Topic rows */}
          {HEATMAP_TOPICS.map(topic => (
            <div key={topic} style={{ display: 'flex', alignItems: 'center', gap: 2, marginBottom: 2 }}>
              <div style={{ width: 98, flexShrink: 0, fontSize: 11, color: 'var(--text)', fontFamily: SFT, textAlign: 'right', paddingRight: 8, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {topic}
              </div>
              {visibleData.map((week, colIdx) => {
                const val = week[topic];
                const cellKey = `${topic}-${colIdx}`;
                const isHov = hovered === cellKey;
                const isSel = selected?.key === cellKey;
                return (
                  <div
                    key={colIdx}
                    onMouseEnter={() => setHovered(cellKey)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => handleCellClick(topic, colIdx, val)}
                    style={{
                      flex: 1,
                      height: 28,
                      borderRadius: 3,
                      background: colorForValue(val),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      fontSize: 9,
                      fontFamily: SFT,
                      color: textColorForValue(val),
                      outline: isSel
                        ? '2px solid var(--color-chart-indigo-fill-1)'
                        : isHov ? '1.5px solid var(--color-chart-indigo-fill-1)' : 'none',
                      outlineOffset: isSel ? 1 : -1,
                      position: 'relative',
                      transition: 'outline 0.1s',
                    }}
                  >
                    {!daily && (val / maxVal) > 0.38 ? val : null}
                    {isHov && !isSel && (val / maxVal) <= 0.38 && (
                      <span style={{
                        position: 'absolute',
                        bottom: '110%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        background: 'var(--text)',
                        color: 'var(--surface)',
                        fontSize: 10,
                        fontFamily: SFT,
                        padding: '2px 6px',
                        borderRadius: 4,
                        whiteSpace: 'nowrap',
                        pointerEvents: 'none',
                        zIndex: 10,
                      }}>
                        {val}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}

          {/* X-axis labels */}
          <div style={{ display: 'flex', marginLeft: 100, marginTop: 4, gap: 2 }}>
            {labels.map((label, i) => (
              <div key={i} style={{ flex: 1, textAlign: 'center', fontSize: daily ? 8 : 10, color: 'var(--text-weak)', fontFamily: SFT, lineHeight: '12px' }}>
                {daily ? (i % 5 === 0 ? label : '') : label}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, justifyContent: 'flex-end' }}>
            <span style={{ fontSize: 11, color: 'var(--text-disabled)', fontFamily: SFT }}>low</span>
            <div style={{ display: 'flex', gap: 2 }}>
              {INDIGO_SCALE.map((color, i) => (
                <div key={i} style={{ width: 18, height: 8, borderRadius: 2, background: color }} />
              ))}
            </div>
            <span style={{ fontSize: 11, color: 'var(--text-disabled)', fontFamily: SFT }}>high</span>
          </div>
        </div>

        {/* Detail panel — slides in on cell click */}
        <div style={{
          width: panelOpen ? 220 : 0,
          overflow: 'hidden',
          transition: 'width 0.25s ease',
          flexShrink: 0,
        }}>
          <HeatmapDetailPanel selected={selected} onClose={() => setSelected(null)} />
        </div>

      </div>
    </ChartCardShell>
  );
}

function OverviewEA({ data, total, eaData, timePeriod }) {
  const totalKpi  = data.kpis.find(k => k.label === 'Total Requests');
  const slaKpi    = data.kpis.find(k => k.label === 'SLA Compliance');
  const aiKpi     = data.kpis.find(k => k.label === 'AI resolution rate');
  const mttrKpi   = data.kpis.find(k => k.label === 'MTTR');
  const mttaKpi   = data.kpis.find(k => k.label === 'MTTA');
  const totalCount  = parseInt(totalKpi?.value || '0');
  const slaCount    = Math.round(totalCount * (parseFloat(slaKpi?.value || '0') / 100));
  const aiCount     = Math.round(totalCount * (parseFloat(aiKpi?.value || '0') / 100));
  const gaKpiHoverDetails = {
    'Total Requests':    `${totalCount} requests created, ${totalKpi?.secondary}`,
    'SLA Compliance':    `${slaCount} requests resolved before deadline`,
    'AI resolution rate': `${aiCount} requests resolved by AI without agent`,
    'MTTR':              `Avg ${mttrKpi?.value} from creation to resolution`,
    'MTTA':              `Avg ${mttaKpi?.value} to first agent response on escalated requests`,
  };

  const intakeData  = [...eaData.intakeChannels]
    .sort((a, b) => b.value - a.value)
    .map((d, i) => ({ ...d, color: EA_INTAKE_COLORS[i] }));
  const intakeTotal = intakeData.reduce((s, d) => s + d.value, 0);

  const items = [
    {
      id: 'ea-resolution',
      layout: { x: 0, y: 0, w: 2, h: 8, minH: 5, minW: 1 },
      chart: (
        <BarChartCard
          title="Avg resolution time by topic"
          data={eaData.resolutionTime}
          xKey="topic"
          seriesA={{ key: 'aiDeflected',  label: 'AI deflected',  color: 'var(--color-chart-indigo-fill-2)' }}
          seriesB={{ key: 'agentHandled', label: 'Agent handled', color: 'var(--color-chart-blue-fill-1)' }}
          angledLabels
        />
      ),
    },
    {
      id: 'ea-intake',
      layout: { x: 2, y: 0, w: 1, h: 8, minH: 5, minW: 1 },
      chart: (
        <DonutChartCard
          title="Request intake by channel"
          data={intakeData}
          valueKey="value"
          nameKey="name"
          centerLabel={intakeTotal}
          centerSublabel="requests"
          showPercent
        />
      ),
    },
    {
      id: 'ea-sla-priority',
      layout: { x: 3, y: 0, w: 1, h: 8, minH: 5, minW: 1 },
      chart: <SlaPriorityCard eaData={eaData} />,
    },
    {
      id: 'ea-channel-intake',
      layout: { x: 2, y: 8, w: 2, h: 8, minH: 5, minW: 1 },
      chart: <ChannelIntakeResolvedCard eaData={eaData} />,
    },
    {
      id: 'ea-agent-workload',
      layout: { x: 0, y: 8, w: 2, h: 8, minH: 5, minW: 1 },
      chart: <AgentWorkloadCard eaData={eaData} />,
    },
    {
      id: 'ea-backlog',
      layout: { x: 0, y: 16, w: 4, h: 8, minH: 5, minW: 1 },
      chart: <BacklogGrowthCard data={eaData.backlogGrowth} blueScale />,
    },
  ];

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 24, marginBottom: 24 }}>
        {data.kpis.map((k, i) => (
          <DashboardKpiCard
            key={i}
            {...k}
            secondary={k.label === 'Total Requests' ? null : k.secondary}
            hoverDetail={gaKpiHoverDetails[k.label]}
            inlineHover
          />
        ))}
      </div>
      <div style={{ marginBottom: 24 }}>
        <TopicTrendHeatmap data={TOPIC_TREND} timePeriod={timePeriod} />
      </div>
      <DraggableChartGrid items={items} />
    </>
  );
}

// ─── DashboardView ─────────────────────────────────────────────────────────────

const DASH_TABS_FULL = ['Overview', 'Team'];
const DASH_TABS_MVP  = ['Overview'];
const OVERVIEW_PERIODS = ['This week', 'This month', 'Last 3 months'];

export default function DashboardView({ initialTab = 'Overview', hideTabs = false }) {
  const { version } = useVersion();
  const [queueId, setQueueId] = useState(version === 'ea' ? 'it' : 'all');
  const [activeTab, setActiveTab] = useState(initialTab);
  const [timePeriod, setTimePeriod] = useState(version === 'ga' ? 'Last 3 months' : 'This month');

  const activePeriod = timePeriod || 'Last 3 months';
  const data = DASHBOARD_DATA[queueId][activePeriod];
  const eaData = EA_OVERVIEW_DATA[activePeriod];
  const total = data.ticketsByCategory.reduce((s, d) => s + d.value, 0);

  return (
    <div style={{ height: '100%', overflowY: 'auto', background: 'var(--background-weak)' }}>
      <div style={{ padding: '32px 32px 64px' }}>

        {/* ── Header ──────────────────────────────────────────────────────── */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, gap: 16 }}>
          <h1 style={{ fontFamily: '"SF Pro Display"', fontSize: 20, fontWeight: 500, lineHeight: '28px', letterSpacing: '0.38px', fontFeatureSettings: "'liga' off, 'clig' off", color: 'var(--text)', margin: 0 }}>
            {hideTabs ? 'Team workload' : 'Dashboard'}
          </h1>
          {!hideTabs && version === 'vision' && (
            <QueueDropdown value={queueId} onChange={setQueueId} />
          )}
        </div>

        {/* ── Tab bar (hidden in workload mode) ───────────────────────────── */}
        {!hideTabs && (
        <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)' }}>
          {version === 'vision'
            ? DASH_TABS_FULL.map((tab, i) => (
                <button key={tab} type="button" onClick={() => setActiveTab(tab)}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = 'var(--text)';
                    if (tab !== activeTab) e.currentTarget.style.boxShadow = 'inset var(--color-border-active) 0 -2px';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = tab === activeTab ? 'var(--text)' : 'var(--text-weak)';
                    if (tab !== activeTab) e.currentTarget.style.boxShadow = 'none';
                  }}
                  style={{
                    paddingBottom: 10, marginLeft: i > 0 ? 24 : 0,
                    fontSize: 13, fontFamily: SFT, fontWeight: 500,
                    color: activeTab === tab ? 'var(--text)' : 'var(--text-weak)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    boxShadow: activeTab === tab ? 'inset var(--color-border-active) 0 -2px' : 'none',
                    transition: 'color 0.2s, box-shadow 0.2s',
                  }}>{tab}</button>
              ))
            : (version === 'ea' ? QUEUE_OPTIONS.filter(q => q.id !== 'all') : QUEUE_OPTIONS).map((q, i) => (
                <button key={q.id} type="button" onClick={() => setQueueId(q.id)}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = 'var(--text)';
                    if (q.id !== queueId) e.currentTarget.style.boxShadow = 'inset var(--color-border-active) 0 -2px';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = q.id === queueId ? 'var(--text)' : 'var(--text-weak)';
                    if (q.id !== queueId) e.currentTarget.style.boxShadow = 'none';
                  }}
                  style={{
                    paddingBottom: 10, marginLeft: i > 0 ? 24 : 0,
                    fontSize: 13, fontFamily: SFT, fontWeight: 500,
                    color: queueId === q.id ? 'var(--text)' : 'var(--text-weak)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    boxShadow: queueId === q.id ? 'inset var(--color-border-active) 0 -2px' : 'none',
                    transition: 'color 0.2s, box-shadow 0.2s',
                  }}>{q.label}</button>
              ))
          }
        </div>
        )}

        {/* ── Period toggle — Overview tab only ────────────────────────────── */}
        {!hideTabs && activeTab === 'Overview' && version === 'vision' && (
          <div style={{ display: 'flex', alignItems: 'center', padding: '16px 0', marginBottom: 8 }}>
            <div style={{ display: 'flex', background: 'var(--background-medium)', borderRadius: 8, padding: 3, gap: 2 }}>
              {OVERVIEW_PERIODS.map(p => (
                <button key={p} type="button" onClick={() => setTimePeriod(p)} style={{
                  padding: '5px 12px', borderRadius: 6, border: 'none', cursor: 'pointer',
                  fontSize: 12, fontWeight: timePeriod === p ? 500 : 400, fontFamily: SFT,
                  background: timePeriod === p ? 'var(--surface)' : 'transparent',
                  color: timePeriod === p ? 'var(--text)' : 'var(--text-weak)',
                  boxShadow: timePeriod === p ? 'var(--shadow-sm)' : 'none',
                  transition: 'all 0.12s',
                }}>{p}</button>
              ))}
            </div>
          </div>
        )}
        {/* ── EA period filter button ────────────────────────────────────── */}
        {!hideTabs && activeTab === 'Overview' && version === 'ga' && (
          <div style={{ display: 'flex', alignItems: 'center', padding: '16px 0', marginBottom: 8 }}>
            <PeriodFilterButton value={timePeriod} onChange={setTimePeriod} />
          </div>
        )}

        {/* ── Overview Tab ─────────────────────────────────────────────────── */}
        {!hideTabs && activeTab === 'Overview' && version === 'ea' && (
          <OverviewMVP data={data} total={total} eaData={eaData} />
        )}
        {!hideTabs && activeTab === 'Overview' && version === 'ga' && (
          <OverviewEA data={data} total={total} eaData={eaData} timePeriod={timePeriod} />
        )}
        {!hideTabs && activeTab === 'Overview' && version === 'vision' && (
          <>
            {/* KPI strip */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 24, marginBottom: 24 }}>
              {data.kpis.slice(0, 4).map((kpi, i) => <KpiCard key={i} {...kpi} />)}
            </div>

            {/* Row 1 — Topic volume (full-width) */}
            <div style={{ marginBottom: 24 }}>
              <TopicVolumeCard />
            </div>

            {/* Row 2 — Backlog trend + Integrations */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 24, marginBottom: 24 }}>
              <ChartCard title="Request Backlog Trend" subtitle="6-month trend">
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={data.backlogTrend} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                    <XAxis dataKey="month" tick={TICK} axisLine={false} tickLine={false} />
                    <YAxis tick={TICK} axisLine={false} tickLine={false} width={38} />
                    <RechartsTooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="count" name="Backlog" stroke="var(--selected-background-strong)"
                      strokeWidth={2} dot={{ r: 3, fill: 'var(--selected-background-strong)', strokeWidth: 0 }} activeDot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>
              <DashIntegrationsCard />
            </div>

            {/* Row 3 — Ticket Resolution by Type */}
            <div style={{ marginBottom: 24 }}><TicketResolutionTable /></div>

            {/* Row 4 — KB Performance + KB Optimizations */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <KBPerformanceCard />
              <KBOptimizationsCard />
            </div>
          </>
        )}

        {/* ── Team Tab ──────────────────────────────────────────────────────── */}
        {(hideTabs || (activeTab === 'Team' && version === 'vision')) && <TeamTab />}


      </div>
    </div>
  );
}
