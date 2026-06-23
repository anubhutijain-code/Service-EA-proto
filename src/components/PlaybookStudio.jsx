import { useState, useEffect } from 'react';
import { visibleSteps, resolvePath, resolveStep, buildConfig, getFlow, customerExperience, PATH_LABEL, PATH_TAG } from '../data/playbookFlows';

// ─── Icons ────────────────────────────────────────────────────────────────────

function CheckIcon({ color = 'var(--success-text)', size = 11 }) {
  return (
    <svg viewBox="0 0 10 10" width={size} height={size} fill="none" style={{ color }}>
      <path d="M1.5 5l2.5 2.5L8.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function SpinnerIcon() {
  return (
    <svg className="animate-spin" viewBox="0 0 10 10" width="12" height="12" style={{ flexShrink: 0 }}>
      <circle cx="5" cy="5" r="3.5" stroke="var(--border)" strokeWidth="1.5" fill="none" />
      <path d="M5 1.5A3.5 3.5 0 0 1 8.5 5" stroke="var(--selected-background-strong)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}
function LinkIcon({ size = 11, color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 14 14" width={size} height={size} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M5.5 8.5l3-3M6 3.5l1-1a2.5 2.5 0 013.5 3.5l-1 1M8 10.5l-1 1A2.5 2.5 0 013.5 8l1-1" />
    </svg>
  );
}

// ─── Controls ─────────────────────────────────────────────────────────────────

function Toggle({ checked, onChange }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}
      style={{ width: 36, height: 20, borderRadius: 10, border: 'none', flexShrink: 0, padding: 0, cursor: 'pointer', background: checked ? 'var(--selected-background-strong)' : 'var(--border)', position: 'relative', transition: 'background .2s' }}>
      <span style={{ position: 'absolute', top: 2, left: checked ? 18 : 2, width: 16, height: 16, borderRadius: '50%', background: 'var(--surface)', transition: 'left .2s', boxShadow: 'var(--shadow-sm, 0 1px 3px rgba(0,0,0,.15))' }} />
    </button>
  );
}
function Select({ value, choices, onChange }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}
      style={{ height: 30, padding: '0 8px', border: '1px solid var(--border)', borderRadius: 6, fontSize: 12, color: 'var(--text)', background: 'var(--surface)', outline: 'none', cursor: 'pointer', minWidth: 150 }}>
      {choices.map(c => <option key={c} value={c}>{c}</option>)}
    </select>
  );
}

// ─── Step badge ───────────────────────────────────────────────────────────────

function StepBadge({ status, number }) {
  if (status === 'completed') {
    return <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--success-background)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><CheckIcon /></div>;
  }
  const active = status === 'active';
  return (
    <div style={{ width: 24, height: 24, borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, background: active ? 'var(--selected-background-strong)' : 'var(--background-strong)', color: active ? 'var(--selected-text-strong, #fff)' : 'var(--text-disabled)' }}>
      {number}
    </div>
  );
}

const PROVIDER_ACCENT = { 'Okta': '#00297A', 'Entra ID': '#0067B8', 'Google Workspace': '#1A73E8', 'Workday': '#F38B00' };
const ACCESS_SCOPES = ['Read group & role memberships', 'Manage group / app assignments', 'Reset credentials & MFA factors'];
const HRIS_SCOPES = ['Read employee profile & role', 'Read department & manager', 'Read employment status'];
const ADMIN_EMAIL = 'admin@acme.com';

// Reusable admin-consent connect block (used for both the HRIS and the access system).
function ConnectBlock({ name, accent, scopes, connected, open, onOpen, onCancel, onAuthorize, onDisconnect }) {
  if (connected) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', borderRadius: 8, background: 'var(--success-background)', border: '1px solid var(--success-background-strong)' }}>
        <CheckIcon />
        <span style={{ flex: 1, fontSize: 12, fontWeight: 600, color: 'var(--success-text)' }}>Connected to {name} · {ADMIN_EMAIL}</span>
        <button onClick={onDisconnect} style={{ background: 'none', border: 'none', color: 'var(--text-weak)', fontSize: 11, cursor: 'pointer', padding: 0 }}>Disconnect</button>
      </div>
    );
  }
  if (open) {
    return (
      <div style={{ border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', maxWidth: 360 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: accent, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>{name[0]}</div>
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>Sign in to {name}</span>
        </div>
        <div style={{ padding: 12 }}>
          <div style={{ fontSize: 12, color: 'var(--text)', marginBottom: 8 }}><strong>Asana Service</strong> is requesting permission to:</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
            {scopes.map(s => <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: 'var(--text-weak)' }}><CheckIcon color={accent} size={10} />{s}</div>)}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={onCancel} style={{ flex: 1, height: 32, border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)', color: 'var(--text-weak)', fontSize: 12, fontWeight: 500, cursor: 'pointer' }}>Cancel</button>
            <button onClick={onAuthorize} style={{ flex: 2, height: 32, border: 'none', borderRadius: 6, background: accent, color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Authorize as {ADMIN_EMAIL}</button>
          </div>
        </div>
      </div>
    );
  }
  return (
    <button onClick={onOpen} style={{ alignSelf: 'flex-start', height: 32, padding: '0 14px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)', color: 'var(--text)', fontSize: 12, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7 }}>
      <LinkIcon size={12} /> Connect {name}
    </button>
  );
}

// ─── Flow pane (left) ────────────────────────────────────────────────────────

function FlowStep({ step, number, status, children }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: `1px solid ${status === 'active' ? 'var(--selected-background-strong)' : 'var(--border)'}`,
      borderRadius: 10, padding: '12px 14px',
      opacity: status === 'pending' ? 0.65 : 1,
      boxShadow: status === 'active' ? 'var(--elevation-md, 0 4px 14px rgba(0,0,0,0.08))' : 'none',
      transition: 'box-shadow .15s, opacity .2s, border-color .15s',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <StepBadge status={status} number={number} />
        <span style={{ flex: 1, fontSize: 13, fontWeight: status === 'active' ? 600 : 500, color: 'var(--text)' }}>{step.label}</span>
        {status === 'active' && <SpinnerIcon />}
      </div>
      {children && <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)' }}>{children}</div>}
    </div>
  );
}

// ─── Customer experience pane (right) ────────────────────────────────────────

function ChatMessage({ beat }) {
  const isUser = beat.who === 'user';
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
        <div style={{ width: 20, height: 20, borderRadius: '50%', background: isUser ? 'var(--background-strong)' : 'var(--selected-background-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          {isUser
            ? <span style={{ fontSize: 9, fontWeight: 700, color: 'var(--text-weak)' }}>{beat.name.split(' ').map(w => w[0]).slice(0, 2).join('')}</span>
            : <svg viewBox="0 0 12 12" width="9" height="9" fill="none"><path d="M6 1L7.1 4.9H11L7.9 7.3 9 11 6 8.7 3 11 4.1 7.3 1 4.9H4.9L6 1Z" fill="#fff" /></svg>}
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{beat.name}</span>
        {beat.time && <span style={{ fontSize: 11, color: 'var(--text-disabled)' }}>{beat.time}</span>}
      </div>
      <div style={{ marginLeft: 26, fontSize: 13, color: 'var(--text)', lineHeight: '19px', background: isUser ? 'var(--selected-background)' : 'var(--background-medium)', display: 'inline-block', padding: '8px 12px', borderRadius: 10, maxWidth: '92%' }}>
        {beat.text}
      </div>
    </div>
  );
}

function ChatCard({ beat }) {
  return (
    <div style={{ marginLeft: 26, marginBottom: 14, border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden', maxWidth: 320, background: 'var(--surface)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ width: 22, height: 22, borderRadius: 5, background: 'var(--background-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: 'var(--text-weak)', flexShrink: 0 }}>{beat.app[0]}</div>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{beat.title}</span>
      </div>
      <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {beat.rows.map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 12 }}>
            <span style={{ color: 'var(--text-disabled)' }}>{k}</span>
            <span style={{ color: 'var(--text)', fontWeight: 500 }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChatStatus({ beat }) {
  return (
    <div style={{ marginLeft: 26, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 8, background: 'var(--success-background)', border: '1px solid var(--success-background-strong)', maxWidth: 320 }}>
      <CheckIcon />
      <span style={{ flex: 1, fontSize: 12, fontWeight: 500, color: 'var(--success-text)' }}>{beat.text}</span>
      {beat.time && <span style={{ fontSize: 11, color: 'var(--text-weak)' }}>{beat.time}</span>}
    </div>
  );
}

function CustomerPane({ exp, done, hasRun }) {
  const shown = hasRun ? exp.beats.filter(b => b.at <= done) : [];
  return (
    <div style={{ flex: 1, minWidth: 0, background: 'var(--background-weak)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Mock app header */}
      <div style={{ flexShrink: 0, height: 44, background: 'var(--surface)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px' }}>
        <div style={{ width: 20, height: 20, borderRadius: 5, background: '#E8543F', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>A</div>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{exp.brand}</span>
        <span style={{ fontSize: 12, color: 'var(--text-weak)', flex: 1, textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{exp.header}</span>
        <div style={{ width: 20 }} />
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 20 }}>
        {!hasRun ? (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-disabled)', textAlign: 'center', gap: 8 }}>
            <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" style={{ opacity: 0.4 }}><path d="M8 5v14l11-7z" /></svg>
            <div style={{ fontSize: 13 }}>Press <strong>Run</strong> to preview what the employee experiences.</div>
          </div>
        ) : shown.map((b, i) => {
          if (b.kind === 'msg') return <ChatMessage key={i} beat={b} />;
          if (b.kind === 'card') return <ChatCard key={i} beat={b} />;
          if (b.kind === 'status') return <ChatStatus key={i} beat={b} />;
          return null;
        })}
      </div>

      {/* Mock composer */}
      <div style={{ flexShrink: 0, borderTop: '1px solid var(--border)', background: 'var(--surface)', padding: '10px 16px' }}>
        <div style={{ height: 34, border: '1px solid var(--border)', borderRadius: 8, display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: 12, color: 'var(--text-disabled)' }}>Type a reply…</div>
      </div>
    </div>
  );
}

// ─── Studio ──────────────────────────────────────────────────────────────────

export default function PlaybookStudio({ workflow, connHris, connAccess, onConnChange, onClose }) {
  const flow = getFlow(workflow.id, workflow);
  const steps = visibleSteps();

  const [config, setConfig] = useState(() => buildConfig(flow));
  const [consentOpen, setConsentOpen] = useState(null); // null | 'hris' | 'access'
  const [identityFails, setIdentityFails] = useState(false);

  const [hasRun, setHasRun] = useState(false);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(0);

  const setOpt = (stepKey, id, value) => setConfig(prev => ({ ...prev, [stepKey]: { ...prev[stepKey], [id]: value } }));
  const setIdp = v => { setOpt('identity', 'idp', v); onConnChange('access', false); setConsentOpen(null); };

  // No HRIS → can't map the submitter (identity fails). No access system → can't fulfill.
  const signals = { identityFails: identityFails || !connHris, policyException: !connAccess };
  const path = resolvePath(config, signals);
  const exp = customerExperience(flow, path);

  useEffect(() => {
    if (!running || done >= steps.length) return undefined;
    const t = setTimeout(() => setDone(d => d + 1), 850);
    return () => clearTimeout(t);
  }, [running, done, steps.length]);

  const animating = running && done < steps.length;

  function run() { setHasRun(true); setDone(0); setRunning(true); }
  function reset() { setRunning(false); setHasRun(false); setDone(0); }

  const accent = PROVIDER_ACCENT[config.identity.idp] || '#00297A';
  const ctx = { config, signals, path, title: flow.title };

  function stepStatus(i) {
    if (!hasRun) return 'idle';
    if (i < done) return 'completed';
    if (i === done && animating) return 'active';
    if (i === done && !animating) return 'completed';
    return 'pending';
  }

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 320, background: 'var(--surface)', display: 'flex', flexDirection: 'column' }}>

      {/* Top bar */}
      <div style={{ flexShrink: 0, height: 52, borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12, padding: '0 16px' }}>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-weak)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, padding: '4px 8px' }}>
          <svg viewBox="0 0 14 10" width="14" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M13 5H1M5 1L1 5l4 4" /></svg>
          Back
        </button>
        <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{flow.title}</span>
        <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 100, background: 'var(--background-medium)', color: 'var(--text-weak)', fontWeight: 500 }}>Draft</span>
        <div style={{ flex: 1 }} />
        <button onClick={() => setIdentityFails(v => !v)}
          style={{ height: 30, padding: '0 12px', borderRadius: 6, cursor: 'pointer', fontSize: 12, fontWeight: 500, border: `1px solid ${identityFails ? 'var(--danger-text)' : 'var(--border)'}`, background: identityFails ? 'var(--danger-background)' : 'var(--surface)', color: identityFails ? 'var(--danger-text)' : 'var(--text-weak)' }}>
          {identityFails ? '● Identity failure: on' : 'Simulate identity failure'}
        </button>
        {hasRun && (
          <button onClick={reset} style={{ height: 32, padding: '0 12px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)', color: 'var(--text-weak)', fontSize: 13, cursor: 'pointer' }}>Reset</button>
        )}
        <button onClick={run} style={{ height: 32, padding: '0 16px', border: 'none', borderRadius: 6, background: 'var(--selected-background-strong)', color: '#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7 }}>
          <svg viewBox="0 0 12 12" width="11" height="11" fill="currentColor"><path d="M3 1.5v9l7-4.5z" /></svg>
          Run
        </button>
      </div>

      {/* Two panes */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* LEFT — Flow */}
        <div style={{ width: '40%', minWidth: 380, borderRight: '1px solid var(--border)', overflowY: 'auto', padding: '20px 24px' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-disabled)', marginBottom: 12 }}>Flow</div>
          {hasRun && (
            <div style={{ marginBottom: 12, fontSize: 12, color: 'var(--text-weak)' }}>
              Resolves to <strong>{PATH_LABEL[path]} ({PATH_TAG[path]})</strong> with the current config.
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {steps.map((step, i) => {
              const status = stepStatus(i);
              const resolved = resolveStep(flow, step.key, ctx);

              // Identity step — who is the submitter (HRIS read + connection)
              if (step.key === 'identity') {
                const note = !connHris
                  ? 'Connect Workday to map the submitter — role, department, manager, and the access their role entitles.'
                  : resolved.whatHappens;
                return (
                  <FlowStep key={step.key} step={step} number={i + 1} status={status}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <ConnectBlock
                        name="Workday" accent={PROVIDER_ACCENT.Workday} scopes={HRIS_SCOPES}
                        connected={connHris} open={consentOpen === 'hris'}
                        onOpen={() => setConsentOpen('hris')} onCancel={() => setConsentOpen(null)}
                        onAuthorize={() => { onConnChange('hris', true); setConsentOpen(null); }}
                        onDisconnect={() => onConnChange('hris', false)}
                      />
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 12, color: !connHris ? 'var(--text-disabled)' : 'var(--text-weak)', fontStyle: !connHris ? 'italic' : 'normal', lineHeight: '17px' }}>
                        {!connHris && <LinkIcon size={11} color="var(--text-disabled)" />}
                        {note}
                      </div>
                    </div>
                  </FlowStep>
                );
              }

              // License check / Recovery eligibility — the access system + admin connection
              if (step.key === 'eligibility') {
                const note = !connAccess
                  ? `Connect ${config.identity.idp} to run the ${flow.eligibilityLabel.toLowerCase()} live.`
                  : resolved.whatHappens;
                return (
                  <FlowStep key={step.key} step={{ label: flow.eligibilityLabel }} number={i + 1} status={status}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ flex: 1, fontSize: 12, fontWeight: 500, color: 'var(--text)' }}>Access system</div>
                        <Select value={config.identity.idp} choices={['Okta', 'Entra ID', 'Google Workspace']} onChange={setIdp} />
                      </div>
                      <ConnectBlock
                        name={config.identity.idp} accent={accent} scopes={ACCESS_SCOPES}
                        connected={connAccess} open={consentOpen === 'access'}
                        onOpen={() => setConsentOpen('access')} onCancel={() => setConsentOpen(null)}
                        onAuthorize={() => { onConnChange('access', true); setConsentOpen(null); }}
                        onDisconnect={() => onConnChange('access', false)}
                      />
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 12, color: !connAccess ? 'var(--text-disabled)' : 'var(--text-weak)', fontStyle: !connAccess ? 'italic' : 'normal', lineHeight: '17px' }}>
                        {!connAccess && <LinkIcon size={11} color="var(--text-disabled)" />}
                        {note}
                      </div>
                    </div>
                  </FlowStep>
                );
              }

              // Execution — connection-aware (access system)
              if (step.key === 'execution') {
                const note = !connAccess
                  ? `Connect ${config.identity.idp} to provision — without it, requests are escalated to a human.`
                  : resolved.whatHappens;
                return (
                  <FlowStep key={step.key} step={step} number={i + 1} status={status}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 12, color: !connAccess ? 'var(--text-disabled)' : 'var(--text-weak)', fontStyle: !connAccess ? 'italic' : 'normal', lineHeight: '17px' }}>
                      {!connAccess && <LinkIcon size={11} color="var(--text-disabled)" />}
                      {note}
                    </div>
                    {resolved.integration && connAccess && (
                      <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: 11, color: 'var(--text-disabled)' }}>Integration</span>
                        <span style={{ height: 22, padding: '0 8px', borderRadius: 11, fontSize: 11, background: 'var(--background-medium)', color: 'var(--text-weak)', border: '1px solid var(--border)', display: 'inline-flex', alignItems: 'center' }}>{resolved.integration}</span>
                      </div>
                    )}
                  </FlowStep>
                );
              }

              // Path selection — the approval branch
              if (step.key === 'path') {
                return (
                  <FlowStep key={step.key} step={hasRun ? { label: `Path selection — ${PATH_LABEL[path]} (${PATH_TAG[path]})` } : step} number={i + 1} status={status}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 8, background: 'var(--selected-background)', border: '1px solid var(--selected-background-strong)' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>Require approval</div>
                          <div style={{ fontSize: 11, color: 'var(--text-weak)', marginTop: 2 }}>On → sign-off (Path B). Off → auto-resolve (Path A).</div>
                        </div>
                        <Toggle checked={config.path.approval} onChange={v => setOpt('path', 'approval', v)} />
                      </div>
                      {config.path.approval && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div style={{ flex: 1, fontSize: 12, fontWeight: 500, color: 'var(--text)' }}>Approver</div>
                          <Select value={config.path.approver} choices={['Manager', 'Team lead', 'Named approver']} onChange={v => setOpt('path', 'approver', v)} />
                        </div>
                      )}
                      {status === 'completed' && <p style={{ fontSize: 12, color: 'var(--text-weak)', margin: 0, lineHeight: '17px' }}>{resolved.whatHappens}</p>}
                    </div>
                  </FlowStep>
                );
              }

              // Closure
              return (
                <FlowStep key={step.key} step={step} number={i + 1} status={status}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ flex: 1, fontSize: 12, fontWeight: 500, color: 'var(--text)' }}>Notify requester via</div>
                      <Select value={config.closure.notifyVia} choices={['Original channel', 'Email', 'Slack']} onChange={v => setOpt('closure', 'notifyVia', v)} />
                    </div>
                    {status === 'completed' && <p style={{ fontSize: 12, color: 'var(--text-weak)', margin: 0, lineHeight: '17px' }}>{resolved.whatHappens}</p>}
                  </div>
                </FlowStep>
              );
            })}
          </div>
        </div>

        {/* RIGHT — Customer experience */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{ flexShrink: 0, padding: '14px 20px 0' }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-disabled)' }}>What the employee sees</div>
          </div>
          <div style={{ flex: 1, display: 'flex', padding: '12px 20px 20px', minHeight: 0 }}>
            <div style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', display: 'flex' }}>
              <CustomerPane exp={exp} done={done} hasRun={hasRun} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
