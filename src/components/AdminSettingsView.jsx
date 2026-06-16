import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useVersion } from '../contexts/VersionContext';

const FONT_DISPLAY = 'var(--font-family-display)';
const FONT_SANS    = 'var(--font-family-sans)';
const LIGA = { fontFeatureSettings: "'liga' off, 'clig' off" };

// Queue customization tones — match the colored queue chip used in the nav
const QUEUES = [
  { id: 'it',       name: 'Service Desk', tickets: 23, isDefault: true, color: 'blue'   },
  { id: 'hr',       name: 'HR',           tickets: 17, color: 'green'  },
  { id: 'benefits', name: 'Benefits',     tickets: 24, color: 'purple' },
  { id: 'security', name: 'Security',     tickets: 2,  color: 'orange' },
  { id: 'legal',    name: 'Legal',        tickets: 4,  color: 'red'    },
];

// Same icon path the nav uses for queue items (ServiceSecondaryNav QUEUE_ICON_PATH)
const QUEUE_ICON_PATH =
  "M10.6211 2C11.1883 2.0001 11.714 2.29344 12.0059 2.77246L14.7695 7.30859C14.9201 7.5558 15 7.83967 15 8.12793V12.0762C14.9998 12.9546 14.2767 13.6669 13.3848 13.667H2.61523C1.72329 13.6669 1.00023 12.9546 1 12.0762V8.12793C1 7.83967 1.07992 7.5558 1.23047 7.30859L3.99414 2.77246C4.28604 2.29344 4.81166 2.0001 5.37891 2H10.6211ZM2.07715 12.0762C2.07738 12.3688 2.31806 12.6064 2.61523 12.6064H13.3848C13.6819 12.6064 13.9226 12.3688 13.9229 12.0762V8.89355H11.8955C11.6917 8.89366 11.5052 9.00795 11.4141 9.1875L10.9326 10.1357C10.659 10.6747 10.0991 11.0156 9.4873 11.0156H6.51074C5.89909 11.0155 5.34 10.6745 5.06641 10.1357L4.58496 9.1875C4.49374 9.00787 4.30647 8.89355 4.10254 8.89355H2.07715V12.0762ZM5.37891 3.06055C5.19 3.06065 5.01527 3.1589 4.91797 3.31836L2.16602 7.83301H4.10254C4.71438 7.83301 5.27421 8.17395 5.54785 8.71289L6.0293 9.66113C6.12045 9.84063 6.30698 9.95394 6.51074 9.9541H9.4873C9.69124 9.9541 9.87753 9.84076 9.96875 9.66113L10.4512 8.71289C10.7248 8.17403 11.2838 7.83311 11.8955 7.83301H13.834L11.082 3.31836C10.9847 3.1589 10.81 3.06065 10.6211 3.06055H5.37891Z";

const INITIAL_SITES = [
  { id: 1, domain: 'help.okta.com',       description: 'Okta admin & user docs',               enabled: true  },
  { id: 2, domain: 'learn.microsoft.com', description: 'Microsoft 365 product documentation',   enabled: true  },
  { id: 3, domain: 'support.google.com',  description: 'Google Workspace support articles',     enabled: false },
];

const TABS = [
  { id: 'ticket-intake', label: 'Ticket intake' },
  { id: 'web-search',    label: 'Web search'    },
];

// ── Icons ──────────────────────────────────────────────────────────────────────

function GlobeIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <circle cx="6" cy="6" r="4.75" stroke="currentColor" strokeWidth="1.1" />
      <path d="M6 1.25c-1.4 1.5-1.85 2.9-1.85 4.75s.45 3.25 1.85 4.75" stroke="currentColor" strokeWidth="1.1" />
      <path d="M6 1.25c1.4 1.5 1.85 2.9 1.85 4.75s-.45 3.25-1.85 4.75" stroke="currentColor" strokeWidth="1.1" />
      <path d="M1.5 6h9" stroke="currentColor" strokeWidth="1.1" />
      <path d="M2 4h8" stroke="currentColor" strokeWidth="1.1" />
      <path d="M2 8h8" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

function XIcon16() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ChevronDownMini() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowRightMini() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M4.5 2.5L8 6L4.5 9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon16() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

// ── Flyout row icons (16px) ──────────────────────────────────────────────────

function FormIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="3.5" y="2" width="9" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.1" />
      <path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="6" cy="5.3" r="2.2" stroke="currentColor" strokeWidth="1.1" />
      <path d="M2.5 13c0-2 1.6-3.3 3.5-3.3S9.5 11 9.5 13" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M10.6 3.4a2.2 2.2 0 0 1 0 3.9M11.2 9.9c1.5.3 2.3 1.5 2.3 3.1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 7.4V3.2c0-.4.3-.7.7-.7h4.2c.2 0 .4.1.5.2l5.6 5.6c.3.3.3.7 0 1l-4.2 4.2c-.3.3-.7.3-1 0L2.7 7.9a.7.7 0 0 1-.2-.5Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <circle cx="5.1" cy="5.1" r="1" fill="currentColor" />
    </svg>
  );
}

function FieldsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="3.5" width="12" height="3.2" rx="1" stroke="currentColor" strokeWidth="1.1" />
      <rect x="2" y="9.3" width="12" height="3.2" rx="1" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

function StatusFlowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.1" />
      <path d="M5.6 8.1l1.6 1.6 3.2-3.4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="3.5" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.1" />
      <path d="M2.5 4.5l5.5 4 5.5-4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AiSparkleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M7 1.5l1.05 2.9 2.9 1.05-2.9 1.05L7 9.4 5.95 6.5 3.05 5.45 5.95 4.4 7 1.5Z" />
      <path d="M12 9l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z" />
    </svg>
  );
}

function SlackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.36 10.1c0 .92-.74 1.66-1.66 1.66S.04 11.02.04 10.1c0-.92.74-1.66 1.66-1.66h1.66v1.66Z" fill="#E01E5A" />
      <path d="M4.2 10.1c0-.92.74-1.66 1.66-1.66s1.66.74 1.66 1.66v4.15c0 .92-.74 1.66-1.66 1.66s-1.66-.74-1.66-1.66V10.1Z" fill="#E01E5A" />
      <path d="M5.86 3.36c-.92 0-1.66-.74-1.66-1.66S4.94.04 5.86.04s1.66.74 1.66 1.66v1.66H5.86Z" fill="#36C5F0" />
      <path d="M5.86 4.2c.92 0 1.66.74 1.66 1.66S6.78 7.52 5.86 7.52H1.7C.78 7.52.04 6.78.04 5.86S.78 4.2 1.7 4.2h4.16Z" fill="#36C5F0" />
      <path d="M12.64 5.86c0-.92.74-1.66 1.66-1.66s1.66.74 1.66 1.66-.74 1.66-1.66 1.66h-1.66V5.86Z" fill="#2EB67D" />
      <path d="M11.8 5.86c0 .92-.74 1.66-1.66 1.66S8.48 6.78 8.48 5.86V1.7C8.48.78 9.22.04 10.14.04s1.66.74 1.66 1.66v4.16Z" fill="#2EB67D" />
      <path d="M10.14 12.64c.92 0 1.66.74 1.66 1.66s-.74 1.66-1.66 1.66-1.66-.74-1.66-1.66v-1.66h1.66Z" fill="#ECB22E" />
      <path d="M10.14 11.8c-.92 0-1.66-.74-1.66-1.66s.74-1.66 1.66-1.66h4.16c.92 0 1.66.74 1.66 1.66s-.74 1.66-1.66 1.66h-4.16Z" fill="#ECB22E" />
    </svg>
  );
}

// ── Primitives ─────────────────────────────────────────────────────────────────

function Tooltip({ label, children }) {
  const [visible, setVisible] = useState(false);
  return (
    <div
      style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div style={{
          position: 'absolute',
          bottom: 'calc(100% + 6px)',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'var(--color-inverse-background-strong)',
          color: 'var(--color-inverse-text)',
          fontFamily: FONT_SANS,
          fontSize: 'var(--font-size-sm)',
          lineHeight: '18px',
          padding: '4px 8px',
          borderRadius: 'var(--radius-sm)',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          zIndex: 'var(--z-tooltip)',
          ...LIGA,
        }}>
          {label}
          <span style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0,
            height: 0,
            borderLeft: '5px solid transparent',
            borderRight: '5px solid transparent',
            borderTop: '5px solid var(--color-inverse-background-strong)',
          }} />
        </div>
      )}
    </div>
  );
}

function Toggle({ on, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={onChange}
      style={{
        width: 36,
        minWidth: 36,
        height: 22,
        borderRadius: 15,
        padding: 3,
        background: on ? 'var(--color-primary-background-strong)' : 'var(--color-border-strong)',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: on ? 'flex-end' : 'flex-start',
        transition: 'background 0.15s',
        flexShrink: 0,
      }}
    >
      <span style={{ width: 15, height: 15, borderRadius: '50%', background: 'var(--color-background-weak)', display: 'block', flexShrink: 0 }} />
    </button>
  );
}

function DomainPill({ domain }) {
  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      height: 20,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--color-customization-background-weak)',
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      <span style={{ display: 'flex', alignItems: 'center', paddingLeft: 4, paddingTop: 2, paddingBottom: 2, color: 'var(--color-icon)' }}>
        <GlobeIcon />
      </span>
      <span style={{ paddingLeft: 4, paddingRight: 4, fontFamily: FONT_SANS, fontSize: 'var(--font-size-sm)', lineHeight: '18px', color: 'var(--color-text)', ...LIGA }}>
        {domain}
      </span>
    </div>
  );
}

function VerticalTab({ label, active, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      role="tab"
      aria-selected={active}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        minHeight: 36,
        paddingLeft: 32,
        paddingRight: 16,
        borderRadius: 'var(--radius-sm)',
        display: 'flex',
        alignItems: 'center',
        background: active ? 'var(--color-background-active)' : hovered ? 'var(--color-background-hover)' : 'transparent',
        cursor: 'pointer',
        width: '100%',
        boxSizing: 'border-box',
        transition: 'background 0.1s',
        userSelect: 'none',
      }}
    >
      <span style={{
        fontFamily: FONT_SANS,
        fontSize: 'var(--font-size-md)',
        fontWeight: 'var(--font-weight-medium)',
        lineHeight: '22px',
        letterSpacing: '-0.15px',
        color: active ? 'var(--color-text)' : 'var(--color-text-weak)',
        ...LIGA,
      }}>
        {label}
      </span>
    </div>
  );
}

// ── Tab content ────────────────────────────────────────────────────────────────

function TicketIntakeTab() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 200 }}>
      <p style={{ fontFamily: FONT_SANS, fontSize: 'var(--font-size-md)', color: 'var(--color-text-weak)', margin: 0, ...LIGA }}>
        Ticket intake settings coming soon.
      </p>
    </div>
  );
}

function WebSearchTab({ sites, setSites }) {
  const [urlInput,   setUrlInput]   = useState('');
  const [descInput,  setDescInput]  = useState('');
  const [urlFocused, setUrlFocused] = useState(false);
  const [descFocused, setDescFocused] = useState(false);

  function addSite() {
    if (!urlInput.trim()) return;
    const raw = urlInput.trim().replace(/^https?:\/\//, '').split('/')[0];
    setSites(prev => [...prev, { id: Date.now(), domain: raw, description: descInput.trim(), enabled: true }]);
    setUrlInput('');
    setDescInput('');
  }

  const canAdd = urlInput.trim().length > 0;

  const inputBase = {
    fontFamily: FONT_SANS,
    fontSize: 'var(--font-size-md)',
    lineHeight: '22px',
    letterSpacing: '-0.15px',
    height: 36,
    padding: '7px 12px',
    borderRadius: 6,
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
    color: 'var(--color-text)',
    ...LIGA,
  };

  const subsectionLabel = {
    fontFamily: FONT_SANS,
    fontSize: 'var(--font-size-lg)',
    fontWeight: 'var(--font-weight-medium)',
    lineHeight: '20px',
    letterSpacing: '-0.32px',
    color: 'var(--color-text)',
    margin: 0,
    ...LIGA,
  };

  return (
    <>
      {/* Section header */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <p style={{ fontFamily: FONT_DISPLAY, fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-medium)', lineHeight: '28px', letterSpacing: '0.38px', color: 'var(--color-text)', margin: 0, ...LIGA }}>
          Web search
        </p>
        <p style={{ fontFamily: FONT_SANS, fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-regular)', lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--color-text-weak)', margin: 0, maxWidth: 656, ...LIGA }}>
          If AI can&rsquo;t find relevant info in knowledge articles, it will check the websites on the allowlist.
        </p>
      </div>

      {/* Add new */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <p style={subsectionLabel}>Add new</p>
        <input
          type="url"
          value={urlInput}
          onChange={e => setUrlInput(e.target.value)}
          onFocus={() => setUrlFocused(true)}
          onBlur={() => setUrlFocused(false)}
          onKeyDown={e => e.key === 'Enter' && addSite()}
          placeholder="http://help.example.com"
          style={{
            ...inputBase,
            border: urlFocused ? '1px solid var(--color-icon)' : '1px solid var(--color-border-strong)',
            background: urlFocused ? 'var(--color-background-medium)' : 'var(--color-background-weak)',
          }}
        />
        <input
          type="text"
          value={descInput}
          onChange={e => setDescInput(e.target.value)}
          onFocus={() => setDescFocused(true)}
          onBlur={() => setDescFocused(false)}
          onKeyDown={e => e.key === 'Enter' && addSite()}
          placeholder="short description (optional)"
          style={{
            ...inputBase,
            border: descFocused ? '1px solid var(--color-icon)' : '1px solid var(--color-border-strong)',
            background: descFocused ? 'var(--color-background-medium)' : 'var(--color-background-weak)',
          }}
        />
        <button
          type="button"
          onClick={addSite}
          disabled={!canAdd}
          style={{
            alignSelf: 'flex-start',
            height: 28,
            padding: '0 8px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--color-border)',
            background: 'var(--color-background-weak)',
            fontFamily: FONT_SANS,
            fontSize: 'var(--font-size-sm)',
            lineHeight: '18px',
            color: canAdd ? 'var(--color-text)' : 'var(--color-text-disabled)',
            cursor: canAdd ? 'pointer' : 'default',
            ...LIGA,
          }}
        >
          Add site
        </button>
      </div>

      {/* Allowlist */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <p style={subsectionLabel}>Allowlist ({sites.length})</p>
        {sites.map((site, i) => (
          <div
            key={site.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '16px 0',
              borderBottom: i < sites.length - 1 ? '1px solid var(--color-border)' : 'none',
            }}
          >
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4, minWidth: 0 }}>
              <DomainPill domain={site.domain} />
              {site.description && (
                <p style={{ fontFamily: FONT_SANS, fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-regular)', lineHeight: '18px', color: 'var(--color-text-weak)', margin: 0, ...LIGA }}>
                  {site.description}
                </p>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
              <Toggle
                on={site.enabled}
                onChange={() => setSites(prev => prev.map(s => s.id === site.id ? { ...s, enabled: !s.enabled } : s))}
              />
              <Tooltip label="Remove from allowlist">
                <button
                  type="button"
                  aria-label={`Remove ${site.domain}`}
                  onClick={() => setSites(prev => prev.filter(s => s.id !== site.id))}
                  style={{
                    width: 36,
                    height: 36,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 'var(--radius-sm)',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    color: 'var(--color-text-weak)',
                    padding: 10,
                    boxSizing: 'border-box',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--color-background-active)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                >
                  <XIcon16 />
                </button>
              </Tooltip>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ── Manage queues tab ────────────────────────────────────────────────────────

function QueueIconChip({ queue }) {
  return (
    <div style={{
      width: 16,
      height: 16,
      borderRadius: 4,
      backgroundColor: `var(--customization-${queue.color}-light)`,
      border: `1px solid var(--customization-${queue.color}-border-prototype)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      color: `var(--customization-${queue.color}-medium)`,
      boxSizing: 'border-box',
    }}>
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d={QUEUE_ICON_PATH} fill="currentColor" />
      </svg>
    </div>
  );
}

function QueueRow({ queue, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={e => e.key === 'Enter' && onClick()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: 16,
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        background: hovered ? 'var(--color-background-hover)' : 'var(--color-card-background)',
        cursor: 'pointer',
        transition: 'background 0.1s',
      }}
    >
      <QueueIconChip queue={queue} />
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-medium)', lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--color-text)', ...LIGA }}>
            {queue.name}
          </span>
          {queue.isDefault && (
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              height: 20,
              padding: '0 4px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--color-background-medium)',
              fontFamily: FONT_SANS,
              fontSize: 'var(--font-size-sm)',
              lineHeight: '18px',
              color: 'var(--color-text)',
              ...LIGA,
            }}>
              Default
            </span>
          )}
        </div>
        <span style={{ fontFamily: FONT_SANS, fontSize: 'var(--font-size-sm)', lineHeight: '18px', color: 'var(--color-text-weak)', ...LIGA }}>
          {queue.tickets} tickets
        </span>
      </div>
      <span style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text-weak)', flexShrink: 0 }}>
        <ArrowRightMini />
      </span>
    </div>
  );
}

function ManageQueuesTab({ onSelectQueue }) {
  const subsectionLabel = {
    fontFamily: FONT_SANS,
    fontSize: 'var(--font-size-sm)',
    fontWeight: 'var(--font-weight-medium)',
    lineHeight: '18px',
    color: 'var(--color-text-weak)',
    margin: 0,
    ...LIGA,
  };

  return (
    <>
      {/* Section header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxWidth: 574 }}>
          <p style={{ fontFamily: FONT_DISPLAY, fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-medium)', lineHeight: '28px', letterSpacing: '0.38px', color: 'var(--color-text)', margin: 0, ...LIGA }}>
            Manage queues
          </p>
          <p style={{ fontFamily: FONT_SANS, fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-regular)', lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--color-text-weak)', margin: 0, ...LIGA }}>
            Queues organize incoming tickets by function. Members are assigned to queues to manage workload.
          </p>
        </div>
        <button
          type="button"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            height: 36,
            padding: '0 12px',
            borderRadius: 6,
            border: 'none',
            background: 'var(--color-primary-background-strong)',
            color: 'var(--color-primary-text-strong)',
            fontFamily: FONT_SANS,
            fontSize: 'var(--font-size-md)',
            lineHeight: '22px',
            letterSpacing: '-0.15px',
            cursor: 'pointer',
            flexShrink: 0,
            ...LIGA,
          }}
        >
          <PlusIcon16 />
          Create queue
        </button>
      </div>

      {/* Default queue selector */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: 16,
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        background: 'var(--color-card-background)',
      }}>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontFamily: FONT_SANS, fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-medium)', lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--color-text)', ...LIGA }}>
            Default queue
          </span>
          <span style={{ fontFamily: FONT_SANS, fontSize: 'var(--font-size-sm)', lineHeight: '18px', color: 'var(--color-text-weak)', ...LIGA }}>
            Unrouted tickets are sent here automatically
          </span>
        </div>
        <button
          type="button"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            height: 36,
            padding: '0 12px',
            borderRadius: 6,
            border: '1px solid var(--color-border-strong)',
            background: 'var(--color-background-weak)',
            color: 'var(--color-text)',
            fontFamily: FONT_SANS,
            fontSize: 'var(--font-size-md)',
            lineHeight: '22px',
            letterSpacing: '-0.15px',
            cursor: 'pointer',
            flexShrink: 0,
            ...LIGA,
          }}
        >
          Service Desk
          <span style={{ display: 'flex', alignItems: 'center', color: 'var(--color-icon)' }}>
            <ChevronDownMini />
          </span>
        </button>
      </div>

      {/* Queue list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <p style={subsectionLabel}>Queues</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {QUEUES.map(queue => (
            <QueueRow key={queue.id} queue={queue} onClick={() => onSelectQueue(queue)} />
          ))}
        </div>
      </div>
    </>
  );
}

// ── Queue settings flyout (EA / GA) ──────────────────────────────────────────

const FLYOUT_SECTIONS = [
  {
    title: 'Details',
    items: [
      { id: 'queue-details', Icon: FormIcon,   title: 'Queue details', desc: 'Name and description',       count: 3 },
      { id: 'members',       Icon: UsersIcon,  title: 'Members',       desc: 'Who can access this queue',   count: 3 },
    ],
  },
  {
    title: 'Customizations',
    items: [
      { id: 'categories', Icon: TagIcon,        title: 'Categories',      desc: 'Organize tickets into categories', count: 3 },
      { id: 'fields',     Icon: FieldsIcon,     title: 'Fields',          desc: 'Add queue specific fields',        count: 3 },
      { id: 'statuses',   Icon: StatusFlowIcon, title: 'Ticket statuses', desc: 'Manage workflow statuses',         count: 3 },
    ],
  },
  {
    title: 'Routing',
    items: [
      { id: 'slack',    Icon: SlackIcon,     title: 'Slack channel integration', desc: 'Connect a Slack channel to this queue',       count: 3 },
      { id: 'email',    Icon: EmailIcon,     title: 'Email forwarding',          desc: 'Connect an email to this queue',              count: 3 },
      { id: 'guidance', Icon: AiSparkleIcon, title: 'Routing guidance',          desc: 'Guidance for AI to route and respond to tickets' },
    ],
  },
];

function FlyoutRow({ item }) {
  const [hovered, setHovered] = useState(false);
  const { Icon } = item;
  return (
    <div
      role="button"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: 16,
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border)',
        background: hovered ? 'var(--color-background-hover)' : 'var(--color-card-background)',
        cursor: 'pointer',
        transition: 'background 0.1s',
      }}
    >
      <span style={{ display: 'flex', flexShrink: 0, color: 'var(--color-icon)' }}>
        <Icon />
      </span>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontFamily: FONT_SANS, fontSize: 'var(--font-size-md)', fontWeight: 'var(--font-weight-medium)', lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--color-text)', ...LIGA }}>
          {item.title}
        </span>
        <span style={{ fontFamily: FONT_SANS, fontSize: 'var(--font-size-sm)', lineHeight: '18px', color: 'var(--color-text-weak)', ...LIGA }}>
          {item.desc}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        {item.count != null && (
          <span style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: 16,
            height: 18,
            padding: '0 4px',
            borderRadius: 5,
            background: 'var(--color-background-strong)',
            fontFamily: FONT_SANS,
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-medium)',
            lineHeight: '18px',
            color: 'var(--color-text)',
            ...LIGA,
          }}>
            {item.count}
          </span>
        )}
        <span style={{ display: 'flex', alignItems: 'center', color: 'var(--color-text-weak)' }}>
          <ArrowRightMini />
        </span>
      </div>
    </div>
  );
}

function QueueSettingsFlyout({ queue, onClose }) {
  return createPortal(
    <>
      <div
        onClick={onClose}
        style={{ position: 'fixed', top: 48, left: 0, right: 0, bottom: 0, background: 'transparent', zIndex: 1000 }}
      />
      <div
        role="dialog"
        aria-label={`Manage ${queue.name}`}
        style={{
          position: 'fixed',
          top: 48,
          right: 0,
          bottom: 0,
          width: 480,
          maxWidth: '100vw',
          background: 'var(--color-background-weak)',
          borderLeft: '1px solid var(--color-border)',
          boxShadow: '-6px 0 12px 0 var(--color-shadow-large, rgba(117,118,119,0.12))',
          zIndex: 1001,
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <div style={{ flexShrink: 0, height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px 0 24px', borderBottom: '1px solid var(--color-border)' }}>
          <p style={{ fontFamily: FONT_DISPLAY, fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-medium)', lineHeight: '28px', letterSpacing: '0.38px', color: 'var(--color-text)', margin: 0, ...LIGA }}>
            Manage {queue.name}
          </p>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', background: 'none', borderRadius: 'var(--radius-sm)', cursor: 'pointer', color: 'var(--color-text-weak)', padding: 10, boxSizing: 'border-box' }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--color-background-active)'}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}
          >
            <XIcon16 />
          </button>
        </div>

        {/* Sections */}
        <div style={{ flexShrink: 0, padding: '8px 24px 16px' }}>
          {FLYOUT_SECTIONS.map(section => (
            <div key={section.title} style={{ display: 'flex', flexDirection: 'column' }}>
              <p style={{ fontFamily: FONT_SANS, fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-medium)', lineHeight: '20px', letterSpacing: '-0.32px', color: 'var(--color-text)', margin: 0, padding: '12px 0 8px', ...LIGA }}>
                {section.title}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {section.items.map(item => (
                  <FlyoutRow key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>,
    document.body,
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────

export default function AdminSettingsView() {
  const { version } = useVersion();
  const navigate = useNavigate();
  const tabs = [{ id: 'manage-queues', label: 'Manage queues' }, ...TABS];
  const [activeTab, setActiveTab] = useState('manage-queues');
  const [sites, setSites] = useState(INITIAL_SITES);
  const [flyoutQueue, setFlyoutQueue] = useState(null);

  // Vision drills into the full per-queue settings page; EA / GA open a side flyout.
  function handleSelectQueue(queue) {
    if (version === 'vision') navigate(`/settings/${queue.id}`);
    else setFlyoutQueue(queue);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--color-surface)' }}>
      {/* Header */}
      <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--color-border)', flexShrink: 0 }}>
        <p style={{ fontFamily: FONT_DISPLAY, fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-medium)', lineHeight: '28px', letterSpacing: '0.38px', color: 'var(--color-text)', margin: 0, ...LIGA }}>
          Admin settings
        </p>
      </div>

      {/* Body */}
      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        {/* Sidebar */}
        <div style={{ maxWidth: 280, minWidth: 160, padding: 16, flexShrink: 0, overflowY: 'auto' }}>
          <div role="tablist" style={{ display: 'flex', flexDirection: 'column' }}>
            {tabs.map(tab => (
              <VerticalTab
                key={tab.id}
                label={tab.label}
                active={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: '24px 120px', overflowY: 'auto', minWidth: 0 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32, maxWidth: 800, margin: '0 auto', width: '100%' }}>
            {activeTab === 'manage-queues' && <ManageQueuesTab onSelectQueue={handleSelectQueue} />}
            {activeTab === 'ticket-intake' && <TicketIntakeTab />}
            {activeTab === 'web-search'    && <WebSearchTab sites={sites} setSites={setSites} />}
          </div>
        </div>
      </div>

      {flyoutQueue && <QueueSettingsFlyout queue={flyoutQueue} onClose={() => setFlyoutQueue(null)} />}
    </div>
  );
}
