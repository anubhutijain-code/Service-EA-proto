import { useState } from 'react';

const FONT_DISPLAY = 'var(--font-family-display)';
const FONT_SANS    = 'var(--font-family-sans)';
const LIGA = { fontFeatureSettings: "'liga' off, 'clig' off" };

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

// ── Page ───────────────────────────────────────────────────────────────────────

export default function AdminSettingsView() {
  const [activeTab, setActiveTab] = useState('web-search');
  const [sites, setSites] = useState(INITIAL_SITES);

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
            {TABS.map(tab => (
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
            {activeTab === 'ticket-intake' && <TicketIntakeTab />}
            {activeTab === 'web-search'    && <WebSearchTab sites={sites} setSites={setSites} />}
          </div>
        </div>
      </div>
    </div>
  );
}
