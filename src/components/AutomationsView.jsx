import { useState } from 'react';
import Pill from './Pill';
import PlaybookStudio from './PlaybookStudio';

const B = import.meta.env.BASE_URL;

// ─── Integration icon paths ───────────────────────────────────────────────────

const INT = {
  globe : `${B}integrations/globe.svg`,
  word  : `${B}integrations/microsoft-word.svg`,
  drive : `${B}integrations/google-drive.svg`,
};

// ─── Avatar pool (cycles across workflows) ────────────────────────────────────

const AVATARS = [
  `${B}avatars/Teammate.svg`,
  `${B}avatars/Teammate1.svg`,
  `${B}avatars/Teammate-1.svg`,
  `${B}avatars/Teammate-2.svg`,
  `${B}avatars/Teammate-3.svg`,
  `${B}avatars/Teammate-4.svg`,
  `${B}avatars/Teammate-5.svg`,
];

// ─── Workflow data ─────────────────────────────────────────────────────────────

const WORKFLOWS = [
  {
    id: 'uc2', section: 'core', avatar: 1,
    title: 'Access Provisioning & Deprovisioning', subtitle: 'Access lifecycle', domain: 'IT',
    description: 'Checks eligibility and license availability, runs the approval workflow (peer access, manager sign-off, business justification) autonomously, then provisions or revokes access in the target system — logging every change for compliance audit.',
    approval: 'Needs approval', uses: '~40% of tickets', enabled: true,
    integrations: ['globe'], systems: ['Okta', 'Entra ID', 'Google Workspace', 'Slack', 'Jira', 'GitHub'],
  },
  {
    id: 'uc4', section: 'core', avatar: 3,
    title: 'Password Reset & Account Recovery', subtitle: 'Account recovery', domain: 'IT',
    description: 'Identifies the lockout type (password, MFA, device trust, or SSO), verifies identity, executes the right reset in the relevant system, and confirms resolution before closing the ticket — the highest-volume L0/L1 use case.',
    approval: 'No approval needed', uses: 'Highest volume', enabled: true,
    integrations: ['globe'], systems: ['Okta', 'Entra ID', 'Google Workspace', 'Duo'],
  },
  {
    id: 'uc5', section: 'core', avatar: 4, comingSoon: true,
    title: 'Onboarding & Offboarding', subtitle: 'Joiner / leaver', domain: 'Cross-team',
    description: 'Triggers a coordinated joiner/leaver sequence across IT, HR, and Finance on an HRIS event — provisions birthright access on day one, and on exit coordinates deprovisioning, asset return, and payroll status with cross-team handoffs and a live checklist.',
    approval: 'Needs approval', uses: 'Multi-department', enabled: false,
    integrations: ['globe'], systems: ['Workday', 'BambooHR', 'Okta', 'Jamf', 'Intune', 'Slack'],
  },
];

// ─── Integration icons ────────────────────────────────────────────────────────

function IntegrationIcon({ type }) {
  const src = INT[type];
  if (!src) return null;
  return <img src={src} width="16" height="16" alt={type} style={{ display: 'block', flexShrink: 0 }} />;
}

// ─── Toggle ───────────────────────────────────────────────────────────────────

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      style={{
        width: 36, height: 20, borderRadius: 10, border: 'none',
        background: checked ? 'var(--selected-background-strong)' : 'var(--border)',
        position: 'relative', cursor: 'pointer',
        transition: 'background 0.2s', flexShrink: 0, padding: 0,
      }}
    >
      <span style={{
        position: 'absolute', top: 2,
        left: checked ? 18 : 2,
        width: 16, height: 16, borderRadius: '50%',
        background: 'var(--surface)', transition: 'left 0.2s',
        boxShadow: 'var(--shadow-sm)',
      }} />
    </button>
  );
}

// ─── Workflow Card ─────────────────────────────────────────────────────────────

function WorkflowCard({ workflow, enabled, connected, onToggle, onOpen }) {
  const avatarSrc = AVATARS[workflow.avatar % AVATARS.length];
  const comingSoon = workflow.comingSoon;

  return (
    <div onClick={comingSoon ? undefined : onOpen} style={{
      background: 'var(--background-weak)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      cursor: comingSoon ? 'default' : 'pointer',
      opacity: comingSoon ? 0.7 : 1,
    }}>

      {/* Header: avatar + title + toggle (or connect-to-enable gate) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <img
          src={avatarSrc}
          width="48" height="48"
          alt=""
          style={{ borderRadius: '50%', flexShrink: 0 }}
        />
        <span style={{ flex: 1, fontSize: 16, fontWeight: 600, color: 'var(--text)', lineHeight: '22px', letterSpacing: '-0.2px' }}>
          {workflow.title}
        </span>
        {comingSoon ? (
          <span style={{ flexShrink: 0, height: 26, padding: '0 10px', borderRadius: 100, background: 'var(--background-medium)', color: 'var(--text-disabled)', fontSize: 11, fontWeight: 500, display: 'inline-flex', alignItems: 'center' }}>
            Coming soon
          </span>
        ) : connected ? (
          <span onClick={e => e.stopPropagation()} style={{ display: 'inline-flex' }}>
            <Toggle checked={enabled} onChange={onToggle} />
          </span>
        ) : (
          <button
            onClick={onOpen}
            style={{ flexShrink: 0, height: 26, padding: '0 10px', borderRadius: 100, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text-weak)', fontSize: 11, fontWeight: 500, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <svg viewBox="0 0 14 14" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 8.5l3-3M6 3.5l1-1a2.5 2.5 0 013.5 3.5l-1 1M8 10.5l-1 1A2.5 2.5 0 013.5 8l1-1" /></svg>
            Connect to enable
          </button>
        )}
      </div>

      {/* Description */}
      <p style={{
        fontSize: 14, fontWeight: 400, color: 'var(--text-weak)',
        lineHeight: '22px', margin: 0, letterSpacing: '-0.15px',
        display: '-webkit-box', WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical', overflow: 'hidden',
      }}>
        {workflow.description}
      </p>

      {/* Footer: pills + integrations */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, rowGap: 8, flexWrap: 'wrap' }}>
        <span style={{
          height: 28, padding: '0 10px',
          border: '1px solid var(--border)', borderRadius: 14,
          fontSize: 12, color: 'var(--text-weak)',
          display: 'inline-flex', alignItems: 'center', flexShrink: 0,
          maxWidth: 110, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {workflow.domain}
        </span>
        <span style={{
          height: 28, padding: '0 10px',
          border: '1px solid var(--border)', borderRadius: 14,
          fontSize: 12, color: 'var(--text-weak)',
          display: 'inline-flex', alignItems: 'center', flexShrink: 0,
          maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {workflow.subtitle}
        </span>
        {workflow.systems?.slice(0, 2).map(s => (
          <span key={s} style={{
            height: 28, padding: '0 10px',
            border: '1px solid var(--border)', borderRadius: 14,
            fontSize: 12, color: 'var(--text-weak)',
            display: 'inline-flex', alignItems: 'center', flexShrink: 0,
            maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {s}
          </span>
        ))}
        {workflow.systems && workflow.systems.length > 2 && (
          <span style={{
            height: 28, padding: '0 10px',
            border: '1px solid var(--border)', borderRadius: 14,
            fontSize: 12, color: 'var(--text-weak)',
            display: 'inline-flex', alignItems: 'center', flexShrink: 0,
          }}>
            +{workflow.systems.length - 2}
          </span>
        )}
        <div style={{ flex: 1 }} />
        {!workflow.systems && (
          <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
            {workflow.integrations.map(i => <IntegrationIcon key={i} type={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── AutomationsView ──────────────────────────────────────────────────────────

const SECTION_DEFS = [
  { key: 'core', label: 'Service workflows' },
];

const FILTER_OPTIONS = ['All', 'IT', 'Cross-team'];

export default function AutomationsView() {
  const [search,       setSearch]       = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [enabledState, setEnabledState] = useState(
    Object.fromEntries(WORKFLOWS.map(w => [w.id, w.enabled]))
  );
  const [selectedPlaybook, setSelectedPlaybook] = useState(null);
  const [connectedState, setConnectedState] = useState({}); // id → { hris, access }
  const connOf = id => connectedState[id] || { hris: false, access: false };

  const q = search.toLowerCase();
  const filtered = WORKFLOWS.filter(w => {
    const domainMatch = activeFilter === 'All' || w.domain === activeFilter;
    const searchMatch = !q || w.title.toLowerCase().includes(q) || w.description.toLowerCase().includes(q);
    return domainMatch && searchMatch;
  });

  const sections = SECTION_DEFS
    .map(def => ({ ...def, workflows: filtered.filter(w => w.section === def.key) }))
    .filter(s => s.workflows.length > 0);

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: '32px 32px 48px' }}>

      {/* Page header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: '"SF Pro Display"', fontSize: 20, fontWeight: 500, lineHeight: '28px', letterSpacing: '0.38px', fontFeatureSettings: "'liga' off, 'clig' off", color: 'var(--text)', margin: '0 0 6px' }}>Automations</h1>
        <p style={{ fontSize: 13, color: 'var(--text-weak)', margin: 0 }}>
          Enable pre-built workflows to automate your service queue. Agents can toggle automations for their queues.
        </p>
      </div>

      {/* Filter bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, gap: 16 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {FILTER_OPTIONS.map(f => (
            <Pill
              key={f}
              as="button"
              label={f}
              bg={activeFilter === f ? 'var(--text)' : 'var(--background-medium)'}
              color={activeFilter === f ? 'var(--background-weak)' : 'var(--text-weak)'}
              onClick={() => setActiveFilter(f)}
            />
          ))}
        </div>
        <div style={{ position: 'relative' }}>
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true"
            style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-disabled)', pointerEvents: 'none' }}>
            <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M10.5 10.5L13 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Search automations..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%', height: 30, padding: '0 12px 0 32px',
              border: '1px solid var(--border)', borderRadius: 6,
              fontSize: 13, color: 'var(--text)', background: 'var(--background-weak)',
              outline: 'none', boxSizing: 'border-box',
            }}
          />
        </div>
      </div>

      {/* Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
        {sections.map(section => (
          <div key={section.key}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)' }}>{section.label}</span>
              <span style={{ fontSize: 13, color: 'var(--text-disabled)' }}>{section.workflows.length}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {section.workflows.map(w => (
                <WorkflowCard
                  key={w.id}
                  workflow={w}
                  enabled={enabledState[w.id]}
                  connected={connOf(w.id).hris && connOf(w.id).access}
                  onToggle={() => setEnabledState(prev => ({ ...prev, [w.id]: !prev[w.id] }))}
                  onOpen={() => setSelectedPlaybook(w)}
                />
              ))}
            </div>
          </div>
        ))}

        {sections.length === 0 && (
          <div style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-disabled)', fontSize: 14 }}>
            No automations match your search.
          </div>
        )}
      </div>

      {selectedPlaybook && (
        <PlaybookStudio
          workflow={selectedPlaybook}
          connHris={connOf(selectedPlaybook.id).hris}
          connAccess={connOf(selectedPlaybook.id).access}
          onConnChange={(system, v) => {
            setConnectedState(prev => ({ ...prev, [selectedPlaybook.id]: { ...connOf(selectedPlaybook.id), [system]: v } }));
            if (!v) setEnabledState(prev => ({ ...prev, [selectedPlaybook.id]: false }));
          }}
          onClose={() => setSelectedPlaybook(null)}
        />
      )}

    </div>
  );
}
