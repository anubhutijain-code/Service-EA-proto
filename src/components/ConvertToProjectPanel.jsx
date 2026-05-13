// ─── ConvertToProjectPanel — chat-to-project creation ─────────────────────────

import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import BasicTaskView from './BasicTaskView';
import RightPanelOverlay from './RightPanelOverlay';

// ─── Exported data (used by VendorOnboardingProject) ──────────────────────────

export const VENDOR_PROJECT_NAME = 'Production Floor Documentation Rollout — 3 Sites';

export const VENDOR_SECTIONS = [
  {
    id: 'discovery', label: 'Discovery & alignment', color: '#F1BD6C',
    tasks: [
      {
        id: 'PF-001', name: 'Kickoff with Quality and Production leads — all 3 sites',
        assignee: { name: 'Rachel Osei', bg: '#b07a3a' },
        reporter: { name: 'Rachel Osei', bg: '#b07a3a', dept: 'Quality' },
        dept: 'Quality', dueDate: 'Mar 6', status: 'Not started', priority: 'High',
        description: 'Production has not been consulted yet. Before IT touches hardware, Quality and Production shift leads at Chicago, Dallas, and Memphis must agree on the documentation workflow — what gets logged, in which Teams channel, and who is responsible per shift. Without this alignment, provisioned devices may sit unused.',
        nextSteps: [
          'Schedule 45-min call with Rachel Osei (Quality), Production leads at each site, and IT',
          'Agree on Teams channel structure: one channel per site vs. one shared channel with tags',
          'Confirm which shift lead owns the documentation process per site and per shift',
        ],
      },
      {
        id: 'PF-002', name: 'Audit existing device inventory across Chicago, Dallas, Memphis',
        assignee: { name: 'Liam Torres', bg: '#7a9abf' },
        reporter: { name: 'Steve Smith', bg: '#6d8aad', dept: 'IT' },
        dept: 'IT', dueDate: 'Mar 7', status: 'In Progress', priority: 'High',
        description: 'Dallas reportedly has 4 shared tablets, Chicago has 2 old iPhones in the equipment room, and Memphis has nothing spare. Before purchasing new hardware, IT needs to physically confirm what is MDM-enrolled, still functional, and capable of running Teams with camera access.',
        nextSteps: [
          'Dallas: Confirm tablet model, OS version, MDM enrollment status, and Teams compatibility',
          'Chicago: Locate 2 iPhones in equipment room — check MDM status and camera function',
          'Memphis: Confirm zero spare devices and document for procurement request',
          'Compile consolidated inventory report and share with Steve Smith',
        ],
      },
      {
        id: 'PF-003', name: 'Get Finance sign-off on Teams licensing for ~50 additional users',
        assignee: { name: 'Steve Smith', bg: '#6d8aad' },
        reporter: { name: 'Steve Smith', bg: '#6d8aad', dept: 'IT' },
        dept: 'Finance', dueDate: 'Mar 8', status: 'Not started', priority: 'High',
        description: 'Current Teams licensing headroom is insufficient for 50 additional users across 3 sites. Finance approval is required before IT can request new licenses. Frontline Worker (F1) licenses at $2.25/user/month may be the right tier — they include Teams and camera features without the full M365 suite.',
        nextSteps: [
          'Prepare licensing cost comparison: F1 vs E1 for 50 users across 3 sites',
          'Submit approval request to Finance with business justification from Rachel Osei',
          'Confirm approved license tier and quantity before procurement begins',
        ],
      },
    ],
  },
  {
    id: 'hardware', label: 'Hardware procurement', color: '#F06A6A',
    tasks: [
      {
        id: 'PF-004', name: 'Repurpose Dallas tablets and Chicago iPhones',
        assignee: { name: 'Liam Torres', bg: '#7a9abf' },
        reporter: { name: 'Steve Smith', bg: '#6d8aad', dept: 'IT' },
        dept: 'IT', dueDate: 'Mar 10', status: 'Not started', priority: 'Medium',
        description: 'If Dallas tablets and Chicago iPhones pass the inventory audit, wipe and re-enroll them in MDM, push the Teams app, and configure them as shared production floor devices under a generic login per shift. This avoids new hardware spend for at least 2 sites.',
        nextSteps: [
          'Wipe and factory reset each repurposed device',
          'Re-enroll in Jamf MDM under a new "Production Floor" device group',
          'Push Teams Frontline Worker app and configure shared device mode',
        ],
      },
      {
        id: 'PF-005', name: 'Procure new devices for Memphis (and any gaps)',
        assignee: { name: 'Rachel Osei', bg: '#b07a3a' },
        reporter: { name: 'Steve Smith', bg: '#6d8aad', dept: 'IT' },
        dept: 'Procurement', dueDate: 'Mar 12', status: 'Not started', priority: 'Medium', aiAssignable: true,
        description: 'Memphis has no spare devices. Depending on the audit outcome, Chicago and Dallas may also have gaps. IT recommends shared Android devices (e.g. Samsung Galaxy A-series) per shift rather than individual phones — lower cost, easier MDM management, and no personal data risk.',
        nextSteps: [
          'Confirm final device count needed after repurposing audit',
          'Get 3 quotes for Samsung Galaxy A35 or equivalent — shared device, rugged preferred',
          'Raise PO once Finance has approved the total hardware + licensing budget',
        ],
      },
    ],
  },
  {
    id: 'it-setup', label: 'IT setup & rollout', color: '#4573D2',
    tasks: [
      {
        id: 'PF-006', name: 'Configure Teams channels and naming conventions',
        assignee: { name: 'Steve Smith', bg: '#6d8aad' },
        reporter: { name: 'Rachel Osei', bg: '#b07a3a', dept: 'Quality' },
        dept: 'IT', dueDate: 'Mar 13', status: 'Not started', priority: 'High',
        description: 'Set up Microsoft Teams team and channels per the structure agreed in the kickoff. Each site needs shift-tagged channels for palette defect photos and notes. Configure channel permissions so only shift workers can post and managers can review.',
        nextSteps: [
          'Create "Production Quality" Teams team with site-specific channels (Chicago, Dallas, Memphis)',
          'Set channel permissions: post access for shift worker accounts, owner access for site QA leads',
          'Pin a channel description explaining what to log and how to tag by shift',
        ],
      },
      {
        id: 'PF-007', name: 'Provision Microsoft 365 Frontline Worker accounts — 50 users',
        assignee: { name: 'IT Ops', bg: '#4573D2' },
        reporter: { name: 'Steve Smith', bg: '#6d8aad', dept: 'IT' },
        dept: 'IT', dueDate: 'Mar 14', status: 'Not started', priority: 'High',
        description: 'Create M365 F1 accounts for all ~50 production floor workers across the 3 sites. Use shared device mode — workers sign in with a shift account rather than individual credentials, which avoids personal data on company devices and simplifies offboarding.',
        nextSteps: [
          'Collect worker names and shift assignments from each site manager',
          'Create F1 accounts in batches per site; add to "Production Floor" security group',
          'Configure shared device sign-in flow in Teams admin and test on one device per site',
        ],
      },
      {
        id: 'PF-008', name: 'On-site training — Chicago, Dallas, Memphis',
        assignee: { name: 'Marcus Rivera', bg: '#c4506a' },
        reporter: { name: 'Rachel Osei', bg: '#b07a3a', dept: 'Quality' },
        dept: 'IT', dueDate: 'Mar 18', status: 'Not started', priority: 'Medium',
        description: 'Most production floor workers have not used Teams before. A 30-minute hands-on session per site is needed to cover: signing into the shared device, taking and posting a photo with a defect tag, and escalating an issue to the QA lead channel. Sessions should happen during shift changeover to cover all 3 shifts.',
        nextSteps: [
          'Coordinate training schedule with site managers — aim for shift changeover windows',
          'Prepare a 1-page laminated quick-reference card for each device (photo, tag, post)',
          'Run a live walk-through with at least 2 workers per shift at each site',
        ],
      },
      {
        id: 'PF-009', name: 'Sign off with Rachel Osei and close TICKET-101',
        assignee: { name: 'Steve Smith', bg: '#6d8aad' },
        reporter: { name: 'Steve Smith', bg: '#6d8aad', dept: 'IT' },
        dept: 'IT', dueDate: 'Mar 20', status: 'Not started', priority: 'Low', aiAssignable: true,
        description: 'Once all sites are live and at least one shift at each site has successfully documented a palette defect in Teams, get sign-off from Rachel Osei and formally close TICKET-101 with a project summary.',
        nextSteps: [
          'Confirm first real defect logged in Teams at each of the 3 sites',
          'Send Rachel Osei a project summary: devices deployed, accounts created, channels configured',
          'Close TICKET-101 with resolution notes and link to the project',
        ],
      },
    ],
  },
];

const B = import.meta.env.BASE_URL;

// Only these two PNGs have valid image data
const PHOTO = {
  'Jordan Kim': `${B}avatars/spurti-kanduri.png`,
  'InfoSec':    `${B}avatars/robert-jones.png`,
};

// ─── Chat script ───────────────────────────────────────────────────────────────

const INITIAL_MSG = {
  role: 'ai',
  text: "I've read through TICKET-101 and the conversation history (8 messages). What started as a phones + Teams licenses request has grown into a 3-site, ~50-person rollout with hardware logistics, Finance sign-off, shift workflow design, and end-user training. I'm structuring this as a project.",
  bullets: [
    'Discovery & alignment  ·  3 tasks  ·  due Mar 8',
    'Hardware procurement  ·  2 tasks  ·  due Mar 12',
    'IT setup & rollout  ·  4 tasks  ·  due Mar 20',
  ],
};

const DONE_MSG = {
  role: 'ai',
  text: "Project created. 9 tasks across 3 sections, deadline March 20. I've pre-assigned 2 routine tasks to Rollout AI.",
};

const SUGGESTIONS_MSG = {
  role: 'ai',
  text: "Want to add AI monitoring and automation rules for this project?",
  suggestions: [
    {
      type: 'teammate',
      initials: 'RA',
      iconBg: '#b07a3a',
      title: 'Rollout AI',
      tag: 'AI teammate',
      summary: 'Monitors 3-site rollout, surfaces blockers, keeps Rachel updated',
      description: 'A custom AI teammate scoped to this project. It tracks task completion across all three sections, flags when site-specific work is stalling, and keeps Rachel Osei and the site leads informed without requiring manual check-ins.',
      handles: [
        'Daily progress check-ins across Discovery, Hardware, and IT Setup',
        'Blocker detection when tasks go 2+ days without update',
        'Auto-draft weekly status update for Rachel Osei every Friday',
        'Flag missing hardware inventory responses before procurement deadline',
      ],
      aiTasks: [
        'Procure new devices for Memphis (and any gaps)',
        'Sign off with Rachel Osei and close TICKET-101',
      ],
    },
    {
      type: 'rule',
      icon: '⚡',
      iconBg: '#F06A6A',
      title: 'Hardware gap escalation',
      tag: 'AI rule',
      summary: 'Inventory audit overdue → ping Liam and flag to Steve',
      trigger: 'Device inventory audit not completed by Mar 7',
      action: 'Send reminder to Liam Torres, flag blocker to Steve Smith',
      appliesTo: 'Hardware procurement section',
    },
    {
      type: 'rule',
      icon: '✓',
      iconBg: '#4573D2',
      title: 'Training completion handoff',
      tag: 'AI rule',
      summary: 'All 3 sites trained → notify Rachel and close ticket',
      trigger: 'Training tasks marked complete at all 3 sites',
      action: 'Notify Rachel Osei with site summary, prompt IT to close TICKET-101',
      appliesTo: 'IT setup & rollout section',
    },
  ],
};

const FALLBACK_REPLIES = [
  "Done — I've updated that. Anything else before you launch?",
  "Got it, adjusted. The project is ready when you are.",
  "Updated. Click \"Go to project\" to continue.",
];

// ─── Helpers ───────────────────────────────────────────────────────────────────

function PersonAvatar({ name, bg, size = 20 }) {
  const src = PHOTO[name];
  const [imgFailed, setImgFailed] = useState(false);
  if (src && !imgFailed) {
    return (
      <img src={src} alt={name} onError={() => setImgFailed(true)} style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
    );
  }
  const ini = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: Math.round(size * 0.38), fontWeight: 700, color: '#fff', flexShrink: 0,
    }}>{ini}</div>
  );
}

function AiAvatar({ size = 32 }) {
  return (
    <img
      src={`${B}avatars/Teammate.svg`}
      style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
      alt="Asana AI"
    />
  );
}

// AI teammate avatar — uses Teammate-1.svg
function OaAvatar({ size = 20 }) {
  return (
    <img
      src={`${B}avatars/Teammate-1.svg`}
      alt="Onboarding AI"
      style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
    />
  );
}

// ─── Left: chat panel ─────────────────────────────────────────────────────────

function SuggestionCard({ s, onAdd }) {
  const [added, setAdded] = useState(false);
  const [open, setOpen] = useState(false);
  const isTeammate = s.type === 'teammate';

  function handleAdd(e) {
    e.stopPropagation();
    setAdded(true);
    onAdd?.(s);
  }

  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 8, background: 'var(--surface)', overflow: 'hidden' }}>

      {/* Collapsed header — always visible */}
      <div
        onClick={() => setOpen(o => !o)}
        style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', cursor: 'pointer', background: open ? 'var(--background-weak)' : 'var(--surface)' }}
        onMouseEnter={e => { if (!open) e.currentTarget.style.background = 'var(--background-weak)'; }}
        onMouseLeave={e => { if (!open) e.currentTarget.style.background = 'var(--surface)'; }}
      >
        {/* Avatar/icon */}
        <div style={{ width: 32, height: 32, borderRadius: isTeammate ? '50%' : 7, background: s.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 11, fontWeight: 700, color: '#fff' }}>
          {isTeammate ? s.initials : s.icon}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.title}</span>
            <span style={{ fontSize: 11, padding: '1px 7px', borderRadius: 100, border: '1px solid var(--border)', color: 'var(--text-weak)', flexShrink: 0 }}>{s.tag}</span>
            {added && (
              <span style={{ fontSize: 11, padding: '1px 7px', borderRadius: 100, background: '#ECFDF5', border: '1px solid #A7F3D0', color: '#10B981', fontWeight: 500, flexShrink: 0 }}>Added</span>
            )}
          </div>
          {!open && (
            <div style={{ fontSize: 12, color: 'var(--text-weak)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {s.summary}
            </div>
          )}
        </div>

        <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor"
          style={{ flexShrink: 0, color: 'var(--text-disabled)', transition: 'transform 0.15s', transform: open ? 'rotate(0deg)' : 'rotate(-90deg)' }}>
          <path d="M9.09 3.93L6 6.52 2.91 3.93a.75.75 0 10-.97 1.15l3.57 3a.75.75 0 00.97 0l3.57-3a.75.75 0 10-.97-1.15z"/>
        </svg>
      </div>

      {/* Expanded detail */}
      {open && (
        <div style={{ padding: '12px', borderTop: '1px solid var(--border)' }}>

          {isTeammate ? (
            /* AI teammate detail */
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p style={{ fontSize: 13, lineHeight: '20px', color: 'var(--text)', margin: 0 }}>{s.description}</p>

              <div>
                <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-disabled)', marginBottom: 6 }}>Handles</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {s.handles.map((h, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                      <div style={{ width: 5, height: 5, borderRadius: '50%', background: s.iconBg, marginTop: 6, flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: 'var(--text-weak)', lineHeight: '20px' }}>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {s.aiTasks && s.aiTasks.length > 0 && (
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10 }}>
                  <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-disabled)', marginBottom: 6 }}>Will take ownership of</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {s.aiTasks.map((t, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 8px', borderRadius: 6, background: 'var(--background-weak)', border: '1px solid var(--border)' }}>
                        <div style={{ width: 12, height: 12, borderRadius: '50%', border: '1.5px solid var(--border-strong)', flexShrink: 0 }} />
                        <span style={{ flex: 1, fontSize: 13, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t}</span>
                        <OaAvatar size={18} />
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-disabled)', marginTop: 6 }}>
                    Already assigned to Onboarding AI — add teammate to enable full monitoring
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* AI rule detail */
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[['When', s.trigger], ['Then', s.action], ['Scope', s.appliesTo]].map(([label, val]) => (
                <div key={label} style={{ display: 'flex', gap: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-disabled)', width: 48, flexShrink: 0, paddingTop: 1 }}>{label}</span>
                  <span style={{ fontSize: 13, color: 'var(--text)', lineHeight: '20px' }}>{val}</span>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={handleAdd}
            disabled={added}
            style={{
              marginTop: 12, height: 30, padding: '0 14px',
              border: added ? '1px solid var(--border)' : 'none',
              borderRadius: 6, fontSize: 13, fontWeight: 500,
              cursor: added ? 'default' : 'pointer',
              background: added ? 'var(--background-weak)' : 'var(--selected-background-strong)',
              color: added ? 'var(--text-weak)' : '#fff',
            }}
          >{added ? 'Added' : (isTeammate ? 'Add teammate' : 'Add rule')}</button>
        </div>
      )}
    </div>
  );
}

function ChatBubble({ msg, onAdd }) {
  const isAi = msg.role === 'ai';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
      {/* Bubble */}
      <div style={{
        background: 'var(--background-medium)',
        borderRadius: 12,
        padding: '12px 14px',
        alignSelf: isAi ? 'flex-start' : 'flex-end',
        width: '100%',
      }}>
        <p style={{ fontSize: 14, lineHeight: '22px', color: 'var(--text)', margin: 0 }}>{msg.text}</p>
        {msg.bullets && (
          <ul style={{ margin: '8px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>
            {msg.bullets.map((b, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: ['#F1BD6C','#8D84E8','#4573D2'][i], flexShrink: 0 }} />
                <span style={{ fontSize: 13, lineHeight: '20px', color: 'var(--text-weak)' }}>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {/* Suggestion cards — outside bubble, full width */}
      {msg.suggestions && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {msg.suggestions.map((s, i) => <SuggestionCard key={i} s={s} onAdd={onAdd} />)}
        </div>
      )}
      {/* Sender row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: isAi ? 'flex-start' : 'flex-end' }}>
        {isAi && <AiAvatar size={32} />}
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>
          {isAi ? 'Asana AI' : 'You'}
        </span>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
      <div style={{ background: 'var(--background-medium)', borderRadius: 12, padding: '14px 16px', display: 'flex', gap: 5, alignItems: 'center', width: '100%' }}>
        {[0,1,2].map(i => (
          <div key={i} style={{
            width: 6, height: 6, borderRadius: '50%', background: 'var(--text-disabled)',
            animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
          }} />
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <AiAvatar size={32} />
        <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>Asana AI</span>
      </div>
    </div>
  );
}

// ─── Right: project preview ───────────────────────────────────────────────────

function SectionBlock({ section, visible, hasAiTeammate, onSelectTask, selectedTaskId }) {
  return (
    <div style={{
      marginBottom: 0,
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(8px)',
      transition: 'opacity 0.4s ease, transform 0.4s ease',
    }}>
      {/* Section header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: section.color, flexShrink: 0 }} />
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)' }}>{section.label}</span>
        <span style={{ fontSize: 11, color: 'var(--text-disabled)', marginLeft: 2 }}>{section.tasks.length}</span>
      </div>
      {/* Tasks */}
      {section.tasks.map((task, i) => {
        const showAi = hasAiTeammate && task.aiAssignable;
        const isSelected = task.id === selectedTaskId;
        return (
          <div
            key={task.id}
            onClick={() => onSelectTask?.(task)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '0 24px', minHeight: 40,
              borderBottom: '1px solid var(--border)',
              background: isSelected ? 'var(--background-medium)' : showAi ? 'rgba(90,143,107,0.06)' : 'var(--surface)',
              opacity: visible ? 1 : 0,
              transition: `opacity 0.3s ease ${i * 0.08}s`,
              cursor: 'pointer',
            }}
            onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = 'var(--background-weak)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = isSelected ? 'var(--background-medium)' : showAi ? 'rgba(90,143,107,0.06)' : 'var(--surface)'; }}
          >
            {/* Task status circle */}
            {showAi ? (
              /* In-progress ring for AI tasks */
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
                <circle cx="7" cy="7" r="6" stroke="#c8dece" strokeWidth="1.5" fill="none" />
                <path d="M7 1 A6 6 0 0 1 13 7" stroke="#5a8f6b" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <circle cx="7" cy="7" r="2" fill="#5a8f6b" />
              </svg>
            ) : (
              <div style={{ width: 14, height: 14, borderRadius: '50%', border: '1.5px solid var(--border-strong)', flexShrink: 0 }} />
            )}
            <span style={{ flex: 1, fontSize: 13, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 }}>{task.name}</span>
            {showAi ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 11, padding: '1px 6px', borderRadius: 4, background: 'rgba(90,143,107,0.12)', color: '#3d7a52', fontWeight: 500, flexShrink: 0 }}>In progress</span>
                <OaAvatar size={20} />
                <span style={{ fontSize: 11, color: 'var(--text-weak)', fontWeight: 500 }}>Onboarding AI</span>
              </div>
            ) : (
              <PersonAvatar name={task.assignee.name} bg={task.assignee.bg} size={20} />
            )}
            <span style={{ fontSize: 11, color: 'var(--text-disabled)', width: 44, textAlign: 'right', flexShrink: 0 }}>{task.dueDate}</span>
          </div>
        );
      })}
    </div>
  );
}

function ProjectPreview({ visibleCount, done, addedTeammates, addedRules, onSelectTask, selectedTaskId }) {
  const totalTasks = VENDOR_SECTIONS.reduce((a, s) => a + s.tasks.length, 0);
  // AI tasks auto-assigned on creation; adding the teammate card adds monitoring capabilities
  const hasAiTeammate = done || addedTeammates.length > 0;
  const hasRules = addedRules.length > 0;

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--background-weak)', borderLeft: '1px solid var(--border)', overflow: 'hidden' }}>
      {/* Project header */}
      <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid var(--border)', background: 'var(--surface)', flexShrink: 0 }}>
        <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>{VENDOR_PROJECT_NAME}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', rowGap: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--text-weak)' }}>From TICKET-101</span>
          {visibleCount > 0 && !done && (
            <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 100, background: '#ECFDF5', border: '1px solid #A7F3D0', color: '#10B981', fontWeight: 500 }}>
              {Math.min(visibleCount, VENDOR_SECTIONS.length)} of {VENDOR_SECTIONS.length} sections
            </span>
          )}
          {done && (
            <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 100, background: '#ECFDF5', border: '1px solid #A7F3D0', color: '#10B981', fontWeight: 500 }}>
              {totalTasks} tasks ready
            </span>
          )}
          {/* AI teammate avatar in members row */}
          {hasAiTeammate && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 4, padding: '2px 8px', borderRadius: 100, background: 'rgba(90,143,107,0.08)', border: '1px solid rgba(90,143,107,0.25)' }}>
              <OaAvatar size={16} />
              <span style={{ fontSize: 11, color: '#5a8f6b', fontWeight: 500 }}>Onboarding AI</span>
            </div>
          )}
        </div>

        {/* Rules shelf — appears when rules are added */}
        {hasRules && (
          <div style={{
            marginTop: 10,
            display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap',
            opacity: hasRules ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}>
            <span style={{ fontSize: 11, color: 'var(--text-disabled)', fontWeight: 500 }}>Rules</span>
            {addedRules.map((r, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '3px 8px', borderRadius: 100,
                background: r.iconBg + '18', border: `1px solid ${r.iconBg}44`,
              }}>
                <span style={{ fontSize: 11 }}>{r.icon}</span>
                <span style={{ fontSize: 11, color: r.iconBg, fontWeight: 500 }}>{r.title}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Column headers */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 24px', borderBottom: '1px solid var(--border)', background: 'var(--background-weak)', flexShrink: 0 }}>
        <div style={{ width: 14, flexShrink: 0 }} />
        <span style={{ flex: 1, fontSize: 11, color: 'var(--text-disabled)', fontWeight: 500 }}>Task name</span>
        <span style={{ fontSize: 11, color: 'var(--text-disabled)', fontWeight: 500 }}>Assignee</span>
        <span style={{ fontSize: 11, color: 'var(--text-disabled)', fontWeight: 500, width: 44, textAlign: 'right' }}>Due</span>
      </div>

      {/* Sections */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {visibleCount === 0 && (
          <div style={{ padding: '48px 24px', textAlign: 'center' }}>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 12 }}>
              {[0,1,2].map(i => (
                <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--border-strong)', animation: `pulse 1.5s ease-in-out ${i * 0.3}s infinite` }} />
              ))}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-disabled)' }}>Building project structure…</div>
          </div>
        )}
        {VENDOR_SECTIONS.map((s, i) => (
          <SectionBlock key={s.id} section={s} visible={visibleCount > i} hasAiTeammate={hasAiTeammate} onSelectTask={onSelectTask} selectedTaskId={selectedTaskId} />
        ))}
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function ConvertToProjectPanel({ ticket, onClose, onLaunched }) {
  const navigate  = useNavigate();
  const [messages, setMessages]           = useState([]);
  const [typing, setTyping]               = useState(true);
  const [visibleCount, setVisibleCount]   = useState(0);
  const [done, setDone]                   = useState(false);
  const [input, setInput]                 = useState('');
  const [replyIdx, setReplyIdx]           = useState(0);
  const [addedTeammates, setAddedTeammates] = useState([]);
  const [addedRules, setAddedRules]         = useState([]);
  const [selectedTask, setSelectedTask]     = useState(null);
  const chatEndRef = useRef(null);

  const hasAiTeammate = done || addedTeammates.length > 0;
  const resolvedTask = selectedTask && hasAiTeammate && selectedTask.aiAssignable
    ? { ...selectedTask, assignee: { name: 'Onboarding AI', bg: '#5a8f6b' } }
    : selectedTask;

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  // Boot sequence
  useEffect(() => {
    const t1 = setTimeout(() => {
      setMessages([INITIAL_MSG]);
      setTyping(false);
    }, 1100);

    const t2 = setTimeout(() => setVisibleCount(1), 2200);
    const t3 = setTimeout(() => setVisibleCount(2), 3500);
    const t4 = setTimeout(() => setVisibleCount(3), 4700);
    const t5 = setTimeout(() => setTyping(true), 5400);
    const t6 = setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, DONE_MSG]);
      setDone(true);
    }, 6500);
    const t7 = setTimeout(() => setTyping(true), 7400);
    const t8 = setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, SUGGESTIONS_MSG]);
    }, 8600);

    return () => [t1,t2,t3,t4,t5,t6,t7,t8].forEach(clearTimeout);
  }, []);

  function handleAdd(s) {
    if (s.type === 'teammate') {
      setAddedTeammates(prev => [...prev, s]);
    } else {
      setAddedRules(prev => [...prev, s]);
    }
  }

  function handleSend() {
    const text = input.trim();
    if (!text) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { role: 'ai', text: FALLBACK_REPLIES[replyIdx % FALLBACK_REPLIES.length] }]);
      setReplyIdx(i => i + 1);
    }, 1000);
  }

  function handleGoToProject() {
    onLaunched?.();
    onClose?.();
    navigate('/projects/vendor-onboarding?draft=1');
  }

  return (
    <>
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-5px); opacity: 1; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.3); }
        }
      `}</style>
      <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', flexDirection: 'column', background: 'var(--surface)' }}>

        {/* Top bar */}
        <div style={{ height: 52, flexShrink: 0, borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12, padding: '0 20px' }}>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-weak)', display: 'flex', alignItems: 'center', gap: 6, padding: '4px 8px', borderRadius: 6, fontSize: 13 }}>
            <svg viewBox="0 0 14 10" width="14" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M13 5H1M5 1L1 5l4 4"/></svg>
            Back
          </button>
          <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>Convert to project</span>
        </div>

        {/* Body: chat + project preview */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>

          {/* Left: chat */}
          <div style={{ width: 380, flexShrink: 0, display: 'flex', flexDirection: 'column', borderRight: '1px solid var(--border)' }}>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '24px 20px 8px' }}>
              {messages.map((m, i) => <ChatBubble key={i} msg={m} onAdd={handleAdd} />)}
              {typing && <TypingIndicator />}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div style={{ padding: '8px 16px 12px', borderTop: '1px solid var(--border)', display: 'flex', gap: 8, alignItems: 'flex-end', flexShrink: 0 }}>
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder="Adjust the project structure…"
                rows={2}
                style={{
                  flex: 1, border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px',
                  fontSize: 14, color: 'var(--text)', background: 'var(--background-weak)',
                  outline: 'none', resize: 'none', lineHeight: '22px', fontFamily: 'inherit',
                }}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                style={{
                  width: 32, height: 32, border: 'none', borderRadius: 8, flexShrink: 0,
                  background: input.trim() ? 'var(--selected-background-strong)' : 'var(--border)',
                  color: '#fff', cursor: input.trim() ? 'pointer' : 'default',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 10V2M2 6l4-4 4 4"/>
                </svg>
              </button>
            </div>

            {/* Go to project — appears when done */}
            <div style={{
              padding: '0 16px 16px', flexShrink: 0,
              opacity: done ? 1 : 0,
              transition: 'opacity 0.3s ease',
              pointerEvents: done ? 'auto' : 'none',
            }}>
              <button
                onClick={handleGoToProject}
                style={{
                  width: '100%', height: 36, border: 'none', borderRadius: 6,
                  fontSize: 14, fontWeight: 500,
                  background: 'var(--selected-background-strong)', color: '#fff',
                  cursor: 'pointer',
                }}
              >
                Go to project
              </button>
            </div>
          </div>

          {/* Right: project preview */}
          <ProjectPreview
            visibleCount={visibleCount}
            done={done}
            addedTeammates={addedTeammates}
            addedRules={addedRules}
            onSelectTask={setSelectedTask}
            selectedTaskId={selectedTask?.id}
          />

          {/* Task detail panel */}
          <RightPanelOverlay open={!!selectedTask} onClose={() => setSelectedTask(null)} width="min(620px, 65%)" noScrim>
            {resolvedTask && (
              <BasicTaskView
                key={resolvedTask.id}
                task={resolvedTask}
                onClose={() => setSelectedTask(null)}
                projectName="Acme Corp — Vendor Onboarding"
              />
            )}
          </RightPanelOverlay>
        </div>
      </div>
    </>
  );
}
