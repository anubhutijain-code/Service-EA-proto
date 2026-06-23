// ─── Playbook flows ──────────────────────────────────────────────────────────
// Three full workflows. Each runs a fixed flow; the customer configures the
// customer-facing steps (tune, not add/reorder). Intake / ticket creation /
// classification happen on the backend and are NOT shown in the UI at all.
// Identity verification and the license check are skinny inline steps (no units).

export const CANONICAL_STEPS = [
  { key: 'intake',      label: 'Intake',          backend: true },
  { key: 'create',      label: 'Ticket creation', backend: true },
  { key: 'classify',    label: 'Classification',  backend: true },
  { key: 'identity',    label: 'Identity' },
  { key: 'eligibility', label: 'Eligibility' },
  { key: 'path',        label: 'Approval' }, // branch node
  { key: 'execution',   label: 'Fulfillment' },
  { key: 'closure',     label: 'Notify & close' },
];

// Only the visible (non-backend) steps are ever rendered.
export function visibleSteps() {
  return CANONICAL_STEPS.filter(s => !s.backend);
}

// Per-step customization options (what the customer can change).
export const CUSTOMIZATION_SCHEMA = [
  { stepKey: 'identity',  id: 'idp',       label: 'Access system', type: 'select',
    choices: ['Okta', 'Entra ID', 'Google Workspace'], default: 'Okta' },
  { stepKey: 'path',      id: 'approval',  label: 'Require approval',  type: 'toggle', default: false,
    hint: 'On → a person approves before anything happens. Off → handled automatically.' },
  { stepKey: 'path',      id: 'approver',  label: 'Approver',          type: 'select',
    choices: ['Manager', 'Team lead', 'Named approver'], default: 'Manager', showIf: c => c.path.approval },
  { stepKey: 'closure',   id: 'notifyVia', label: 'Notify requester via', type: 'select',
    choices: ['Original channel', 'Email', 'Slack'], default: 'Original channel' },
];

export function buildConfig(flow) {
  const cfg = {};
  for (const opt of CUSTOMIZATION_SCHEMA) {
    cfg[opt.stepKey] = cfg[opt.stepKey] || {};
    const override = flow?.defaults?.[opt.stepKey]?.[opt.id];
    cfg[opt.stepKey][opt.id] = override !== undefined
      ? override
      : Array.isArray(opt.default) ? [...opt.default] : opt.default;
  }
  return cfg;
}

// Branch logic at the Path selection step.
export function resolvePath(config, signals = {}) {
  if (signals.identityFails || signals.policyException) return 'escalation'; // Path C
  if (config.path.approval) return 'approval';                              // Path B
  return 'auto';                                                            // Path A
}

export const PATH_LABEL = { auto: 'Auto-resolved', approval: 'Sent for approval', escalation: 'Handed to a human' };

// ─── Generic step copy (fallback) ────────────────────────────────────────────
// Each field may be a string, a function(ctx) => string, or a {auto|approval|escalation}
// map. ctx = { config, signals, path, title }.

const STEP_META = {
  identity: {
    who: 'Identity agent',
    integration: 'Workday',
    whatHappens: ctx => ctx.signals.identityFails
      ? 'We couldn’t match the requester to an active employee in Workday — handing to a person.'
      : 'Look up the requester in Workday — their role, department, manager, and the access their role allows.',
  },
  eligibility: {
    who: 'Eligibility agent',
    integration: ctx => ctx.config.identity.idp,
    whatHappens: ctx => ctx.signals.identityFails
      ? 'We couldn’t verify who’s asking — handing to a person.'
      : 'Check the access system for availability.',
  },
  path: {
    who: 'Asana Service workflow',
    integration: 'Asana Service',
    whatHappens: ctx => ({
      auto: 'Everything checks out and no approval is required — handling it automatically.',
      approval: `Your policy needs a sign-off — sent to the ${ctx.config.path.approver.toLowerCase()} and waiting on a response.`,
      escalation: 'Something needs a person to look — handing this to a teammate with the full context.',
    }[ctx.path]),
  },
  execution: {
    who: 'Provisioning Service agent',
    integration: ctx => `${ctx.config.identity.idp} (MCP)`,
    whatHappens: ctx => ({
      auto: `Agent acts through ${ctx.config.identity.idp} to complete the requested access. Action logged.`,
      approval: `After approval, the agent acts through ${ctx.config.identity.idp} to complete the requested access. Logged with requester, approver, and timestamp.`,
      escalation: 'A teammateacts on the pre-assembled context and logs the action.',
    }[ctx.path]),
  },
  closure: {
    who: 'Communication service agent',
    integration: ctx => ctx.config.closure.notifyVia === 'Original channel' ? 'Slack' : ctx.config.closure.notifyVia,
    whatHappens: ctx => ctx.path === 'escalation'
      ? 'A teammatesends a resolution summary to the requester and closes the ticket.'
      : 'Requester notified of the outcome on the original channel. Ticket closed.',
  },
};

// ─── The three workflows ─────────────────────────────────────────────────────

export const PLAYBOOK_FLOWS = {
  // Access / License Provisioning → defaults to Path B (approval required)
  uc2: {
    eligibilityLabel: 'License check',
    defaults: {
      path: { approval: true, approver: 'Manager' },
      identity: { idp: 'Okta' }, closure: { notifyVia: 'Slack' },
    },
    steps: {
      identity: {
        integration: 'Workday',
        whatHappens: ctx => ctx.signals.identityFails
          ? 'We couldn’t match the requester to an active employee in Workday — handing to a person.'
          : 'Requester looked up in Workday — role = Designer, dept = Product, manager = Jane. Their role allows Editor access (not Admin).',
      },
      eligibility: {
        integration: 'Okta',
        whatHappens: ctx => ctx.signals.identityFails
          ? 'We couldn’t verify who’s asking — handing to a person.'
          : 'Found an available Figma Editor seat in Okta, and no duplicate request.',
      },
      path: {
        whatHappens: ctx => ({
          auto: 'No approval needed — provisioning now.',
          approval: `Provisioning a paid app needs manager sign-off — sent to ${ctx.config.path.approver === 'Manager' ? 'Jane' : 'the ' + ctx.config.path.approver.toLowerCase()} with the request and the recommended access (Editor).`,
          escalation: 'Handed to a teammate with the requester’s full context.',
        }[ctx.path]),
      },
      execution: {
        who: 'Provisioning Service agent', integration: 'Okta (MCP)',
        whatHappens: ctx => ({
          auto: 'Provisioning agent adds the user to the Figma-Editors Okta group. Seat provisioned and logged.',
          approval: 'Jane approves. Provisioning agent adds the user to the Figma-Editors Okta group. Seat provisioned. Logged: requester, permission level, approver, timestamp.',
          escalation: 'A teammateprovisions access from the pre-assembled context and logs the action.',
        }[ctx.path]),
      },
      closure: {
        integration: 'Slack',
        whatHappens: ctx => ctx.path === 'escalation'
          ? 'A teammatesends a resolution summary to the requester and closes the ticket.'
          : 'Slack message to requester: “Figma Editor access granted. Log in at figma.com.” Ticket closed.',
      },
    },
  },

  // Password Reset & Account Recovery → defaults to Path A (auto-resolve)
  uc4: {
    eligibilityLabel: 'Recovery eligibility',
    accessLabel: 'Directory',
    defaults: {
      path: { approval: false, approver: 'Manager' },
      identity: { idp: 'Okta' }, closure: { notifyVia: 'Slack' },
    },
    steps: {
      identity: {
        integration: 'Workday · Okta',
        whatHappens: ctx => ctx.signals.identityFails
          ? 'We couldn’t match the requester to an active employee — handing to a person.'
          : 'Requester confirmed as an active employee in Workday and matched to their Okta account.',
      },
      eligibility: {
        integration: 'Okta',
        whatHappens: ctx => ctx.signals.identityFails
          ? 'We couldn’t verify who’s asking — handing to a person.'
          : 'Lockout type = wrong password (5 failed attempts). No MFA, device-trust, or SSO issue — safe for a standard reset.',
      },
      path: {
        whatHappens: ctx => ({
          auto: 'Password resets are handled automatically — no approval needed.',
          approval: `Approval is required — sent to the ${ctx.config.path.approver.toLowerCase()}.`,
          escalation: 'Handed to a teammate with the requester’s full context.',
        }[ctx.path]),
      },
      execution: {
        who: 'Account recovery agent', integration: 'Okta (MCP)',
        whatHappens: ctx => ({
          auto: 'Okta API called: force password reset; temporary credential sent to the verified recovery email on file. Action logged.',
          approval: 'After approval, Okta API forces a password reset and sends a temporary credential to the recovery email on file. Logged.',
          escalation: 'A teammateverifies and performs the reset from the assembled context.',
        }[ctx.path]),
      },
      closure: {
        integration: 'Slack',
        whatHappens: ctx => ctx.path === 'escalation'
          ? 'A teammatesends a resolution summary and closes the ticket.'
          : 'Slack reply to requester: “Password reset sent to [email on file]. Check your inbox.” Ticket closed.',
      },
    },
  },

  // Onboarding & Offboarding → event-triggered, parallel execution, defaults to Path B
  uc5: {
    eligibilityLabel: 'License check',
    defaults: {
      path: { approval: true, approver: 'Manager' },
      identity: { idp: 'Okta' }, closure: { notifyVia: 'Slack' },
    },
    steps: {
      identity: { integration: 'Workday', whatHappens: 'New hire looked up in Workday — role, department, manager, cost center, and starter app set.' },
      eligibility: { integration: 'Okta · Microsoft 365', whatHappens: 'Confirms a seat is available for each starter app.' },
      path: {
        whatHappens: ctx => ({
          auto: 'Standard day-one access is handled automatically — provisioning now.',
          approval: `Anything beyond standard access needs manager sign-off — sent to the ${ctx.config.path.approver.toLowerCase()}.`,
          escalation: 'Couldn’t verify the new hire — handing the checklist to a teammate.',
        }[ctx.path]),
      },
      execution: {
        who: 'Provisioning agent', integration: 'Okta · M365 · Jamf/Intune (MCP)',
        whatHappens: ctx => ({
          auto: 'In parallel: provision birthright access (Okta groups, M365 license, Slack) and assign a device (Jamf/Intune) for day one. All actions logged.',
          approval: 'After approval, provision birthright + approved apps in parallel and assign a device. All actions logged.',
          escalation: 'A teammateruns the onboarding checklist from the assembled context.',
        }[ctx.path]),
      },
      closure: {
        who: 'Communication agent', integration: 'Slack · Email',
        whatHappens: ctx => ctx.path === 'escalation'
          ? 'A teammateconfirms completion to the new hire and manager.'
          : 'Welcome message + day-one checklist sent to the new hire; manager notified. Ticket closed.',
      },
    },
  },
};

// Resolve a single step's display copy for a given context.
export function resolveStep(flow, key, ctx) {
  const meta = { ...STEP_META[key], ...((flow.steps && flow.steps[key]) || {}) };
  const pick = v => {
    if (typeof v === 'function') return v(ctx);
    if (v && typeof v === 'object' && !Array.isArray(v)) return v[ctx.path] ?? v.default;
    return v;
  };
  return {
    key,
    label: CANONICAL_STEPS.find(s => s.key === key)?.label,
    who: pick(meta.who),
    integration: pick(meta.integration),
    whatHappens: pick(meta.whatHappens),
  };
}

// ─── Customer experience scripts (the requester-facing chat) ─────────────────
// Returns { header, brand, beats }. Each beat has `at` = the completed-step count
// at which it should appear, so the chat animates in sync with the flow steps.

export function customerExperience(flow, path) {
  if (flow.id === 'uc2') {
    const beats = [
      { at: 0, kind: 'msg', who: 'user', name: 'Nina Okafor', time: '8:22 AM', text: 'Hi, I need access to Figma for my new role on the design systems team.' },
      { at: 1, kind: 'msg', who: 'ai', name: 'Service AI', time: '8:22 AM', text: 'I can help with that. Let me verify your details and get this set up for you.' },
      { at: 2, kind: 'card', title: 'Figma Access Request', app: 'Figma', rows: [['App', 'Figma'], ['Access level', 'Editor'], ['Requested by', 'Nina Okafor']] },
    ];
    if (path === 'approval') {
      beats.push({ at: 3, kind: 'msg', who: 'ai', name: 'Service AI', text: 'This needs sign-off from your manager, Jane. I’ve sent her the request.' });
      beats.push({ at: 4, kind: 'status', ok: true, text: 'Approved by Jane Park', time: '2m' });
      beats.push({ at: 5, kind: 'status', ok: true, text: 'Figma Editor license assigned', time: '4m 12s' });
    } else if (path === 'escalation') {
      beats.push({ at: 3, kind: 'msg', who: 'ai', name: 'Service AI', text: 'I’ve logged this as WI-380 — a member of the IT team will follow up with you shortly.' });
    } else {
      beats.push({ at: 4, kind: 'status', ok: true, text: 'Figma Editor license assigned', time: '1m 03s' });
      beats.push({ at: 5, kind: 'msg', who: 'ai', name: 'Service AI', text: 'You’re all set — Figma Editor access is ready. Log in at figma.com.' });
    }
    return { header: 'WI-380 · Access request: Figma license for Nina Okafor', brand: 'Acme.co', beats };
  }

  if (flow.id === 'uc4') {
    const beats = [
      { at: 0, kind: 'msg', who: 'user', name: 'Marcus Hale', time: '9:14 AM', text: 'I’m locked out of Okta — can’t get into anything.' },
      { at: 1, kind: 'msg', who: 'ai', name: 'Service AI', text: 'Let me verify it’s you and reset that right away.' },
    ];
    if (path === 'escalation') {
      beats.push({ at: 3, kind: 'msg', who: 'ai', name: 'Service AI', text: 'I couldn’t verify your identity automatically — I’ve routed this to an IT teammate who will reach out.' });
    } else {
      beats.push({ at: 3, kind: 'card', title: 'Okta password reset', app: 'Okta', rows: [['Action', 'Force reset'], ['Sent to', 'recovery email on file']] });
      beats.push({ at: 5, kind: 'status', ok: true, text: 'Reset link sent — check your inbox', time: '48s' });
    }
    return { header: 'WI-381 · Account recovery: Okta lockout', brand: 'Acme.co', beats };
  }

  if (flow.id === 'uc5') {
    const beats = [
      { at: 0, kind: 'msg', who: 'ai', name: 'Service AI', time: 'Mon 8:00 AM', text: 'Welcome to Acme, Priya! I’m setting up your day-one access now.' },
      { at: 2, kind: 'card', title: 'Day-one access', app: 'Onboarding', rows: [['Role', 'Product Designer'], ['Apps', 'Okta · M365 · Slack · Figma'], ['Device', 'MacBook Pro (shipping)']] },
    ];
    if (path === 'escalation') {
      beats.push({ at: 3, kind: 'msg', who: 'ai', name: 'Service AI', text: 'A few items need a manager’s confirmation — IT will finish your setup and follow up.' });
    } else {
      beats.push({ at: 5, kind: 'status', ok: true, text: '6 apps provisioned · laptop shipped', time: 'Day 1' });
      beats.push({ at: 5, kind: 'msg', who: 'ai', name: 'Service AI', text: 'You’re all set for day one — your checklist is in your inbox.' });
    }
    return { header: 'Welcome to Acme · onboarding for Priya Shah', brand: 'Acme.co', beats };
  }

  return {
    header: flow.title, brand: 'Acme.co',
    beats: [{ at: 0, kind: 'msg', who: 'user', name: 'Employee', text: 'I need help with a request.' }],
  };
}

// Get a flow for a playbook card id.
export function getFlow(id, workflow) {
  const base = PLAYBOOK_FLOWS[id] || {};
  return {
    id,
    title: workflow?.title || 'Playbook',
    subtitle: workflow?.subtitle,
    domain: workflow?.domain,
    systems: workflow?.systems || [],
    eligibilityLabel: base.eligibilityLabel || 'Eligibility',
    accessLabel: base.accessLabel || 'Access system',
    defaults: base.defaults || {},
    steps: base.steps || {},
  };
}
