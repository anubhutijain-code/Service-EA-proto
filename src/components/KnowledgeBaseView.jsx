import { useState, useRef, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Avatar from './ui/Avatar';
import { StatusChip } from '../ui';
import RightPanelOverlay from './RightPanelOverlay';
import { KB_PROJECTS, KB_ARTICLES, KB_LEARNINGS, INTEGRATION_CONFIG, formatDate, formatRelativeTime, GDRIVE_FOLDER_DEFAULTS, GDRIVE_ARTICLE_TITLES } from '../data/knowledgeBase';
import FilterPanel, { applyFilters } from './ui/FilterPanel';
import { SFT, LIGA } from '../constants/typography';
import { useVersion } from '../contexts/VersionContext';
import { useFeatureFlags } from '../contexts/FeatureFlagContext';
import { KBEmptyState, KBEAEmptyState, CreateKnowledgeBaseModal, GoogleDriveConnectModal, AddKnowledgeBaseModal } from './GoogleDriveSyncFlow';
import ArticleRow from './ArticleRow';
import SourceChip from './ui/SourceChip';
import SecondaryButton from './ui/SecondaryButton';
import AddArticleModal from './AddArticleModal';
import JumpstartModal from './JumpstartModal';
import GoogleDriveIcon from './ui/GoogleDriveIcon';
import SharePointIcon from './ui/SharePointIcon';
import SubtleIconButton from '../ui/primitives/subtle_icon_button/subtle_icon_button';
import rightArrowIcon from '../../assets/icons/right-arrow.svg';
import syncIcon from '../../assets/icons/Sync(12px).svg';
import { HStack } from 'asana/web/ui/stack/h_stack';
import { InlineText } from 'asana/web/ui/typography/inline_text';
import { ColorlessPill } from 'asana/web/ui/pills/colorless_pill';
import { useServices } from '../contexts/ServicesContext';
import { cx } from '../ui/util/cx';
import './_new_kb_article_index.scss';

// ─── Filter config ────────────────────────────────────────────────────────────
const KB_FILTER_FIELDS = [
  { id: 'status',   label: 'Status',   type: 'select', options: ['Published', 'Draft', 'Archived', 'Unpublished'] },
  { id: 'source',   label: 'Source',   type: 'select', options: ['confluence', 'slab', 'notion', 'internal'] },
  { id: 'category', label: 'Category', type: 'text' },
  { id: 'author',   label: 'Author',   type: 'text' },
];

const KB_QUICK_FILTERS = [
  { id: 'published', label: 'Published', rules: [{ field: 'status', op: 'is', value: 'Published' }] },
  { id: 'draft',     label: 'Draft',     rules: [{ field: 'status', op: 'is', value: 'Draft' }] },
  { id: 'internal',  label: 'Internal',  rules: [{ field: 'source', op: 'is', value: 'internal' }] },
];

const KB_ACCESSORS = {
  status:   a => a.status,
  source:   a => a.source ?? 'internal',
  category: a => a.category,
  author:   a => a.author,
};

// ─── Shared typography ─────────────────────────────────────────────────────────
const typoCell = { fontFamily: SFT, fontSize: '14px', fontWeight: 400, lineHeight: '20px', color: 'var(--text)', ...LIGA };
const typoMeta = { fontFamily: SFT, fontSize: '12px', fontWeight: 400, lineHeight: '18px', color: 'var(--text-weak)', ...LIGA };
const COL = 'text-xs font-medium text-text-weak px-2 py-2 text-left whitespace-nowrap flex items-center';
const CELL = 'px-2 flex items-center';
const divStyle = { borderRight: '1px solid var(--border)' };

// ─── Status chip sentiment map ─────────────────────────────────────────────────
const STATUS_SENTIMENT = {
  'Published':   'success',
  'Draft':       'warning',
  'Archived':    'neutral',
  'Unpublished': 'danger',
};

// ─── Icons ─────────────────────────────────────────────────────────────────────

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="var(--text-disabled)" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="7" cy="7" r="5" /><path d="M12 12l-2.5-2.5" />
    </svg>
  );
}
function SortIcon() {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 5h12M4 8h8M6 11h4" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M3 3l10 10M13 3L3 13" />
    </svg>
  );
}
function SpinnerIcon() {
  return (
    <svg className="animate-spin" viewBox="0 0 10 10" width="12" height="12" style={{ flexShrink: 0 }}>
      <circle cx="5" cy="5" r="3.5" stroke="var(--border-strong)" strokeWidth="1.5" fill="none" />
      <path d="M5 1.5A3.5 3.5 0 0 1 8.5 5" stroke="var(--selected-background-strong)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// ─── Integration source icon ───────────────────────────────────────────────────

function SourceIcon({ type, size = 16 }) {
  if (type === 'confluence') {
    return (
      <svg viewBox="0 0 16 16" width={size} height={size} aria-label="Confluence">
        <path d="M1.3 11.6c-.2.3-.5.8-.7 1.1-.2.4 0 .8.4 1l2.6 1.5c.4.2.9.1 1.1-.3.2-.3.4-.7.7-1.1 1.8-2.7 3.8-2.4 5.7-.3l2.5 1.5c.4.2.9.1 1.1-.3l1.4-2.5c.2-.4.1-.9-.3-1.1l-2.6-1.5C9.6 8.1 5.2 7.3 1.3 11.6z" fill="#0065FF" opacity=".85"/>
        <path d="M14.7 4.4c.2-.3.5-.8.7-1.1.2-.4 0-.8-.4-1L12.4.8c-.4-.2-.9-.1-1.1.3-.2.3-.4.7-.7 1.1C8.8 4.9 6.8 4.6 4.9 2.5L2.4 1C2 .8 1.5.9 1.3 1.3L-.1 3.8c-.2.4-.1.9.3 1.1l2.6 1.5C6.4 7.9 10.8 8.7 14.7 4.4z" fill="#2684FF" opacity=".85"/>
      </svg>
    );
  }
  if (type === 'slab') {
    return (
      <svg viewBox="0 0 16 16" width={size} height={size} aria-label="Slab">
        <rect x="1" y="1" width="14" height="14" rx="3" fill="#7C3AED" />
        <path d="M5 11.5V4.5h3.5a2 2 0 0 1 0 4H5m0 3h4a2 2 0 0 0 0-4H5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    );
  }
  if (type === 'notion') {
    return (
      <svg viewBox="0 0 16 16" width={size} height={size} aria-label="Notion">
        <rect x="1" y="1" width="14" height="14" rx="3" fill="var(--text)" />
        <path d="M5 4h4.5L12 6.5V12H5V4z" fill="white" stroke="none"/>
        <path d="M9.5 4v2.5H12" stroke="var(--text)" strokeWidth="0.8" fill="none"/>
        <path d="M6.5 7.5h3M6.5 9.5h3" stroke="var(--text-disabled)" strokeWidth="0.8" strokeLinecap="round"/>
      </svg>
    );
  }
  if (type === 'gdrive') {
    return (
      <svg viewBox="0 0 16 16" width={size} height={size} aria-label="Google Drive">
        <path d="M2 12.5L4.5 8.5H13.5L11 12.5H2z" fill="#4285F4"/>
        <path d="M6 2.5L2 9.5L4.5 8.5L8 2.5H6z" fill="#FBBC04"/>
        <path d="M8 2.5L13.5 8.5L11 12.5L5.5 8.5L8 2.5z" fill="#34A853"/>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-label="Internal">
      <rect x="1" y="1" width="14" height="14" rx="3" fill="var(--background-strong)" />
      <path d="M8 4v8M4 8h8" stroke="var(--text-disabled)" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

// ─── Integration badge (shown in header) ──────────────────────────────────────

function IntegrationBadge({ source, onManage, onAdd }) {
  if (!source) {
    return (
      <button
        type="button"
        onClick={onAdd}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          height: 26, padding: '0 10px', borderRadius: 6,
          fontSize: 12, fontFamily: SFT, fontWeight: 500,
          border: '1px dashed var(--border-strong)',
          background: 'transparent', color: 'var(--text-weak)', cursor: 'pointer',
          transition: 'border-color 0.1s, color 0.1s',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--selected-background-strong)'; e.currentTarget.style.color = 'var(--selected-text)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-strong)'; e.currentTarget.style.color = 'var(--text-weak)'; }}
      >
        <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M6 1v10M1 6h10"/>
        </svg>
        Add integration
      </button>
    );
  }

  const cfg = INTEGRATION_CONFIG[source.type] ?? {};
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {/* Source pill */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 5,
        padding: '3px 8px 3px 6px', borderRadius: 6,
        background: cfg.bg, border: `1px solid ${cfg.color}22`,
        fontSize: 12, fontFamily: SFT, fontWeight: 500, color: cfg.color,
      }}>
        <SourceIcon type={source.type} size={13} />
        {cfg.label}
        <span style={{ width: 1, height: 10, background: `${cfg.color}44`, flexShrink: 0 }} />
        <span style={{ fontSize: 11, fontWeight: 400, color: cfg.color, opacity: 0.8 }}>
          {source.space}
        </span>
      </div>

      {/* Sync status */}
      <span style={{ fontSize: 11, color: 'var(--text-disabled)', fontFamily: SFT }}>
        Synced {formatRelativeTime(source.syncedAt)}
      </span>

      {/* Manage button */}
      <button
        type="button"
        onClick={onManage}
        style={{
          height: 24, padding: '0 8px', fontSize: 11, fontFamily: SFT, fontWeight: 500,
          borderRadius: 5, border: '1px solid var(--border)', background: 'transparent',
          color: 'var(--text-weak)', cursor: 'pointer', transition: 'all 0.1s',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-strong)'; e.currentTarget.style.color = 'var(--text)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-weak)'; }}
      >
        Manage
      </button>
    </div>
  );
}

// ─── Manage Integration Panel ──────────────────────────────────────────────────

function ManageIntegrationPanel({ project, allArticles, onClose }) {
  const source = project.source;
  const [autoSync, setAutoSync] = useState(source?.autoSync ?? false);
  const [syncing, setSyncing] = useState(false);
  const [lastSynced, setLastSynced] = useState(source?.syncedAt ?? null);
  const cfg = source ? (INTEGRATION_CONFIG[source.type] ?? {}) : {};
  const syncedCount = allArticles.filter(a => a.source === source?.type).length;
  const internalCount = allArticles.filter(a => a.source === 'internal').length;

  function handleSyncNow() {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      setLastSynced(new Date().toISOString());
    }, 2200);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>

      {/* Header */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', fontFamily: SFT }}>Integration settings</span>
        <button
          type="button" onClick={onClose}
          style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', borderRadius: 6, cursor: 'pointer', background: 'transparent', color: 'var(--text-disabled)' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; e.currentTarget.style.color = 'var(--text)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-disabled)'; }}
        >
          <CloseIcon />
        </button>
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>

        {source ? (
          <>
            {/* ── Connection ── */}
            <Section title="Connection">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: cfg.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: `1px solid ${cfg.color}22` }}>
                  <SourceIcon type={source.type} size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', fontFamily: SFT, marginBottom: 4 }}>{cfg.label}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <FieldRow label="Workspace" value={source.workspace} />
                    <FieldRow label="Space" value={source.space} />
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '3px 8px', borderRadius: 999, background: 'var(--success-background)', flexShrink: 0 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--success-text)', flexShrink: 0 }} />
                  <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--success-text)', fontFamily: SFT }}>Connected</span>
                </div>
              </div>
            </Section>

            <Divider />

            {/* ── Sync ── */}
            <Section title="Sync">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {/* Last synced row */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 13, color: 'var(--text)', fontFamily: SFT, marginBottom: 2 }}>Last synced</div>
                    <div style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT }}>
                      {lastSynced ? new Date(lastSynced).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleSyncNow}
                    disabled={syncing}
                    style={{
                      height: 30, padding: '0 12px', fontSize: 12, fontFamily: SFT, fontWeight: 500,
                      borderRadius: 6, border: '1px solid var(--border)', cursor: syncing ? 'default' : 'pointer',
                      background: 'var(--background-weak)', color: syncing ? 'var(--text-disabled)' : 'var(--text)',
                      display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0,
                      transition: 'all 0.1s',
                    }}
                    onMouseEnter={e => { if (!syncing) e.currentTarget.style.background = 'var(--background-medium)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'var(--background-weak)'; }}
                  >
                    {syncing && <SpinnerIcon />}
                    {syncing ? 'Syncing…' : 'Sync now'}
                  </button>
                </div>

                {/* Auto-sync toggle */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 13, color: 'var(--text)', fontFamily: SFT, marginBottom: 2 }}>Auto-sync</div>
                    <div style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT }}>Every {source.syncInterval}</div>
                  </div>
                  <Toggle value={autoSync} onChange={setAutoSync} />
                </div>
              </div>
            </Section>

            <Divider />

            {/* ── Content ── */}
            <Section title="Content">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <ContentRow icon={<SourceIcon type={source.type} size={14} />} label={`Synced from ${cfg.label}`} count={syncedCount} />
                <ContentRow icon={<InternalDot />} label="Created manually" count={internalCount} />
              </div>
            </Section>

            <Divider />

            {/* ── Danger zone ── */}
            <Section title="Danger zone">
              <button
                type="button"
                style={{
                  height: 32, padding: '0 14px', fontSize: 13, fontFamily: SFT, fontWeight: 500,
                  borderRadius: 6, border: '1px solid var(--danger-background-strong)', cursor: 'pointer',
                  background: 'var(--danger-background)', color: 'var(--danger-text)',
                  display: 'flex', alignItems: 'center', gap: 6,
                  transition: 'all 0.1s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--danger-background-strong)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--danger-background)'; }}
              >
                <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 2l10 10M12 2L2 12"/>
                </svg>
                Disconnect integration
              </button>
              <p style={{ fontSize: 11, color: 'var(--text-disabled)', fontFamily: SFT, margin: '8px 0 0' }}>
                Removes the sync connection. Existing articles are not deleted.
              </p>
            </Section>
          </>
        ) : (
          /* ── No integration ── */
          <div>
            <p style={{ fontSize: 13, color: 'var(--text-weak)', fontFamily: SFT, marginBottom: 20 }}>
              Connect a source to automatically sync articles from your documentation tools.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {Object.entries(INTEGRATION_CONFIG).map(([type, cfg]) => (
                <button
                  key={type}
                  type="button"
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                    borderRadius: 8, border: '1px solid var(--border)', cursor: 'pointer',
                    background: 'var(--background-weak)', textAlign: 'left',
                    transition: 'border-color 0.1s, background 0.1s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-strong)'; e.currentTarget.style.background = 'var(--background-medium)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--background-weak)'; }}
                >
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: cfg.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <SourceIcon type={type} size={18} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', fontFamily: SFT }}>{cfg.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-weak)', fontFamily: SFT }}>Sync articles from {cfg.label}</div>
                  </div>
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="var(--text-disabled)" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M6 4l4 4-4 4"/>
                  </svg>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Small helper components ───────────────────────────────────────────────────

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 4 }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-disabled)', fontFamily: SFT, marginBottom: 12 }}>{title}</div>
      {children}
    </div>
  );
}

function Divider() {
  return <div style={{ height: 1, background: 'var(--border)', margin: '20px 0' }} />;
}

function FieldRow({ label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ fontSize: 11, color: 'var(--text-disabled)', fontFamily: SFT, minWidth: 64 }}>{label}</span>
      <span style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT }}>{value}</span>
    </div>
  );
}

function ContentRow({ icon, label, count }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {icon}
        <span style={{ fontSize: 12, color: 'var(--text-weak)', fontFamily: SFT }}>{label}</span>
      </div>
      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', fontFamily: SFT }}>{count}</span>
    </div>
  );
}

function InternalDot() {
  return <span style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--background-strong)', border: '1px solid var(--border-strong)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }} />;
}

function Toggle({ value, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      style={{
        width: 36, height: 20, borderRadius: 999, border: 'none', cursor: 'pointer', padding: 2,
        background: value ? 'var(--selected-background-strong)' : 'var(--background-strong)',
        transition: 'background 0.2s', display: 'flex', alignItems: 'center',
        flexShrink: 0,
      }}
    >
      <span style={{
        width: 16, height: 16, borderRadius: '50%', background: 'var(--surface)',
        boxShadow: 'var(--shadow-sm)',
        transform: value ? 'translateX(16px)' : 'translateX(0)',
        transition: 'transform 0.2s',
        display: 'block',
      }} />
    </button>
  );
}

// ─── Legacy colored source chip (Vision-only TableRow) ────────────────────────
// Kept for the Vision-only old detail view. The canonical reusable chip is the
// neutral-background `SourceChip` from './ui/SourceChip'.

function LegacySourceChip({ type }) {
  const cfg = INTEGRATION_CONFIG[type];
  if (!cfg) {
    return (
      <span style={{
        display: 'inline-flex', alignItems: 'center',
        padding: '1px 6px', borderRadius: 4,
        background: 'var(--background-medium)',
        fontSize: 11, fontWeight: 500, color: 'var(--text-weak)',
        fontFamily: SFT, whiteSpace: 'nowrap',
      }}>
        Internal
      </span>
    );
  }
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '1px 6px', borderRadius: 4,
      background: cfg.bg, fontSize: 11, fontWeight: 500, color: cfg.color, fontFamily: SFT,
      whiteSpace: 'nowrap',
    }}>
      <SourceIcon type={type} size={11} />
      {cfg.label}
    </span>
  );
}

// ─── Table header ──────────────────────────────────────────────────────────────

function TableHeaderRow({ children, className = '', style }) {
  return (
    <div
      className={`flex items-stretch w-full bg-[var(--surface)] sticky top-0 z-[2] ${className}`}
      style={{ borderBottom: '1px solid var(--border)', ...style }}
    >
      {children}
    </div>
  );
}

function TableHeader() {
  return (
    <TableHeaderRow>
      <div className={`${COL} w-[44px] shrink-0 justify-center`}>#</div>
      <div className={`${COL} sticky left-[44px] bg-[var(--surface)] z-[3] w-[280px] shrink-0`} style={divStyle}>Article name</div>
      <div className={`${COL} sticky left-[324px] bg-[var(--surface)] z-[3] w-[120px] shrink-0`} style={divStyle}>Source</div>
      <div className={`${COL} w-[150px] shrink-0`} style={divStyle}>Author</div>
      <div className={`${COL} w-[120px] shrink-0`} style={divStyle}>Status</div>
      <div className={`${COL} w-[150px] shrink-0`} style={divStyle}>Category</div>
      <div className={`${COL} w-[130px] shrink-0`}>Last updated</div>
    </TableHeaderRow>
  );
}

// ─── Table row ─────────────────────────────────────────────────────────────────

function TableRow({ article, index, onClick }) {
  const sentiment = STATUS_SENTIMENT[article.status] ?? 'neutral';
  const hasContent = article.content?.length > 0;
  return (
    <div
      role="row"
      onClick={hasContent ? onClick : undefined}
      className="group flex items-stretch w-full bg-background-weak hover:bg-background-medium transition-colors"
      style={{ height: 44, borderBottom: '1px solid var(--border)', cursor: hasContent ? 'pointer' : 'default' }}
    >
      <div className={`${CELL} w-[44px] shrink-0 justify-center`} style={{ ...typoMeta, fontSize: 11 }}>{index + 1}</div>
      <div className={`${CELL} sticky left-[44px] z-[1] w-[280px] shrink-0 bg-background-weak group-hover:bg-background-medium`} style={divStyle}>
        <span className="truncate max-w-[250px]" style={typoCell}>{article.title}</span>
      </div>
      <div className={`${CELL} sticky left-[324px] z-[1] w-[120px] shrink-0 bg-background-weak group-hover:bg-background-medium`} style={divStyle}>
        <LegacySourceChip type={article.source ?? 'internal'} />
      </div>
      <div className={`${CELL} w-[150px] shrink-0 gap-2`} style={{ ...divStyle, ...typoCell }}>
        <Avatar name={article.author} size={22} />
        <span className="truncate max-w-[100px]">{article.author}</span>
      </div>
      <div className={`${CELL} w-[120px] shrink-0`} style={divStyle}>
        <StatusChip sentiment={sentiment} size="sm">{article.status}</StatusChip>
      </div>
      <div className={`${CELL} w-[150px] shrink-0`} style={{ ...divStyle, ...typoMeta }}>
        <span className="truncate max-w-[130px]">{article.category}</span>
      </div>
      <div className={`${CELL} w-[130px] shrink-0`} style={typoMeta}>
        {formatDate(article.updatedAt)}
      </div>
    </div>
  );
}

// ─── Learnings view ────────────────────────────────────────────────────────────


const LEARNING_STATUS_BADGE = {
  new:       { bg: 'var(--selected-background)', color: 'var(--selected-text)' },
  reviewed:  { bg: 'var(--success-background)',  color: 'var(--success-text)'  },
  dismissed: { bg: 'var(--background-medium)',   color: 'var(--text-disabled)' },
};

function BulbIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2a4 4 0 0 1 2.5 7.1c-.3.3-.5.7-.5 1.1V11H6v-.8c0-.4-.2-.8-.5-1.1A4 4 0 0 1 8 2z"/>
      <path d="M6 13h4M7 15h2"/>
    </svg>
  );
}

function LearningCard({ learning, linkedArticle, onAction }) {
  const badge = LEARNING_STATUS_BADGE[learning.status];
  const ticketCount = learning.sourceTickets.length;
  const isUpdate = learning.type === 'update-article';

  return (
    <div style={{
      background: 'var(--background-weak)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '16px 18px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
    }}>
      {/* Top row: type tag + category + status + date */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 4,
          padding: '2px 7px', borderRadius: 4, fontSize: 11, fontWeight: 500, fontFamily: SFT,
          background: isUpdate ? 'var(--warning-background)' : 'var(--background-medium)',
          color: isUpdate ? 'var(--warning-text)' : 'var(--text-disabled)',
          flexShrink: 0,
        }}>
          {isUpdate
            ? <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M1 6A5 5 0 1 1 3.5 10.3M1 9.5V6.5h3"/></svg>
            : <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M6 1v10M1 6h10"/></svg>
          }
          {isUpdate ? 'Update existing' : 'New article'}
        </span>
        <span style={{ fontSize: 11, color: 'var(--text-disabled)', fontFamily: SFT, padding: '2px 7px', borderRadius: 4, background: 'var(--background-medium)' }}>
          {learning.category}
        </span>
        <span style={{
          display: 'inline-flex', alignItems: 'center', padding: '2px 8px',
          borderRadius: 4, fontSize: 11, fontWeight: 600, fontFamily: SFT,
          background: badge.bg, color: badge.color, textTransform: 'capitalize',
        }}>
          {learning.status}
        </span>
        <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-disabled)', fontFamily: SFT }}>
          Detected {formatDate(learning.detectedAt.slice(0, 10))}
        </span>
      </div>

      {/* Gap description */}
      <div>
        <p style={{ fontFamily: SFT, fontSize: 14, fontWeight: 500, color: 'var(--text)', margin: '0 0 4px', lineHeight: '20px' }}>
          {learning.gap}
        </p>
        <p style={{ fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', margin: 0, lineHeight: '18px' }}>
          AI suggests: <span style={{ fontStyle: 'italic' }}>"{learning.suggestion}"</span>
        </p>
      </div>

      {/* Linked article (update type only) */}
      {isUpdate && linkedArticle && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="var(--text-disabled)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <rect x="1" y="1" width="10" height="10" rx="1.5"/><path d="M3 4h6M3 6.5h6M3 9h4"/>
          </svg>
          <span style={{ fontFamily: SFT, fontSize: 11, color: 'var(--text-disabled)', flexShrink: 0 }}>Updates</span>
          <span style={{
            fontFamily: SFT, fontSize: 11, fontWeight: 500, color: 'var(--text-weak)',
            background: 'var(--background-medium)', borderRadius: 4, padding: '1px 7px',
            whiteSpace: 'nowrap', maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', cursor: 'pointer',
          }}>
            {linkedArticle.title}
          </span>
        </div>
      )}

      {/* Source tickets */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
        <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="var(--text-disabled)" strokeWidth="1.4" strokeLinecap="round">
          <rect x="1" y="1" width="12" height="12" rx="2"/><path d="M4 7h6M4 4.5h6M4 9.5h4"/>
        </svg>
        <span style={{ fontFamily: SFT, fontSize: 11, color: 'var(--text-disabled)' }}>From</span>
        {learning.sourceTickets.slice(0, 2).map(t => (
          <span key={t.id} style={{
            fontFamily: SFT, fontSize: 11, color: 'var(--selected-text)',
            background: 'var(--selected-background)', borderRadius: 4, padding: '1px 6px',
            cursor: 'pointer', whiteSpace: 'nowrap',
          }}>
            {t.id}
          </span>
        ))}
        {ticketCount > 2 && (
          <span style={{ fontFamily: SFT, fontSize: 11, color: 'var(--text-disabled)' }}>+{ticketCount - 2} more</span>
        )}
      </div>

      {/* Actions */}
      {learning.status !== 'dismissed' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 2 }}>
          <button
            type="button"
            onClick={() => onAction(learning.id, 'create')}
            style={{
              height: 30, padding: '0 12px', fontSize: 12, fontFamily: SFT, fontWeight: 500,
              borderRadius: 6, border: '1px solid var(--border)', cursor: 'pointer',
              background: 'var(--background-weak)', color: 'var(--text)',
              display: 'flex', alignItems: 'center', gap: 5, transition: 'all 0.1s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-strong)'; e.currentTarget.style.background = 'var(--background-medium)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--background-weak)'; }}
          >
            {isUpdate
              ? <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 6A5 5 0 1 1 3.5 10.3M1 9.5V6.5h3"/></svg>
              : <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 1v10M1 6h10"/></svg>
            }
            {isUpdate ? 'Update article' : 'Create article'}
          </button>
          {learning.status === 'new' && (
            <button
              type="button"
              onClick={() => onAction(learning.id, 'dismiss')}
              style={{
                height: 30, padding: '0 4px', fontSize: 12, fontFamily: SFT, fontWeight: 400,
                border: 'none', cursor: 'pointer', background: 'transparent',
                color: 'var(--text-disabled)', transition: 'color 0.1s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-weak)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-disabled)'; }}
            >
              Dismiss
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function LearningsTab({ projectId, allArticles }) {
  const allLearnings = KB_LEARNINGS.filter(l => l.projectId === projectId);
  const articleMap = Object.fromEntries(allArticles.map(a => [a.id, a]));
  const [statuses, setStatuses] = useState(() => {
    const s = {};
    allLearnings.forEach(l => { s[l.id] = l.status; });
    return s;
  });

  function handleAction(id, action) {
    if (action === 'dismiss') {
      setStatuses(prev => ({ ...prev, [id]: 'dismissed' }));
    } else if (action === 'create') {
      setStatuses(prev => ({ ...prev, [id]: 'reviewed' }));
    }
  }

  if (allLearnings.length === 0) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 240, gap: 10, color: 'var(--text-disabled)' }}>
        <BulbIcon />
        <p style={{ fontFamily: SFT, fontSize: 13, margin: 0 }}>No learnings yet — they appear as AI detects knowledge gaps from tickets.</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {allLearnings.map(l => (
          <LearningCard
            key={l.id}
            learning={{ ...l, status: statuses[l.id] ?? l.status }}
            linkedArticle={l.linkedArticleId ? articleMap[l.linkedArticleId] : null}
            onAction={handleAction}
          />
        ))}
      </div>
    </div>
  );
}

// ─── KB Landing page ───────────────────────────────────────────────────────────

// Asana-style project icon colors per KB project
const PROJ_BG = { 'it-kb': '#E87264', 'hr-kb': '#4CA57E', 'eng-kb': '#4573D2', 'onb-kb': '#A97FD4' };

function KBProjectIcon({ project, size = 28 }) {
  const bg = PROJ_BG[project.id] ?? 'var(--text-disabled)';
  const iconSize = Math.round(size * 0.54);
  return (
    <div style={{
      width: size, height: size, borderRadius: 6, background: bg, flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {/* List-rows icon — matches Asana list project icon */}
      <svg viewBox="0 0 14 12" width={iconSize} height={iconSize} fill="none" aria-hidden="true">
        <path d="M0 1.5h14M0 6h14M0 10.5h9" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

// ─── KB folder row (landing page) ─────────────────────────────────────────────

const folderShimmerStyle = `
@keyframes folderRowShimmer {
  from { background-position: -200px 0; }
  to   { background-position: calc(200px + 100%) 0; }
}
`;

function FolderShimmerBar({ width, height = 14, borderRadius = 4 }) {
  return (
    <div style={{
      width, height, borderRadius,
      background: 'linear-gradient(90deg, var(--background-medium) 25%, var(--border) 50%, var(--background-medium) 75%)',
      backgroundSize: '400px 100%',
      animation: 'folderRowShimmer 1.5s infinite',
      flexShrink: 0,
    }} />
  );
}

function LoadingFolderRow() {
  return (
    <div style={{
      position: 'relative',
      display: 'flex', alignItems: 'center',
      height: 52, padding: '0 24px',
      gap: 16,
    }}>
      <div style={{ position: 'absolute', left: 24, right: 24, bottom: 0, height: 1, background: 'var(--border)' }} aria-hidden="true" />
      <style>{folderShimmerStyle}</style>
      {/* Icon box */}
      <FolderShimmerBar width={32} height={32} borderRadius={8} />
      {/* Name */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <FolderShimmerBar width="55%" height={14} />
      </div>
      {/* Sources */}
      <div style={{ width: 200, padding: '0 8px' }}>
        <FolderShimmerBar width={88} height={22} borderRadius={4} />
      </div>
      {/* Articles */}
      <div style={{ width: 100, padding: '0 8px' }}>
        <FolderShimmerBar width={28} height={14} />
      </div>
      {/* Last updated */}
      <div style={{ width: 100, padding: '0 8px' }}>
        <FolderShimmerBar width={56} height={14} />
      </div>
      {/* More button spacer */}
      <div style={{ width: 28, flexShrink: 0 }} />
    </div>
  );
}

function KBFolderRow({ folder, syncing, onClick, onCopyLink, onDelete }) {
  const [hovered, setHovered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleDocClick(e) {
      if (!menuRef.current?.contains(e.target)) setMenuOpen(false);
    }
    document.addEventListener('mousedown', handleDocClick);
    return () => document.removeEventListener('mousedown', handleDocClick);
  }, [menuOpen]);

  if (syncing) return <LoadingFolderRow />;

  const moreVisible = hovered || menuOpen;

  return (
    <div
      onClick={!menuOpen ? onClick : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        display: 'flex', alignItems: 'center',
        height: 52, padding: '0 24px',
        gap: 16, cursor: 'pointer',
        transition: 'background 0.1s',
        background: (hovered || menuOpen) ? 'var(--background-medium)' : 'transparent',
      }}
    >
      <div style={{ position: 'absolute', left: 24, right: 24, bottom: 0, height: 1, background: 'var(--border)' }} aria-hidden="true" />
      {/* Icon box */}
      <div style={{
        width: 32, height: 32, borderRadius: 8, flexShrink: 0,
        border: '1px solid var(--border)', background: 'var(--background-medium)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
          <path d="M0.5 14H5.511C5.755 14 5.995 14.0595 6.211 14.1734C6.427 14.2872 6.612 14.452 6.7495 14.6535L6.837 14.782C6.9305 14.9185 7.085 15 7.25 15H7.75C7.9155 15 8.07 14.9185 8.163 14.782L8.2505 14.654C8.388 14.4524 8.573 14.2874 8.789 14.1735C9.005 14.0595 9.245 13.9999 9.489 14H14.5C14.6326 14 14.7598 13.9473 14.8536 13.8536C14.9473 13.7598 15 13.6326 15 13.5V1.5C15 1.36739 14.9473 1.24021 14.8536 1.14645C14.7598 1.05268 14.6326 1 14.5 1H9.5C9.11174 1.00006 8.72884 1.0906 8.38167 1.26444C8.0345 1.43829 7.73263 1.69065 7.5 2.0015C7.26737 1.69065 6.9655 1.43829 6.61833 1.26444C6.27116 1.0906 5.88826 1.00006 5.5 1H0.5C0.367392 1 0.240215 1.05268 0.146447 1.14645C0.0526784 1.24021 0 1.36739 0 1.5L0 13.5C0 13.6326 0.0526784 13.7598 0.146447 13.8536C0.240215 13.9473 0.367392 14 0.5 14ZM8 3.5C8 2.673 8.673 2 9.5 2H14V13H9.489C8.9528 12.9999 8.431 13.1722 8 13.4915V3.5ZM1 2H5.5C6.327 2 7 2.673 7 3.5V13.4915C6.569 13.1722 6.047 12.9998 5.511 13H1V2Z" fill="var(--icon)"/>
        </svg>
      </div>

      {/* Name */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <span style={{
          fontFamily: SFT, fontSize: 14, fontWeight: 500, color: 'var(--text)',
          display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          ...LIGA,
        }}>
          {folder.name}
        </span>
      </div>

      {/* Sources */}
      <div style={{ width: 200, padding: '0 8px', display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
        {(folder.sources && folder.sources.length > 0
          ? folder.sources
          : folder.sourceType
            ? [folder.sourceType]
            : ['internal']
        ).map((t, i) => <SourceChip key={`${t}-${i}`} source={t} />)}
      </div>

      {/* Articles */}
      <div style={{ width: 100, padding: '0 8px', display: 'flex', alignItems: 'center' }}>
        <span style={{ fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', ...LIGA }}>{folder.articleCount}</span>
      </div>

      {/* Last updated */}
      <div style={{ width: 100, padding: '0 8px', fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', ...LIGA }}>
        {folder.syncedAt ? formatRelativeTime(folder.syncedAt) : '—'}
      </div>

      {/* More button (hover-revealed) */}
      <div ref={menuRef} style={{ width: 28, flexShrink: 0, position: 'relative' }}>
        <button
          type="button"
          aria-label="More options"
          onClick={(e) => { e.stopPropagation(); setMenuOpen(v => !v); }}
          style={{
            width: 28, height: 28,
            visibility: moreVisible ? 'visible' : 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: menuOpen ? 'var(--background-strong)' : 'transparent',
            border: 'none', cursor: 'pointer', borderRadius: 6,
            color: 'var(--text-weak)', padding: 0,
          }}
          onMouseEnter={e => { if (!menuOpen) e.currentTarget.style.background = 'var(--background-strong)'; }}
          onMouseLeave={e => { if (!menuOpen) e.currentTarget.style.background = 'transparent'; }}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M9.49902 7.998C9.49902 8.39583 9.34099 8.77736 9.05968 9.05866C8.77838 9.33997 8.39685 9.498 7.99902 9.498C7.6012 9.498 7.21967 9.33997 6.93836 9.05866C6.65706 8.77736 6.49902 8.39583 6.49902 7.998C6.49902 7.60018 6.65706 7.21865 6.93836 6.93734C7.21967 6.65604 7.6012 6.498 7.99902 6.498C8.39685 6.498 8.77838 6.65604 9.05968 6.93734C9.34099 7.21865 9.49902 7.60018 9.49902 7.998ZM14.499 6.498C14.1012 6.498 13.7197 6.65604 13.4384 6.93734C13.1571 7.21865 12.999 7.60018 12.999 7.998C12.999 8.39583 13.1571 8.77736 13.4384 9.05866C13.7197 9.33997 14.1012 9.498 14.499 9.498C14.8968 9.498 15.2784 9.33997 15.5597 9.05866C15.841 8.77736 15.999 8.39583 15.999 7.998C15.999 7.60018 15.841 7.21865 15.5597 6.93734C15.2784 6.65604 14.8968 6.498 14.499 6.498ZM1.49902 9.498C1.89685 9.498 2.27838 9.33997 2.55968 9.05866C2.84099 8.77736 2.99902 8.39583 2.99902 7.998C2.99902 7.60018 2.84099 7.21865 2.55968 6.93734C2.27838 6.65604 1.89685 6.498 1.49902 6.498C1.1012 6.498 0.719668 6.65604 0.438363 6.93734C0.157059 7.21865 -0.000976562 7.60018 -0.000976562 7.998C-0.000976562 8.39583 0.157059 8.77736 0.438363 9.05866C0.719668 9.33997 1.1012 9.498 1.49902 9.498Z"/>
          </svg>
        </button>
        {menuOpen && (
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: 'absolute', right: 0, top: 32, zIndex: 30,
              minWidth: 160, padding: '4px 0',
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 8, boxShadow: 'var(--elevation-md)',
            }}
          >
            <KBRowMenuItem
              label="Copy link"
              onClick={() => { setMenuOpen(false); onCopyLink?.(folder); }}
            />
            <KBRowMenuItem
              label="Delete"
              danger
              onClick={() => { setMenuOpen(false); onDelete?.(folder); }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function KBRowMenuItem({ label, danger, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', width: '100%',
        height: 32, padding: '0 12px',
        border: 'none', background: 'transparent', cursor: 'pointer',
        fontFamily: SFT, fontSize: 13, fontWeight: 400,
        color: danger ? 'var(--danger-text)' : 'var(--text)',
        textAlign: 'left',
        ...LIGA,
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
    >
      {label}
    </button>
  );
}

const AGENT_HIDDEN_PROJECTS = new Set(['eng-kb', 'onb-kb']);
const articleCountByProject = Object.fromEntries(
  KB_PROJECTS.map(p => [p.id, KB_ARTICLES.filter(a => a.projectId === p.id).length])
);

// ─── Shared toolbar primitives ─────────────────────────────────────────────────

function KBToolbar({ left, right }) {
  return (
    <div style={{
      flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: 56, padding: '0 24px',
      boxShadow: 'inset 0px -1px 0px 0px var(--border)',
      gap: 12,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{left}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>{right}</div>
    </div>
  );
}

function ToolbarSearch({ placeholder, value, onChange, onClose, autoFocus }) {
  return (
    <div style={{ position: 'relative' }}>
      <span style={{ position: 'absolute', top: '50%', left: 10, transform: 'translateY(-50%)', pointerEvents: 'none' }}>
        <SearchIcon />
      </span>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        autoFocus={autoFocus}
        onKeyDown={onClose ? e => { if (e.key === 'Escape') onClose(); } : undefined}
        style={{
          height: 32, paddingLeft: 32, paddingRight: onClose ? 30 : 12, fontSize: 13, fontFamily: SFT,
          border: '1px solid var(--border)', borderRadius: 6, outline: 'none',
          color: 'var(--text)', background: 'var(--background-weak)', width: 200,
        }}
        onFocus={e => { e.target.style.borderColor = 'var(--icon)'; }}
        onBlur={e => { e.target.style.borderColor = 'var(--border)'; }}
      />
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close search"
          style={{
            position: 'absolute', top: '50%', right: 4, transform: 'translateY(-50%)',
            width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'transparent', border: 'none', borderRadius: 4, cursor: 'pointer',
            color: 'var(--text-weak)',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; e.currentTarget.style.color = 'var(--text)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-weak)'; }}
        >
          <CloseIcon />
        </button>
      )}
    </div>
  );
}

function SearchIconButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Search"
      style={{
        height: 32, width: 32, padding: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 6, border: 'none', cursor: 'pointer',
        background: 'transparent', color: 'var(--text-weak)',
        transition: 'all 0.1s',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; e.currentTarget.style.color = 'var(--text)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-weak)'; }}
    >
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <circle cx="7" cy="7" r="5" /><path d="M12 12l-2.5-2.5" />
      </svg>
    </button>
  );
}

function ToolbarSortButton() {
  return (
    <button
      type="button"
      style={{
        height: 32, padding: '0 10px', fontSize: 12, fontFamily: SFT,
        borderRadius: 6, border: 'none', cursor: 'pointer',
        background: 'transparent', color: 'var(--text-weak)',
        display: 'flex', alignItems: 'center', gap: 5, transition: 'all 0.1s',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; e.currentTarget.style.color = 'var(--text)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-weak)'; }}
    >
      <SortIcon /> Sort
    </button>
  );
}

function ToolbarFilterStubButton() {
  return (
    <button
      type="button"
      style={{
        height: 32, padding: '0 10px', fontSize: 12, fontFamily: SFT,
        borderRadius: 6, border: 'none', cursor: 'pointer',
        background: 'transparent', color: 'var(--text-weak)',
        display: 'flex', alignItems: 'center', gap: 5, transition: 'all 0.1s',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; e.currentTarget.style.color = 'var(--text)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-weak)'; }}
    >
      Filter
    </button>
  );
}

function KBLandingPage({ isAgent }) {
  const navigate = useNavigate();
  const { version } = useVersion();
  const { bulkCreation } = useFeatureFlags();
  const [driveModalOpen, setDriveModalOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [addKBModalOpen, setAddKBModalOpen] = useState(false);
  const [jumpstartOpen, setJumpstartOpen] = useState(false);
  const [kbSearch, setKbSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [syncedFolders, setSyncedFolders] = useState(() => {
    try { return JSON.parse(localStorage.getItem('kb_synced_folders') ?? '[]'); }
    catch { return []; }
  });
  const [syncingIds, setSyncingIds] = useState({});
  const [hiddenStaticIds, setHiddenStaticIds] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem('kb_hidden_static_ids') ?? '[]')); }
    catch { return new Set(); }
  });

  // Persist all synced folders across navigation
  useEffect(() => {
    localStorage.setItem('kb_synced_folders', JSON.stringify(syncedFolders));
  }, [syncedFolders]);

  useEffect(() => {
    localStorage.setItem('kb_hidden_static_ids', JSON.stringify([...hiddenStaticIds]));
  }, [hiddenStaticIds]);

  function handleCopyLink(folder) {
    const baseUrl = window.location.href.split('#')[0];
    const url = `${baseUrl}#/knowledge-base/${folder.projectId}`;
    navigator.clipboard?.writeText(url);
  }

  function handleDelete(folder) {
    setSyncedFolders(prev => prev.filter(f => f.id !== folder.id));
    if (KB_PROJECTS.some(p => p.id === folder.id)) {
      setHiddenStaticIds(prev => {
        const next = new Set(prev);
        next.add(folder.id);
        return next;
      });
    }
  }


  function handleFolderSync(folder) {
    const newFolder = {
      id: folder.id,
      name: folder.name,
      articleCount: folder.itemCount,
      sourceType: 'gdrive',
      sources: [folder.name],
      syncedAt: new Date().toISOString(),
      projectId: folder.id,
    };
    setSyncedFolders(prev => [...prev, newFolder]);
    setSyncingIds(prev => ({ ...prev, [folder.id]: true }));
    setTimeout(() => {
      setSyncingIds(prev => { const n = { ...prev }; delete n[folder.id]; return n; });
    }, 2500);
  }

  function handleFoldersSync(folders) {
    const existingIds = new Set(syncedFolders.map(f => f.id));
    const now = Date.now();
    const newFolders = folders
      .filter(f => !existingIds.has(f.id))
      .map((folder, folderIdx) => {
        const count = Math.min(folder.itemCount ?? 4, 6);
        const articles = Array.from({ length: count }, (_, i) => ({
          id: `synced-${folder.id}-${i}`,
          loading: false,
          title: GDRIVE_ARTICLE_TITLES[(folderIdx * 3 + i) % GDRIVE_ARTICLE_TITLES.length],
          source: folder.name,
          sourceType: 'gdrive',
          author: 'N/A',
          category: 'IT Policies',
          status: 'Synced',
          updatedAt: new Date(now - i * 60000).toISOString(),
          content: [],
        }));
        return {
          id: folder.id,
          name: folder.name,
          articleCount: articles.length,
          sourceType: 'gdrive',
          sources: [folder.name],
          syncedAt: new Date().toISOString(),
          projectId: folder.id,
          articles,
        };
      });
    setSyncedFolders(prev => [...prev, ...newFolders]);
    const newIds = {};
    folders.forEach(f => { newIds[f.id] = true; });
    setSyncingIds(prev => ({ ...prev, ...newIds }));
    setTimeout(() => {
      setSyncingIds(prev => {
        const n = { ...prev };
        folders.forEach(f => delete n[f.id]);
        return n;
      });
    }, 2500);
  }

  function handleCreateFromScratch() {
    const id = `kb-scratch-${Date.now()}`;
    localStorage.setItem('kb_new_id', id);
    localStorage.removeItem('kb_new_articles');
    localStorage.removeItem('kb_new_name');
    navigate('/knowledge-base/new');
  }

  function handleAddKB() {
    if (version === 'ea') {
      if (bulkCreation) setAddKBModalOpen(true);
      else handleCreateFromScratch();
    } else {
      setDriveModalOpen(true);
    }
  }

  // Demo affordance: wipe all user-created KB + suggestion progress so the
  // landing page returns to its empty state.
  function handleResetKB() {
    ['kb_new_id', 'kb_new_articles', 'kb_new_name',
     'kb_suggestions_published', 'kb_suggestions_updated',
     'kb_suggestions_rejected', 'kb_suggestions_created',
     'kb_jumpstart_done',
    ].forEach(k => localStorage.removeItem(k));
    setHiddenStaticIds(new Set());
    setSyncedFolders([]);
  }

  const visibleProjects = isAgent
    ? KB_PROJECTS.filter(p => !AGENT_HIDDEN_PROJECTS.has(p.id))
    : KB_PROJECTS;

  function normalizeProject(proj) {
    return {
      id: proj.id,
      name: proj.name,
      sourceType: proj.source?.type ?? 'internal',
      sources: proj.sources ?? (proj.source ? [proj.source.type] : []),
      articleCount: articleCountByProject[proj.id] ?? 0,
      syncedAt: proj.source?.syncedAt ?? null,
      projectId: proj.id,
    };
  }

  const allRows = version === 'vision'
    ? visibleProjects.filter(p => !hiddenStaticIds.has(p.id)).map(normalizeProject)
    : syncedFolders;
  const rows = kbSearch.trim()
    ? allRows.filter(r => r.name?.toLowerCase().includes(kbSearch.trim().toLowerCase()))
    : allRows;

  const header = (
    <div style={{
      flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: 90, padding: '0 20px',
      borderBottom: '1px solid var(--border)',
    }}>
      <div>
        <h1 style={{ fontFamily: '"SF Pro Display"', fontSize: 20, fontWeight: 500, lineHeight: '28px', letterSpacing: '0.38px', fontFeatureSettings: "'liga' off, 'clig' off", color: 'var(--text)', margin: 0 }}>
          All knowledge bases
        </h1>
        <p style={{ fontFamily: SFT, fontSize: 14, fontWeight: 400, lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--text-weak)', margin: 0 }}>
          Sources for AI ticket resolution
        </p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <button
          type="button"
          onClick={handleResetKB}
          style={{
            width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'transparent', border: 'none', cursor: 'pointer', borderRadius: 6,
            color: 'var(--text-weak)',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
          aria-label="Reset to empty state"
          title="Reset to empty state"
        >
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9" />
            <path d="M13.5 2v3h-3" />
          </svg>
        </button>
        <button
          type="button"
          style={{
            width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'transparent', border: 'none', cursor: 'pointer', borderRadius: 6,
            color: 'var(--text-weak)',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
          aria-label="More options"
        >
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M9.49902 7.998C9.49902 8.39583 9.34099 8.77736 9.05968 9.05866C8.77838 9.33997 8.39685 9.498 7.99902 9.498C7.6012 9.498 7.21967 9.33997 6.93836 9.05866C6.65706 8.77736 6.49902 8.39583 6.49902 7.998C6.49902 7.60018 6.65706 7.21865 6.93836 6.93734C7.21967 6.65604 7.6012 6.498 7.99902 6.498C8.39685 6.498 8.77838 6.65604 9.05968 6.93734C9.34099 7.21865 9.49902 7.60018 9.49902 7.998ZM14.499 6.498C14.1012 6.498 13.7197 6.65604 13.4384 6.93734C13.1571 7.21865 12.999 7.60018 12.999 7.998C12.999 8.39583 13.1571 8.77736 13.4384 9.05866C13.7197 9.33997 14.1012 9.498 14.499 9.498C14.8968 9.498 15.2784 9.33997 15.5597 9.05866C15.841 8.77736 15.999 8.39583 15.999 7.998C15.999 7.60018 15.841 7.21865 15.5597 6.93734C15.2784 6.65604 14.8968 6.498 14.499 6.498ZM1.49902 9.498C1.89685 9.498 2.27838 9.33997 2.55968 9.05866C2.84099 8.77736 2.99902 8.39583 2.99902 7.998C2.99902 7.60018 2.84099 7.21865 2.55968 6.93734C2.27838 6.65604 1.89685 6.498 1.49902 6.498C1.1012 6.498 0.719668 6.65604 0.438363 6.93734C0.157059 7.21865 -0.000976562 7.60018 -0.000976562 7.998C-0.000976562 8.39583 0.157059 8.77736 0.438363 9.05866C0.719668 9.33997 1.1012 9.498 1.49902 9.498Z"/>
          </svg>
        </button>
      </div>
    </div>
  );

  // ── Empty states ──────────────────────────────────────────────────────────
  if (allRows.length === 0) {
    return (
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--background-weak)' }}>
        {header}
        {version === 'ea'
          ? bulkCreation
            ? <KBEAEmptyState onGoogleDriveClick={() => setDriveModalOpen(true)} onCreateFromScratch={handleCreateFromScratch} />
            : <KBEAEmptyState onCreateClick={handleAddKB} />
          : version === 'ga'
            ? <KBEmptyState
                onGoogleDriveClick={() => setDriveModalOpen(true)}
                onCreateFromScratch={handleCreateFromScratch}
                onJumpstart={() => setJumpstartOpen(true)}
              />
            : <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: SFT, fontSize: 13, color: 'var(--text-disabled)' }}>No knowledge bases yet.</span>
              </div>
        }
        <GoogleDriveConnectModal open={driveModalOpen} onClose={() => setDriveModalOpen(false)} onFolderSync={handleFolderSync} multiSelect={bulkCreation} onFoldersSync={handleFoldersSync} />
        <CreateKnowledgeBaseModal open={createModalOpen} onClose={() => setCreateModalOpen(false)} />
        <AddKnowledgeBaseModal
          open={addKBModalOpen}
          onClose={() => setAddKBModalOpen(false)}
          onGoogleDriveClick={() => setDriveModalOpen(true)}
          onCreateFromScratch={handleCreateFromScratch}
        />
        <JumpstartModal
          open={jumpstartOpen}
          onClose={() => setJumpstartOpen(false)}
          onComplete={() => {
            try { localStorage.setItem('kb_jumpstart_done', 'true'); } catch { /* ignore */ }
            setJumpstartOpen(false);
            navigate('/optimize-v2');
          }}
        />
      </div>
    );
  }

  // ── Filled state (all versions) ───────────────────────────────────────────
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--background-weak)' }}>
      {header}

      {/* Toolbar */}
      <KBToolbar
        left={
          <SecondaryButton
            size="medium"
            onClick={handleAddKB}
            icon={
              <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 1v10M1 6h10" />
              </svg>
            }
          >
            Add a knowledge base
          </SecondaryButton>
        }
        right={
          <>
            <ToolbarFilterStubButton />
            <ToolbarSortButton />
            {searchOpen ? (
              <ToolbarSearch
                placeholder="Search knowledge bases…"
                value={kbSearch}
                onChange={setKbSearch}
                onClose={() => { setSearchOpen(false); setKbSearch(''); }}
                autoFocus
              />
            ) : (
              <SearchIconButton onClick={() => setSearchOpen(true)} />
            )}
          </>
        }
      />

      {/* Column headers */}
      <TableHeaderRow style={{ flexShrink: 0, padding: '0 24px', gap: 16 }}>
        {/* Spacer to match the row's 32px icon-box */}
        <div className={COL} style={{ flex: 1, paddingLeft: 0, paddingRight: 0 }}>Name</div>
        <div className={COL} style={{ width: 200 }}>Sources</div>
        <div className={COL} style={{ width: 100 }}>Articles</div>
        <div className={COL} style={{ width: 100 }}>Last updated</div>
        {/* Spacer to match the row's 28px more-button slot */}
        <div style={{ width: 28, flexShrink: 0 }} aria-hidden="true" />
      </TableHeaderRow>

      {/* Rows */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {rows.length > 0
          ? rows.map(row => (
              <KBFolderRow
                key={row.id}
                folder={row}
                syncing={!!syncingIds[row.id]}
                onClick={() => navigate(`/knowledge-base/${row.projectId}`)}
                onCopyLink={handleCopyLink}
                onDelete={handleDelete}
              />
            ))
          : (
            <div style={{ padding: '32px 24px', fontFamily: SFT, fontSize: 13, color: 'var(--text-disabled)' }}>
              No knowledge bases match your search.
            </div>
          )
        }
      </div>

      <GoogleDriveConnectModal open={driveModalOpen} onClose={() => setDriveModalOpen(false)} onFolderSync={handleFolderSync} multiSelect={bulkCreation} onFoldersSync={handleFoldersSync} />
      <CreateKnowledgeBaseModal open={createModalOpen} onClose={() => setCreateModalOpen(false)} />
      <AddKnowledgeBaseModal
        open={addKBModalOpen}
        onClose={() => setAddKBModalOpen(false)}
        onGoogleDriveClick={() => setDriveModalOpen(true)}
        onCreateFromScratch={handleCreateFromScratch}
      />
    </div>
  );
}

// ─── KBArticleIndex ───────────────────────────────────────────────────────────
// Unified detail view for both new and existing KBs.
// - projectId === 'new' (or absent): scratchpad mode using kb_new_* localStorage; commits to
//   kb_synced_folders on breadcrumb click
// - projectId matches a kb_synced_folders entry: user-created KB; edits autosave
// - projectId matches a KB_PROJECTS entry: static KB; read-only

// Derive a folder entry's `sourceType` + `sources` from its articles. `sources` carries
// the actual external source names (e.g. the synced GDrive folder name) so the landing-page
// chip renders the folder name with the GDrive icon.
function deriveFolderSourceField(articles) {
  const externals = articles.filter(a => a.sourceType && a.sourceType !== 'internal');
  if (externals.length === 0) return { sourceType: 'internal', sources: [] };
  const sourceTypes = [...new Set(externals.map(a => a.sourceType))];
  const sourceNames = [...new Set(externals.map(a => a.source).filter(Boolean))];
  return {
    sourceType: sourceTypes.length === 1 ? sourceTypes[0] : 'gdrive',
    sources: sourceNames.length > 0 ? sourceNames : sourceTypes,
  };
}

function resolveKBState(projectId) {
  if (!projectId || projectId === 'new') {
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem('kb_new_articles')) ?? []; }
    catch { saved = []; }
    return {
      mode: 'new',
      name: localStorage.getItem('kb_new_name') ?? '',
      articles: saved.map(a => ({ ...a, loading: false })),
    };
  }
  try {
    const folders = JSON.parse(localStorage.getItem('kb_synced_folders') ?? '[]');
    const folder = folders.find(f => f.projectId === projectId);
    if (folder) {
      return {
        mode: 'user',
        name: folder.name ?? '',
        articles: (folder.articles ?? []).map(a => ({ ...a, loading: false })),
      };
    }
  } catch {}
  const proj = KB_PROJECTS.find(p => p.id === projectId);
  if (proj) {
    return {
      mode: 'static',
      name: proj.name,
      articles: KB_ARTICLES.filter(a => a.projectId === projectId).map(a => ({ ...a, loading: false })),
    };
  }
  return null;
}

function BuildingFillMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
      <path d="M2 2h5v8H2zM7 4h3v6H7z" />
      <rect x="3" y="3" width="1" height="1" fill="var(--background-weak)" />
      <rect x="5" y="3" width="1" height="1" fill="var(--background-weak)" />
      <rect x="3" y="5" width="1" height="1" fill="var(--background-weak)" />
      <rect x="5" y="5" width="1" height="1" fill="var(--background-weak)" />
      <rect x="3" y="7" width="1" height="1" fill="var(--background-weak)" />
      <rect x="5" y="7" width="1" height="1" fill="var(--background-weak)" />
      <rect x="8" y="5" width="1" height="1" fill="var(--background-weak)" />
      <rect x="8" y="7" width="1" height="1" fill="var(--background-weak)" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
      <circle cx="3.5" cy="8" r="1.3" />
      <circle cx="8" cy="8" r="1.3" />
      <circle cx="12.5" cy="8" r="1.3" />
    </svg>
  );
}

// ─── KBQuickStartsEmptyState ──────────────────────────────────────────────────

function KBQuickStartsEmptyState({ onConnectGDrive, onWriteArticle }) {
  return (
    <div className="KBQuickStartsEmptyState">
      <div className="KBQuickStartsEmptyState-inner">

        {/* External sync cards */}
        <div className="KBQuickStartsEmptyState-cards">
          <div className="KBQuickStartsEmptyState-card">
            <GoogleDriveIcon size={32} />
            <div className="KBQuickStartsEmptyState-cardText">
              <InlineText fontWeight="medium">Google Drive</InlineText>
              <InlineText size="small" color="weak">Sync from a Google Drive folder</InlineText>
            </div>
            <SecondaryButton size="medium" onClick={onConnectGDrive}>Connect</SecondaryButton>
          </div>
          <div className="KBQuickStartsEmptyState-card">
            <SharePointIcon size={32} />
            <div className="KBQuickStartsEmptyState-cardText">
              <InlineText fontWeight="medium">SharePoint</InlineText>
              <InlineText size="small" color="weak">Sync from a SharePoint library</InlineText>
            </div>
            <SecondaryButton size="medium" isDisabled>Connect</SecondaryButton>
          </div>
        </div>

        {/* Divider */}
        <div className="KBQuickStartsEmptyState-divider">
          <div className="KBQuickStartsEmptyState-dividerLine" />
          <InlineText size="small" color="weak">Or create from scratch</InlineText>
          <div className="KBQuickStartsEmptyState-dividerLine" />
        </div>

        {/* List items */}
        <div className="KBQuickStartsEmptyState-list">
          <button
            type="button"
            className="KBQuickStartsEmptyState-listItem"
            onClick={onWriteArticle}
          >
            <div className="KBQuickStartsEmptyState-listItemIcon">
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="1" width="12" height="14" rx="1.5" />
                <path d="M5 5h6M5 8h6M5 11h4" />
              </svg>
            </div>
            <div className="KBQuickStartsEmptyState-listItemText">
              <InlineText fontWeight="medium">Write an article</InlineText>
              <InlineText size="small" color="weak">Start from scratch</InlineText>
            </div>
            <div className="KBQuickStartsEmptyState-listItemChevron">
              <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4.5 2.5L8 6l-3.5 3.5" />
              </svg>
            </div>
          </button>

          <button
            type="button"
            className="KBQuickStartsEmptyState-listItem KBQuickStartsEmptyState-listItem--disabled"
            disabled
          >
            <div className="KBQuickStartsEmptyState-listItemIcon">
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="1" width="12" height="14" rx="1.5" />
                <path d="M8 5v6M5 8h6" />
              </svg>
            </div>
            <div className="KBQuickStartsEmptyState-listItemText">
              <InlineText fontWeight="medium">Select a file to import</InlineText>
              <InlineText size="small" color="weak">Supports CSV files</InlineText>
            </div>
            <div className="KBQuickStartsEmptyState-listItemChevron">
              <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4.5 2.5L8 6l-3.5 3.5" />
              </svg>
            </div>
          </button>
        </div>

      </div>
    </div>
  );
}

// ─── KBArticleIndex ───────────────────────────────────────────────────────────

function KBArticleIndex({ projectId }) {
  const navigate = useNavigate();
  const services = useServices();
  const { version } = useVersion();
  const isEA = version === 'ea';

  const initial = useMemo(() => resolveKBState(projectId), [projectId]);
  const mode = initial?.mode ?? null;
  const isNew = mode === 'new';
  const isUser = mode === 'user';
  const isStatic = mode === 'static';

  const [kbName, setKbName] = useState(initial?.name ?? '');
  const [articles, setArticles] = useState(initial?.articles ?? []);
  const [focused, setFocused] = useState(isNew);
  const titleRef = useRef(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [driveModalOpen, setDriveModalOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const hasGDriveArticles = useMemo(
    () => articles.some(a => a.sourceType === 'gdrive'),
    [articles]
  );

  const gdriveFolderName = useMemo(
    () => articles.find(a => a.sourceType === 'gdrive')?.source ?? 'Google Drive',
    [articles]
  );

  function handleSyncRefresh() {
    if (isSyncing) return;
    setIsSyncing(true);
    setArticles(prev => prev.map(a =>
      a.sourceType === 'gdrive' ? { ...a, loading: true } : a
    ));
    setTimeout(() => {
      setArticles(prev => prev.map(a =>
        a.sourceType === 'gdrive'
          ? { ...a, loading: false, updatedAt: new Date().toISOString() }
          : a
      ));
      setIsSyncing(false);
    }, 1800);
  }

  // Scratchpad persistence (new mode)
  useEffect(() => {
    if (isNew) localStorage.setItem('kb_new_articles', JSON.stringify(articles));
  }, [isNew, articles]);
  useEffect(() => {
    if (isNew) localStorage.setItem('kb_new_name', kbName);
  }, [isNew, kbName]);

  // Autosave for user-created KBs
  useEffect(() => {
    if (!isUser || !projectId) return;
    try {
      const folders = JSON.parse(localStorage.getItem('kb_synced_folders') ?? '[]');
      const idx = folders.findIndex(f => f.projectId === projectId);
      if (idx < 0) return;
      const cleanArticles = articles.filter(a => !a.loading);
      const sourceField = deriveFolderSourceField(cleanArticles);
      const next = { ...folders[idx], name: kbName, articles: cleanArticles, articleCount: cleanArticles.length };
      delete next.sourceType;
      delete next.sources;
      Object.assign(next, sourceField);
      folders[idx] = next;
      localStorage.setItem('kb_synced_folders', JSON.stringify(folders));
    } catch {}
  }, [isUser, projectId, kbName, articles]);

  useEffect(() => { if (isNew) titleRef.current?.focus(); }, [isNew]);

  function handleCopyArticleLink(article) {
    const baseUrl = window.location.href.split('#')[0];
    const url = `${baseUrl}#/knowledge-base/${projectId}/${article.id}`;
    navigator.clipboard?.writeText(url);
  }

  function handleDeleteArticle(article) {
    setArticles(prev => prev.filter(a => a.id !== article.id));
  }

  function handleRefreshArticle(article) {
    setArticles(prev => prev.map(a => a.id === article.id ? { ...a, loading: true } : a));
    setTimeout(() => {
      setArticles(prev => prev.map(a => a.id === article.id
        ? { ...a, loading: false, updatedAt: new Date().toISOString() }
        : a));
    }, 2000);
  }

  function handleArticleAdded(item) {
    const now = Date.now();
    if (item.type === 'doc') {
      const id = `new-${now}`;
      setArticles(prev => [...prev, {
        id, loading: true, title: item.name, source: item.name,
        sourceType: 'gdrive',
        author: 'N/A', category: 'IT Policies', status: 'Synced',
        updatedAt: new Date().toISOString(),
      }]);
      setTimeout(() => {
        setArticles(prev => prev.map(a => a.id === id ? { ...a, loading: false } : a));
      }, 5000);
    } else {
      if (isNew) setKbName(item.name);
      const count = Math.min(item.itemCount ?? 4, 6);
      const usedTitles = articles.map(a => a.title);
      const availableTitles = GDRIVE_ARTICLE_TITLES.filter(t => !usedTitles.includes(t));
      const newArticles = [];
      for (let i = 0; i < count; i++) {
        const id = `new-${now}-${i}`;
        const title = availableTitles[i] ?? `${item.name} — Article ${i + 1}`;
        newArticles.push({
          id, loading: true, title, source: item.name,
          sourceType: 'gdrive',
          author: 'N/A', category: 'IT Policies', status: 'Synced',
          updatedAt: new Date().toISOString(),
        });
      }
      setArticles(prev => [...prev, ...newArticles]);
      newArticles.forEach((a, i) => {
        setTimeout(() => {
          setArticles(prev => prev.map(r => r.id === a.id ? { ...r, loading: false } : r));
        }, 3000 + i * 800);
      });
    }
  }

  function handleWriteArticle() {
    const articleId = `article-${Date.now()}`;
    const stub = {
      id: articleId,
      title: 'Untitled article',
      source: 'internal',
      sourceType: 'internal',
      author: 'N/A',
      category: 'IT Policies',
      status: 'Draft',
      updatedAt: new Date().toISOString(),
      content: [],
    };

    if (isNew) {
      const kbId = localStorage.getItem('kb_new_id') ?? `kb-scratch-${Date.now()}`;
      const sourceField = deriveFolderSourceField([stub]);
      const newFolder = {
        id: kbId,
        projectId: kbId,
        name: kbName || 'New knowledge base',
        ...sourceField,
        articleCount: 1,
        syncedAt: new Date().toISOString(),
        articles: [stub],
      };
      try {
        const existing = JSON.parse(localStorage.getItem('kb_synced_folders') ?? '[]');
        localStorage.setItem('kb_synced_folders', JSON.stringify(
          [...existing.filter(f => f.id !== kbId), newFolder]
        ));
      } catch {}
      navigate(`/knowledge-base/${kbId}/${articleId}`);
      return;
    }

    if (isUser) {
      try {
        const folders = JSON.parse(localStorage.getItem('kb_synced_folders') ?? '[]');
        const idx = folders.findIndex(f => f.projectId === projectId);
        if (idx >= 0) {
          const updated = [...(folders[idx].articles ?? []), stub];
          folders[idx] = { ...folders[idx], articles: updated, articleCount: updated.length };
          localStorage.setItem('kb_synced_folders', JSON.stringify(folders));
        }
      } catch {}
    }
    setArticles(prev => [...prev, stub]);
    navigate(`/knowledge-base/${projectId}/${articleId}`);
  }

  function handleBreadcrumb() {
    if (!isNew) { navigate('/knowledge-base'); return; }
    const id = localStorage.getItem('kb_new_id') ?? `kb-scratch-${Date.now()}`;
    const persistedArticles = articles
      .filter(a => !a.loading)
      .map(a => ({
        id: a.id,
        projectId: id,
        title: a.title,
        status: a.status,
        category: a.category,
        author: a.author,
        updatedAt: a.updatedAt,
        source: a.source,
        sourceType: a.sourceType,
        content: [],
      }));
    const sourceField = deriveFolderSourceField(persistedArticles);
    const newFolder = {
      id,
      name: kbName || 'New knowledge base',
      ...sourceField,
      articleCount: persistedArticles.length,
      syncedAt: new Date().toISOString(),
      projectId: id,
      articles: persistedArticles,
    };
    try {
      const existing = JSON.parse(localStorage.getItem('kb_synced_folders') ?? '[]');
      const deduped = existing.filter(f => f.id !== id);
      localStorage.setItem('kb_synced_folders', JSON.stringify([...deduped, newFolder]));
    } catch {}
    navigate('/knowledge-base');
  }

  if (!initial) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <p style={{ fontFamily: SFT, fontSize: 14, color: 'var(--text-disabled)' }}>Knowledge base not found.</p>
      </div>
    );
  }

  const hasArticles = articles.length > 0;
  const editable = !isStatic;

  const titleWrapperCx = [
    'NewKBArticleIndex-titleWrapper',
    focused && 'NewKBArticleIndex-titleWrapper--focused',
  ].filter(Boolean).join(' ');

  return (
    <div className="NewKBArticleIndex">
      <div className="NewKBArticleIndex-header">
        {/* Breadcrumb row */}
        <div className="NewKBArticleIndex-breadcrumbRow">
          <HStack gap={4} className="NewKBArticleIndex-breadcrumb">
            <span
              className="NewKBArticleIndex-breadcrumbLink"
              onClick={handleBreadcrumb}
            >
              <InlineText size="small" color="weak">All knowledge bases</InlineText>
            </span>
            <img src={rightArrowIcon} alt="" className="NewKBArticleIndex-breadcrumbArrow" />
          </HStack>
          <HStack gap={8} className="NewKBArticleIndex-breadcrumbRight">
            <ColorlessPill services={services}>
              <BuildingFillMiniIcon />
              <InlineText overflow="truncate">Visible to Asana Inc</InlineText>
            </ColorlessPill>
            <SubtleIconButton aria-label="More options" onClick={() => {}}>
              <MoreIcon />
            </SubtleIconButton>
          </HStack>
        </div>

        {/* Title row */}
        <div className="NewKBArticleIndex-titleRow">
          <div className="NewKBArticleIndex-folderIcon">
            <svg viewBox="0 0 20 20" className="NewKBArticleIndex-folderIconSvg">
              <path d="M2 5a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5z"/>
            </svg>
          </div>
          <div
            className={titleWrapperCx}
            onClick={() => titleRef.current?.focus()}
          >
            <input
              ref={titleRef}
              value={kbName}
              onChange={e => setKbName(e.target.value)}
              placeholder="Untitled knowledge base"
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); titleRef.current?.blur(); } }}
              className="NewKBArticleIndex-titleInput"
              readOnly={!editable}
            />
          </div>
          {hasGDriveArticles && !isEA && (
            <div className={cx('NewKBArticleIndex-syncChip', { 'NewKBArticleIndex-syncChip--syncing': isSyncing })}>
              <GoogleDriveIcon size={16} />
              {isSyncing && (
                <InlineText size="small" color="weak">Syncing from Google drive</InlineText>
              )}
              <button
                type="button"
                className="NewKBArticleIndex-syncRefreshBtn"
                onClick={handleSyncRefresh}
                disabled={isSyncing}
                aria-label="Refresh Google Drive sync"
              >
                <img
                  src={syncIcon}
                  alt=""
                  className={cx('NewKBArticleIndex-syncRefreshIcon', { 'NewKBArticleIndex-syncRefreshIcon--spinning': isSyncing })}
                />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Toolbar — EA: synced banner, native add, or nothing; non-EA: original */}
      {isEA ? (
        hasGDriveArticles ? (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '10px 24px',
            background: 'var(--background-medium)',
            borderBottom: '1px solid var(--border)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <GoogleDriveIcon size={16} />
              <InlineText size="small" color="weak">Synced from {gdriveFolderName}</InlineText>
              <InlineText size="small" color="disabled">
                {isSyncing ? '· Syncing…' : '· Last synced just now'}
              </InlineText>
            </div>
            <button
              type="button"
              onClick={handleSyncRefresh}
              disabled={isSyncing}
              style={{
                display: 'flex', alignItems: 'center', gap: 4,
                height: 28, padding: '0 8px',
                border: '1px solid var(--border)', borderRadius: 6,
                background: 'var(--surface)', cursor: 'pointer',
                fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', ...LIGA,
              }}
            >
              <img
                src={syncIcon}
                alt=""
                className={cx('NewKBArticleIndex-syncRefreshIcon', { 'NewKBArticleIndex-syncRefreshIcon--spinning': isSyncing })}
              />
              Refresh
            </button>
          </div>
        ) : hasArticles ? (
          <div style={{
            display: 'flex', alignItems: 'center',
            padding: '10px 24px',
            background: 'var(--background-weak)',
            borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
          }}>
            <button
              type="button"
              onClick={handleWriteArticle}
              style={{
                height: 28, padding: '0 8px',
                display: 'flex', alignItems: 'center', gap: 4,
                border: '1px solid var(--border)', borderRadius: 6,
                background: 'var(--surface)', cursor: 'pointer',
                fontFamily: SFT, fontSize: 12, fontWeight: 400, color: 'var(--text)',
                ...LIGA,
              }}
            >
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M8 3v10M3 8h10"/>
              </svg>
              Add article
            </button>
          </div>
        ) : null
      ) : (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '10px 24px',
          background: 'var(--background-weak)',
        }}>
          {/* Left: ButtonGroup */}
          {editable ? (
            <div style={{ display: 'flex', isolation: 'isolate' }}>
              <button
                type="button"
                onClick={() => setAddModalOpen(true)}
                style={{
                  height: 28, padding: '0 8px',
                  display: 'flex', alignItems: 'center', gap: 4,
                  border: '1px solid var(--border)', borderRadius: '6px 0 0 6px',
                  background: 'var(--surface)', cursor: 'pointer',
                  fontFamily: SFT, fontSize: 12, fontWeight: 400, color: 'var(--text)',
                  marginRight: -1, zIndex: 2, ...LIGA,
                }}
              >
                <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10"/>
                </svg>
                Add article
              </button>
              <button
                type="button"
                onClick={() => setAddModalOpen(true)}
                style={{
                  height: 28, padding: '0 6px',
                  display: 'flex', alignItems: 'center',
                  border: '1px solid var(--border)', borderRadius: '0 6px 6px 0',
                  background: 'var(--surface)', cursor: 'pointer',
                  zIndex: 1,
                }}
              >
                <svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden="true">
                  <path d="M3 4.5l3 3 3-3" stroke="var(--text-weak)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          ) : <div />}

          {/* Right: Filter / Sort / Search */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            opacity: hasArticles ? 1 : 0.4,
            pointerEvents: hasArticles ? 'auto' : 'none',
          }}>
            <button
              type="button"
              style={{
                height: 28, padding: '0 8px',
                display: 'flex', alignItems: 'center', gap: 4,
                border: 'none', borderRadius: 6, background: 'transparent',
                fontFamily: SFT, fontSize: 12, fontWeight: 500, color: 'var(--text-weak)',
                cursor: 'pointer', ...LIGA,
              }}
            >
              <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M1 2h10M3 6h6M5 10h2"/>
              </svg>
              Filter
            </button>
            <button
              type="button"
              style={{
                height: 28, padding: '0 8px',
                display: 'flex', alignItems: 'center', gap: 4,
                border: 'none', borderRadius: 6, background: 'transparent',
                fontFamily: SFT, fontSize: 12, fontWeight: 500, color: 'var(--text-weak)',
                cursor: 'pointer', ...LIGA,
              }}
            >
              <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M2 3h3M7 3h3M4 9h3M1 6h2M9 6h2M3.5 1.5v3M5.5 7.5v3M10 4.5v3"/>
              </svg>
              Sort
            </button>
            <div style={{ width: 1, height: 20, background: 'var(--border)', flexShrink: 0 }} />
            <button
              type="button"
              style={{
                width: 28, height: 28,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: 'none', borderRadius: 6, background: 'transparent',
                cursor: 'pointer', padding: 0,
              }}
            >
              <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="var(--text-weak)" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <circle cx="7" cy="7" r="5"/><path d="M12 12l-2.5-2.5"/>
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Column headers — hidden in EA empty state */}
      {!(isEA && !hasArticles) && (
        <div className="NewKBArticleIndex-columnHeaders">
          <div className={`${COL} w-[44px] shrink-0 justify-center`}>#</div>
          <div className={`${COL} flex-1 min-w-0`}>Name</div>
          <div className={`${COL} w-[120px] shrink-0`}>Status</div>
          <div className={`${COL} w-[120px] shrink-0`}>Source</div>
          <div className={`${COL} w-[130px] shrink-0`}>Tickets resolved</div>
          <div className={`${COL} w-[150px] shrink-0`}>Created by</div>
          <div className={`${COL} w-[130px] shrink-0`}>Last updated</div>
          <div className="w-[48px] shrink-0" />
        </div>
      )}

      {/* Article list or empty body */}
      {hasArticles ? (
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {articles.map((a, i) => (
            <ArticleRow
              key={a.id}
              article={a}
              loading={a.loading}
              index={i}
              onClick={!isNew && (a.content?.length > 0 || (a.source && a.source !== 'internal'))
                ? () => navigate(`/knowledge-base/${projectId}/${a.id}`)
                : undefined}
              onCopyLink={handleCopyArticleLink}
              onDelete={handleDeleteArticle}
              onRefresh={handleRefreshArticle}
            />
          ))}
        </div>
      ) : isEA ? (
        <KBQuickStartsEmptyState
          onConnectGDrive={() => setDriveModalOpen(true)}
          onWriteArticle={handleWriteArticle}
        />
      ) : (
        <div className="NewKBArticleIndex-emptyBody">
          <InlineText color="disabled">No articles yet</InlineText>
        </div>
      )}

      <AddArticleModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onArticleAdded={handleArticleAdded}
      />
      <GoogleDriveConnectModal
        open={driveModalOpen}
        onClose={() => setDriveModalOpen(false)}
        onFolderSync={handleArticleAdded}
      />
    </div>
  );
}

// ─── KnowledgeBaseView ─────────────────────────────────────────────────────────

export default function KnowledgeBaseView({ role }) {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { version } = useVersion();
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState([]);
  const [manageOpen, setManageOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('articles');

  const isAgent = role === 'agent';
  const useArticleIndexView = version === 'ea' || version === 'ga';

  if (!projectId) {
    return <KBLandingPage isAgent={isAgent} />;
  }

  // The new creation flow + EA/GA detail page use the unified article-index view.
  if (projectId === 'new' || useArticleIndexView) {
    return <KBArticleIndex key={projectId} projectId={projectId} />;
  }

  // Vision: legacy detail view with Articles/Learnings tabs and manage-integration panel.
  const project = (() => {
    const found = KB_PROJECTS.find(p => p.id === projectId);
    if (found) return found;
    try {
      const folders = JSON.parse(localStorage.getItem('kb_synced_folders') ?? '[]');
      const folder = folders.find(f => f.projectId === projectId);
      if (folder) return { id: projectId, name: folder.name, source: folder.sourceType !== 'internal' ? { type: folder.sourceType } : null };
    } catch {}
    return null;
  })();
  const allArticles = (() => {
    const staticArticles = KB_ARTICLES.filter(a => a.projectId === projectId);
    if (staticArticles.length > 0) return staticArticles;
    try {
      const folders = JSON.parse(localStorage.getItem('kb_synced_folders') ?? '[]');
      const folder = folders.find(f => f.projectId === projectId);
      return folder?.articles ?? [];
    } catch { return []; }
  })();
  const learningsCount = KB_LEARNINGS.filter(l => l.projectId === projectId && l.status === 'new').length;
  const searchFiltered = search
    ? allArticles.filter(a => a.title.toLowerCase().includes(search.toLowerCase()))
    : allArticles;
  const articles = applyFilters(searchFiltered, filters, KB_ACCESSORS);

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <p style={{ fontFamily: SFT, fontSize: 14, color: 'var(--text-disabled)' }}>Knowledge base not found.</p>
      </div>
    );
  }

  const TABS = [
    { id: 'articles',  label: 'Articles',  count: allArticles.length },
    ...(!isAgent ? [{ id: 'learnings', label: 'Learnings', count: learningsCount, dot: learningsCount > 0 }] : []),
  ];

  return (
    <div className="relative flex flex-col h-full overflow-hidden bg-background-weak">

      {/* ── Header ── */}
      <div style={{ flexShrink: 0, padding: '16px 20px 0', background: 'var(--background-weak)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 12 }}>

          {/* Row 1: breadcrumb + sharing pill + more button */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            {/* Breadcrumb */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', ...LIGA }}>
              <span
                style={{ cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-weak)'; }}
                onClick={() => navigate('/knowledge-base')}
              >
                All knowledge bases
              </span>
              <svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden="true">
                <path d="M4.5 2.5L7.5 6l-3 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            {/* Sharing pill + more button */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '3px 8px', borderRadius: 6 }}>
                <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true" style={{ color: 'var(--text-weak)', flexShrink: 0 }}>
                  <path d="M2 11V9.5C2 8.672 2.672 8 3.5 8h5C9.328 8 10 8.672 10 9.5V11M6 1C4.895 1 4 1.895 4 3s.895 2 2 2 2-.895 2-2-.895-2-2-2z"/>
                </svg>
                <span style={{ fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', whiteSpace: 'nowrap', ...LIGA }}>Visible to Asana Inc</span>
              </div>
              <button
                type="button"
                style={{ width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', borderRadius: 6, background: 'transparent', cursor: 'pointer', color: 'var(--text-weak)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                aria-label="More options"
              >
                <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path d="M9.49902 7.998C9.49902 8.39583 9.34099 8.77736 9.05968 9.05866C8.77838 9.33997 8.39685 9.498 7.99902 9.498C7.6012 9.498 7.21967 9.33997 6.93836 9.05866C6.65706 8.77736 6.49902 8.39583 6.49902 7.998C6.49902 7.60018 6.65706 7.21865 6.93836 6.93734C7.21967 6.65604 7.6012 6.498 7.99902 6.498C8.39685 6.498 8.77838 6.65604 9.05968 6.93734C9.34099 7.21865 9.49902 7.60018 9.49902 7.998ZM14.499 6.498C14.1012 6.498 13.7197 6.65604 13.4384 6.93734C13.1571 7.21865 12.999 7.60018 12.999 7.998C12.999 8.39583 13.1571 8.77736 13.4384 9.05866C13.7197 9.33997 14.1012 9.498 14.499 9.498C14.8968 9.498 15.2784 9.33997 15.5597 9.05866C15.841 8.77736 15.999 8.39583 15.999 7.998C15.999 7.60018 15.841 7.21865 15.5597 6.93734C15.2784 6.65604 14.8968 6.498 14.499 6.498ZM1.49902 9.498C1.89685 9.498 2.27838 9.33997 2.55968 9.05866C2.84099 8.77736 2.99902 8.39583 2.99902 7.998C2.99902 7.60018 2.84099 7.21865 2.55968 6.93734C2.27838 6.65604 1.89685 6.498 1.49902 6.498C1.1012 6.498 0.719668 6.65604 0.438363 6.93734C0.157059 7.21865 -0.000976562 7.60018 -0.000976562 7.998C-0.000976562 8.39583 0.157059 8.77736 0.438363 9.05866C0.719668 9.33997 1.1012 9.498 1.49902 9.498Z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Row 2: KB icon + title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <KBProjectIcon project={project} size={36} />
            <h1 style={{ fontFamily: '"SF Pro Display"', fontSize: 20, fontWeight: 500, lineHeight: '28px', letterSpacing: '0.38px', fontFeatureSettings: "'liga' off, 'clig' off", color: 'var(--text)', margin: 0 }}>
              {project.name}
            </h1>
          </div>

        </div>

        {/* ── Tabs ── */}
        <div className="flex border-b border-border gap-6">
          {TABS.map(tab => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={[
                  'flex items-center gap-1.5 pb-2.5 text-sm cursor-pointer border-0 bg-transparent whitespace-nowrap',
                  'transition-colors duration-150',
                  active
                    ? 'text-text font-medium shadow-[inset_0_-2px_0_var(--icon)]'
                    : 'text-text-weak hover:text-text',
                  'focus:outline-none',
                ].join(' ')}
              >
                {tab.label}
                <span className={[
                  'inline-flex items-center justify-center min-w-[18px] h-[18px] px-1',
                  'rounded text-[11px] font-medium leading-none',
                  active ? 'bg-background-strong text-text' : 'bg-background-medium text-text-disabled',
                ].join(' ')}>
                  {tab.count}
                </span>
                {tab.dot && !active && (
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--selected-background-strong)', flexShrink: 0, marginLeft: -2 }} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'articles' ? (
        <>
          {/* ── Toolbar ── */}
          <KBToolbar
            left={<ToolbarSearch placeholder="Search articles…" value={search} onChange={setSearch} />}
            right={
              <>
                <FilterPanel
                  fields={KB_FILTER_FIELDS}
                  quickFilters={KB_QUICK_FILTERS}
                  filters={filters}
                  onChange={setFilters}
                />
                <ToolbarSortButton />
              </>
            }
          />

          {/* ── Table ── */}
          <div className="flex-1 min-h-0 overflow-hidden px-6 pb-6">
            <div className="h-full overflow-auto" style={{ overscrollBehavior: 'none' }}>
              <div style={{ minWidth: '100%', width: 'max-content' }}>
                <TableHeader />
                {articles.length > 0
                  ? articles.map((article, i) => <TableRow key={article.id} article={article} index={i} onClick={() => navigate(`/knowledge-base/${projectId}/${article.id}`)} />)
                  : (
                    <div
                      className="flex items-center justify-center py-16 w-full"
                      style={{ borderBottom: '1px solid var(--border)', fontFamily: SFT, fontSize: 13, color: 'var(--text-disabled)' }}
                    >
                      {search ? 'No articles match your search.' : 'No articles yet.'}
                    </div>
                  )
                }
              </div>
            </div>
          </div>
        </>
      ) : (
        /* ── Learnings tab ── */
        <div className="flex-1 min-h-0 overflow-y-auto px-8 py-5">
          <LearningsTab projectId={projectId} allArticles={allArticles} />
        </div>
      )}

      {/* ── Manage Integration Panel ── */}
      <RightPanelOverlay open={manageOpen} onClose={() => setManageOpen(false)} width="min(660px, 72%)">
        <ManageIntegrationPanel
          project={project}
          allArticles={allArticles}
          onClose={() => setManageOpen(false)}
        />
      </RightPanelOverlay>

    </div>
  );
}
