import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import SubtleIconButton from '../ui/primitives/subtle_icon_button/subtle_icon_button';
import { StatusChip, Button } from '../ui';
import Pill from './Pill';
import styles from './_suggestions_ea_view.module.scss';
import writeIcon from '../../assets/icons/write.svg';
import iterateIcon from '../../assets/icons/iterate.svg';
import ticketHIcon from '../../assets/icons/TicketHorizontalIcon (16px).svg';
import closePaneIcon from '../../assets/icons/closepane.svg';

// ── Icons ──────────────────────────────────────────────────────────────────────

function PortfolioMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor"
      strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 4.5a1 1 0 0 1 1-1h2.3l.9-1H8a1 1 0 0 1 1 1V8.5a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4.5Z" />
    </svg>
  );
}

function BookMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor"
      strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 10.5V2M2 1.5h3a1 1 0 0 1 1 1v8a2 2 0 0 0-2-.5H2a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5Z" />
      <path d="M10 1.5H7a1 1 0 0 0-1 1v8a2 2 0 0 1 2-.5h2a.5.5 0 0 0 .5-.5V2a.5.5 0 0 0-.5-.5Z" />
    </svg>
  );
}

function PencilMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor"
      strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8.5 1.5L10.5 3.5L3.5 10.5H1.5V8.5L8.5 1.5Z" />
    </svg>
  );
}

function IterateMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor"
      strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.5 2.5A4 4 0 0 0 2.5 6" />
      <path d="M2.5 9.5A4 4 0 0 0 9.5 6" />
      <polyline points="9.5,1 9.5,3.5 7,3.5" />
      <polyline points="2.5,11 2.5,8.5 5,8.5" />
    </svg>
  );
}

function ThumbsUpIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 7.5V2.5a1 1 0 0 1 1-1h.3L9 6v7H3.5A1.5 1.5 0 0 1 2 11.5V9A1.5 1.5 0 0 1 3.5 7.5H5Z" />
      <path d="M9 6h3A1.5 1.5 0 0 1 13.5 7.5l-1 5.5H9" />
    </svg>
  );
}

function ThumbsDownIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 8.5V13.5a1 1 0 0 1-1 1h-.3L7 10V3h5.5A1.5 1.5 0 0 1 14 4.5V7A1.5 1.5 0 0 1 12.5 8.5H11Z" />
      <path d="M7 10H4A1.5 1.5 0 0 1 2.5 8.5l1-5.5H7" />
    </svg>
  );
}

function ArchiveIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="1.5" y="2" width="13" height="3" rx="1" />
      <path d="M2.5 5v7.5A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V5" />
      <path d="M6.5 8.5h3" />
    </svg>
  );
}

function PaneForwardIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 3L11 8L6 13" />
    </svg>
  );
}

function TicketStubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 5.5A1.5 1.5 0 0 1 2.5 4h11A1.5 1.5 0 0 1 15 5.5v1a1.5 1.5 0 0 0 0 3V11.5A1.5 1.5 0 0 1 13.5 13h-11A1.5 1.5 0 0 1 1 11.5v-1a1.5 1.5 0 0 0 0-3v-1Z" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="5" width="9" height="9" rx="1.5" />
      <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2H3.5A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13.5 6A6 6 0 1 0 12 11.5" />
      <polyline points="13.5,2.5 13.5,6 10,6" />
    </svg>
  );
}

function CompleteIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M7.99951 0.00354004C3.58851 0.00354004 -0.000488281 3.55754 -0.000488281 7.96854C-0.000488281 12.3795 3.58851 15.9685 7.99951 15.9685C12.4105 15.9685 15.9995 12.3795 15.9995 7.96854C15.9995 3.55754 12.4105 0.00354004 7.99951 0.00354004ZM7.99951 14.9685C4.13951 14.9685 0.999512 11.8285 0.999512 7.96854C0.999512 4.10854 4.13951 0.96854 7.99951 0.96854C11.8595 0.96854 14.9995 4.10854 14.9995 7.96854C14.9995 11.8285 11.8595 14.9685 7.99951 14.9685ZM11.35 5.72354C11.4444 5.81649 11.498 5.94309 11.4992 6.07555C11.5003 6.20801 11.4488 6.3355 11.356 6.43004L6.75251 11.106C6.70594 11.1533 6.65045 11.1908 6.58924 11.2164C6.52804 11.2421 6.46236 11.2552 6.39601 11.2552C6.32967 11.2552 6.26398 11.2421 6.20278 11.2164C6.14158 11.1908 6.08608 11.1533 6.03951 11.106L4.14301 9.17904C4.09698 9.13222 4.06063 9.0768 4.03602 9.01593C4.01141 8.95507 3.99903 8.88995 3.99959 8.8243C4.00014 8.75865 4.01363 8.69375 4.03927 8.63331C4.0649 8.57287 4.1022 8.51807 4.14901 8.47204C4.19583 8.42601 4.25125 8.38966 4.31212 8.36505C4.37299 8.34044 4.4381 8.32806 4.50375 8.32862C4.56941 8.32917 4.6343 8.34266 4.69474 8.36829C4.75519 8.39393 4.80998 8.43122 4.85601 8.47804L6.39601 10.043L10.643 5.72904C10.736 5.6345 10.8627 5.58076 10.9953 5.57964C11.1279 5.57851 11.2555 5.6306 11.35 5.72354Z" fill="currentColor"/>
    </svg>
  );
}

function DismissIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M7.98 0C10.125 0 12.1353 0.82996 13.6353 2.33496C15.1602 3.83493 16 5.85005 16 8C16 10.15 15.1602 12.16 13.6353 13.665C12.1353 15.17 10.125 16 7.98 16C5.835 16 3.82518 15.17 2.3252 13.665C0.825195 12.165 0 10.15 0 8C3.1227e-05 5.85005 0.825225 3.83493 2.3252 2.33496C3.82516 0.830075 5.8351 2.07869e-05 7.98 0ZM7.98 1C6.10505 1.00002 4.34513 1.72512 3.03516 3.04004C1.72519 4.35501 1.00003 6.11505 1 8C1 9.885 1.72518 11.645 3.03516 12.96C4.34514 14.275 6.1 15 7.98 15C9.86 15 11.6152 14.275 12.9302 12.96C14.2651 11.64 15 9.88495 15 8C15 6.11505 14.2651 4.35501 12.9302 3.04004C11.6152 1.72504 9.855 1 7.98 1ZM9.7202 5.2202C10.0102 4.92525 10.4853 4.92523 10.7802 5.2202C11.0751 5.5102 11.0752 5.9853 10.7802 6.28025L9.06005 8L10.7802 9.7202C11.0751 10.0102 11.0752 10.4853 10.7802 10.7802C10.6352 10.9252 10.44 11 10.25 11C10.0601 11 9.8652 10.9251 9.7202 10.7802L8 9.06005L6.28025 10.7802C6.13525 10.9252 5.94 11 5.75 11C5.5601 11 5.3652 10.9251 5.2202 10.7802C4.92522 10.4902 4.92522 10.0152 5.2202 9.7202L6.93995 8L5.2202 6.28025C4.92522 5.99025 4.92522 5.5152 5.2202 5.2202C5.5102 4.92525 5.9853 4.92523 6.28025 5.2202L8 6.93995L9.7202 5.2202Z" fill="currentColor"/>
    </svg>
  );
}

function CardActionIcon({ type }) {
  return (
    <img
      src={type === 'edit' ? iterateIcon : writeIcon}
      width={16}
      height={16}
      alt=""
    />
  );
}

// ── Font helpers ───────────────────────────────────────────────────────────────

const SFT = '"SF Pro Text", -apple-system, BlinkMacSystemFont, sans-serif';
const SFD = '"SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif';
const SFM = '"SF Mono", ui-monospace, monospace';

// ── Mock data ──────────────────────────────────────────────────────────────────

const SUGGESTIONS = [
  {
    id: 1,
    topic: 'IT-policies',
    topicType: 'project',
    actionType: 'draft',
    title: 'New article on setting up MFA on a new device after hardware replacement',
    sourceTickets: ['IT-001', 'IT-003', 'IT-004', 'HR-223'],
    moreCount: 8,
    confidence: 98,
    description: 'Users who receive a new device after hardware replacement frequently open tickets because they cannot find instructions for re-enrolling their MFA factor. No article currently covers this scenario end-to-end.',
    suggestedContent: `# Setting Up MFA on a New Device After Hardware Replacement

If you've received a replacement device or your hardware has been reset, follow these steps to re-enroll your multi-factor authentication (MFA).

## Before You Begin
- Have your current phone or backup verification codes available.
- If you've lost access to your previous MFA device, contact IT Support before starting.

## Steps

1. Open the Okta portal at acme.okta.com and sign in with your password.
2. Navigate to your account settings → Security → Extra Verification.
3. Click Set up or Re-enroll next to your authenticator app.
4. Scan the QR code displayed on screen with your authenticator app (Okta Verify or Google Authenticator).
5. Enter a test code from your app to confirm enrollment.

## After Enrollment
Your new device is now registered. Your previous device will be automatically de-authorized within 24 hours.

## Need Help?
If you're unable to complete enrollment, submit a ticket via the IT portal or reach out in #it-help on Slack.`,
    targetProjectId: 'it-kb',
    tickets: [
      { id: 'TICKET-44', title: 'TICKET-44: Software blocked', queue: 'IT Ops - T1', status: 'Resolved', quote: 'To re-enroll MFA on your new device, go to acme.okta.com → account settings → Security → Extra Verification, then click Re-enroll next to your authenticator app and scan the QR code. Your old device will be de-authorized within 24 hours.' },
      { id: 'TICKET-29', title: 'TICKET-29: Admin install request', queue: 'IT Ops - T1', status: 'Resolved', quote: 'After a wipe or reimaging, you\'ll need to manually re-enroll your MFA factor. Sign into acme.okta.com with your password, go to Security → Extra Verification, and set up your authenticator app again from scratch.' },
    ],
  },
  {
    id: 2,
    topic: 'Bedrock 403s',
    topicType: 'article',
    actionType: 'edit',
    title: 'Update npm registry snippet to use --location=global',
    sourceTickets: ['IT-028', 'IT-031', 'IT-039'],
    moreCount: 0,
    confidence: 91,
    description: 'The current article uses the deprecated -g flag for global npm installs. On Node 18+ with strict package managers in monorepo setups, this silently fails. Three recent tickets referenced the same outdated step.',
    originalContent: `## Installing Global npm Packages

To install a package globally so it's available system-wide, use the \`-g\` flag:

  npm install -g <package-name>

**Example:**

  npm install -g typescript
  npm install -g eslint

Note: you may need to prefix the command with \`sudo\` on some systems.`,
    suggestedContent: `## Installing Global npm Packages

As of npm v9+, use the explicit \`--location=global\` flag instead of the shorthand \`-g\` to install packages globally. The shorthand can behave unexpectedly in monorepo and workspace environments.

**Recommended command:**

  npm install --location=global <package-name>

**Example:**

  npm install --location=global typescript
  npm install --location=global eslint

### Why --location=global?

The \`-g\` flag was deprecated in npm v9 and may resolve to a local workspace root in some configurations. Using \`--location=global\` ensures the package is installed to your global node_modules path regardless of your current working directory.

### Note on Node Version Managers

If you use nvm or fnm to manage Node.js versions, global packages are scoped to the active Node version. You will need to reinstall global packages after switching versions.`,
    linkedArticle: { projectId: 'eng-kb', articleId: 'eng-001' },
    tickets: [
      { id: 'TICKET-028', title: 'TICKET-028: npm install failing', queue: 'IT Ops - T1', status: 'Resolved', quote: 'The `-g` flag was deprecated in npm v9 and behaves inconsistently in monorepo setups. Use `npm install --location=global <package>` instead — this explicitly targets your global node_modules regardless of your working directory.' },
      { id: 'TICKET-031', title: 'TICKET-031: Node.js setup error', queue: 'IT Ops - T1', status: 'Resolved', quote: 'Since Node 18, you should replace `-g` with `--location=global` for global installs. So: `npm install --location=global eslint`. If you use nvm, remember global packages are scoped per Node version.' },
    ],
  },
  {
    id: 3,
    topic: 'VPN Setup',
    topicType: 'article',
    actionType: 'edit',
    title: "VPN article doesn't cover the split-tunnel configuration",
    sourceTickets: ['IT-012', 'IT-017', 'IT-021', 'IT-025'],
    moreCount: 1,
    confidence: 87,
    description: 'The VPN Setup guide only describes full-tunnel mode. Engineering team members regularly need split-tunnel to route internal traffic through VPN while keeping external traffic direct.',
    originalContent: `## VPN Configuration

To connect to the Acme Corp VPN, download the Acme VPN client from the IT portal at it.acme.com/downloads.

### Connecting

1. Open the Acme VPN client and click Connect.
2. Enter your Okta credentials when prompted.
3. Complete MFA to finish authentication.

Once connected, all network traffic is routed through the corporate VPN (full-tunnel mode). Disconnect when finished to restore direct internet access.

### Troubleshooting

If you cannot connect, ensure you are not already connected to another VPN. Submit a ticket to IT if the issue persists.`,
    suggestedContent: `## Split-Tunnel VPN Configuration

Split-tunnel mode allows your device to route only internal Acme Corp traffic through the VPN while keeping external internet traffic on your local network. This is recommended for engineers who need reliable performance when accessing both internal tools and external services simultaneously.

### When to Use Split-Tunnel

- You experience slow connection speeds while on full-tunnel VPN
- You need to use video conferencing or streaming services alongside internal tools
- Your manager or IT contact has approved split-tunnel for your role

### Requesting Split-Tunnel Access

Split-tunnel mode is not enabled by default. To request access:

1. Submit an IT request ticket with the subject "VPN split-tunnel access request"
2. Include your manager's name and a brief justification
3. IT will enable split-tunnel mode on your profile within 1 business day

### Configuring Split-Tunnel After Approval

Once approved, open the Acme VPN client and navigate to Settings → Connection Mode → Split Tunnel. Internal subnets (10.x.x.x and 172.16.x.x) will route through VPN automatically.`,
    linkedArticle: { projectId: 'it-kb', articleId: 'it-001' },
    tickets: [
      { id: 'TICKET-012', title: 'TICKET-012: VPN performance issues', queue: 'IT Ops - T1', status: 'Resolved', quote: 'You can request split-tunnel mode, which routes only internal traffic (10.x.x.x and 172.16.x.x) through the VPN and keeps everything else direct. Submit a request with your manager\'s name and I\'ll enable it on your profile within one business day.' },
      { id: 'TICKET-017', title: "TICKET-017: Can't access internal tools", queue: 'IT Ops - T1', status: 'Resolved', quote: 'Once split-tunnel is enabled on your account, open the Acme VPN client → Settings → Connection Mode → Split Tunnel. Internal subnets will route through VPN automatically without affecting your regular internet traffic.' },
    ],
  },
  {
    id: 4,
    topic: 'IT-policies',
    topicType: 'project',
    actionType: 'draft',
    title: 'Document Slack SSO re-authentication process after password reset',
    sourceTickets: ['HR-041', 'HR-055', 'IT-063'],
    moreCount: 0,
    confidence: 76,
    description: 'After the Q1 company-wide password reset, four employees could not re-authenticate Slack via SSO. Each ticket had the same resolution but no KB article documents this workflow.',
    suggestedContent: `# Re-authenticating Slack After a Password Reset

If you've recently changed your Okta password and Slack is showing an authentication error or asking you to sign in again, follow these steps to restore access.

## Why This Happens
Slack uses Okta SSO for authentication. When your Okta password changes, your active Slack session is invalidated and you'll need to re-authorize the connection.

## Steps to Re-authenticate

1. Open Slack and click Sign in with Okta (or you may see a banner prompting you to re-authenticate).
2. You'll be redirected to the Okta login page — enter your new password.
3. Complete MFA if prompted.
4. Slack will reload and restore your workspace access.

### If You're Signed Out of the Desktop App

1. Open the Slack app and click Add a workspace or sign in to an existing workspace.
2. Enter your work email (yourname@acme.com) and click Continue.
3. Select Sign in with Okta.
4. Enter your new credentials and complete MFA.

## Still Having Issues?
If Slack shows a persistent error after following these steps, submit a ticket or message #it-help. Common causes include cached credentials or browser SSO sessions that need to be cleared.`,
    targetProjectId: 'it-kb',
    tickets: [
      { id: 'HR-041', title: 'HR-041: Slack login not working', queue: 'HR Payroll', status: 'Resolved', quote: 'After a password reset, your Slack SSO session is invalidated. Open Slack and click "Sign in with Okta," enter your new password, complete MFA, and Slack will reconnect. If you\'re fully signed out, use your work email to start the Okta SSO flow again.' },
      { id: 'HR-055', title: 'HR-055: SSO authentication error', queue: 'HR Payroll', status: 'Resolved', quote: 'The redirect loop usually means a cached browser session is conflicting. Clear cookies for okta.com and slack.com, then sign into Slack fresh via Okta SSO with your new password. That should break the loop.' },
    ],
  },
];

// ── Hover card ────────────────────────────────────────────────────────────────

function statusSentiment(status) {
  if (status === 'Resolved') return 'success';
  if (status === 'In Progress') return 'info';
  if (status === 'On Hold') return 'warning';
  return 'neutral';
}

function TicketHoverCard({ ticket, anchorRect }) {
  const CARD_WIDTH = 300;
  const OFFSET = 8;

  let top = anchorRect.bottom + OFFSET;
  let left = anchorRect.left;

  if (left + CARD_WIDTH > window.innerWidth - 16) {
    left = window.innerWidth - CARD_WIDTH - 16;
  }
  if (top + 160 > window.innerHeight - 16) {
    top = anchorRect.top - 160 - OFFSET;
  }

  return createPortal(
    <div
      className={styles.HoverCard}
      style={{
        position: 'fixed',
        top,
        left,
        width: CARD_WIDTH,
        background: 'var(--background-weak)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        boxShadow: '0 16px 40px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.08)',
        zIndex: 99999,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <div style={{
        padding: '10px 14px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ fontFamily: SFT, fontSize: 13, fontWeight: 500, color: 'var(--text)', flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {ticket.title}
          </span>
          <StatusChip sentiment={statusSentiment(ticket.status)} size="md">
            {ticket.status}
          </StatusChip>
        </div>
        <span style={{ fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)' }}>
          {ticket.queue}
        </span>
      </div>
      <div style={{ padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <p style={{ margin: 0, fontFamily: SFT, fontSize: 11, fontWeight: 500, letterSpacing: '0.2px', color: 'var(--text-weak)' }}>
          Agent resolution
        </p>
        <p style={{ margin: 0, fontFamily: SFT, fontSize: 12, fontWeight: 400, lineHeight: '18px', color: 'var(--text)', fontStyle: 'italic' }}>
          "{ticket.quote}"
        </p>
      </div>
    </div>,
    document.body
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function TopicIcon({ type }) {
  return type === 'project' ? <PortfolioMiniIcon /> : <BookMiniIcon />;
}

function ActionChip({ type }) {
  const isEdit = type === 'edit';
  return (
    <StatusChip sentiment={isEdit ? 'warning' : 'info'} size="md">
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
        {isEdit ? <IterateMiniIcon /> : <PencilMiniIcon />}
        {isEdit ? 'Needs update' : 'New article'}
      </span>
    </StatusChip>
  );
}

function CardToolbarTooltip({ label, children }) {
  const [visible, setVisible] = useState(false);
  return (
    <div
      style={{ position: 'relative', display: 'flex' }}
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
          background: '#1e1f21',
          color: '#fff',
          borderRadius: 4,
          padding: '6px 10px',
          fontSize: 12,
          fontWeight: 400,
          lineHeight: '16px',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          zIndex: 10,
          boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
        }}>
          {label}
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0,
            height: 0,
            borderLeft: '5px solid transparent',
            borderRight: '5px solid transparent',
            borderTop: '5px solid #1e1f21',
          }} />
        </div>
      )}
    </div>
  );
}

function SuggestionCard({ suggestion, selected, archiving, onClick, onComplete, onDismiss }) {
  const { actionType, title, sourceTickets, moreCount } = suggestion;
  const sourceLine = `Asked in ${sourceTickets.join(', ')}${moreCount > 0 ? ` +${moreCount} more` : ''}`;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${styles.SuggestionCard}${selected ? ` ${styles['SuggestionCard--selected']}` : ''}${archiving ? ` ${styles['SuggestionCard--archiving']}` : ''}`}
    >
      <div className={`${styles['SuggestionCard-iconChip']}${actionType === 'edit' ? ` ${styles['SuggestionCard-iconChip--warning']}` : ''}`}>
        <CardActionIcon type={actionType} />
      </div>
      <div className={styles['SuggestionCard-text']}>
        <p className={styles['SuggestionCard-title']} style={{
          margin: 0,
          fontFamily: SFT,
          fontSize: 14,
          fontWeight: 500,
          lineHeight: '20px',
          letterSpacing: '-0.15px',
          color: 'var(--text)',
        }}>
          {title}
        </p>
        <p className={styles['SuggestionCard-subtitle']} style={{
          margin: 0,
          fontFamily: SFT,
          fontSize: 12,
          fontWeight: 400,
          lineHeight: '18px',
          color: 'var(--text-weak)',
        }}>
          {sourceLine}
        </p>
      </div>
      <div className={styles['SuggestionCard-toolbar']}>
        <CardToolbarTooltip label="Mark as done">
          <button
            type="button"
            className={`${styles['SuggestionCard-toolbarBtn']} ${styles['SuggestionCard-toolbarBtn--success']}`}
            onClick={e => { e.stopPropagation(); onComplete?.(); }}
            aria-label="Mark as done"
          >
            <CompleteIcon />
          </button>
        </CardToolbarTooltip>
        <CardToolbarTooltip label="Dismiss">
          <button
            type="button"
            className={`${styles['SuggestionCard-toolbarBtn']} ${styles['SuggestionCard-toolbarBtn--danger']}`}
            onClick={e => { e.stopPropagation(); onDismiss?.(); }}
            aria-label="Dismiss"
          >
            <DismissIcon />
          </button>
        </CardToolbarTooltip>
      </div>
    </button>
  );
}

function ContentBlock({ content, originalContent, created, targetName, targetType, onTargetClick }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const preStyle = {
    margin: 0,
    fontFamily: SFM,
    fontSize: 14,
    fontWeight: 400,
    lineHeight: '22px',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
  };

  return (
    <div style={{
      border: '1px solid var(--border)',
      borderRadius: 8,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      background: 'var(--background-weak)',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px',
        background: 'var(--background-medium)',
        borderBottom: '1px solid var(--border)',
        gap: 8,
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
          <span style={{
            fontFamily: SFT,
            fontSize: 14,
            fontWeight: 500,
            color: 'var(--text-weak)',
            flexShrink: 0,
          }}>
            {created ? 'New article published' : originalContent ? 'Suggested changes in' : 'Suggested content in'}
          </span>
          <button
            type="button"
            onClick={onTargetClick}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              height: 20,
              padding: '0 6px 0 4px',
              background: 'var(--background-strong)',
              borderRadius: 4,
              border: 'none',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', color: 'var(--text-weak)' }}>
              {targetType === 'project' ? <PortfolioMiniIcon /> : <BookMiniIcon />}
            </span>
            <span style={{
              fontFamily: SFT,
              fontSize: 12,
              fontWeight: 400,
              color: 'var(--text)',
              whiteSpace: 'nowrap',
            }}>
              {targetName}
            </span>
          </button>
          {created && (
            <span style={{
              fontFamily: SFT,
              fontSize: 12,
              fontWeight: 400,
              color: 'var(--color-success-text)',
              whiteSpace: 'nowrap',
            }}>
              · Created by {created.by} · {created.at}
            </span>
          )}
        </div>
        {!created && (
          <Button variant="subtle" size="sm" onClick={handleCopy} style={{ flexShrink: 0 }}>
            <CopyIcon />
            {copied ? 'Copied' : 'Copy'}
          </Button>
        )}
      </div>

      {/* Body */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        background: 'var(--background-weak)',
      }}>
        {originalContent ? (
          <>
            {/* Removed content */}
            <div style={{ padding: '16px 24px 12px', borderBottom: '1px solid var(--border)' }}>
              <p style={{
                margin: '0 0 8px',
                fontFamily: SFT,
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: '0.2px',
                color: 'var(--color-error-text, #c0392b)',
              }}>
                Current
              </p>
              <pre style={{
                ...preStyle,
                color: 'var(--text-disabled)',
                textDecoration: 'line-through',
                textDecorationColor: 'var(--color-error-text, #c0392b)',
              }}>
                {originalContent}
              </pre>
            </div>
            {/* New content */}
            <div style={{ padding: '12px 24px 16px' }}>
              <p style={{
                margin: '0 0 8px',
                fontFamily: SFT,
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: '0.2px',
                color: 'var(--color-success-text)',
              }}>
                Suggested update
              </p>
              <pre style={{ ...preStyle, color: 'var(--text-weak)' }}>
                {content}
              </pre>
            </div>
          </>
        ) : (
          <div style={{ padding: '16px 24px' }}>
            <pre style={{ ...preStyle, color: 'var(--text-weak)' }}>
              {content}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

function TicketItem({ ticket }) {
  return (
    <div style={{
      background: 'var(--background-weak)',
      border: '1px solid var(--border)',
      borderRadius: 8,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 16px',
    }}>
      <div style={{
        width: 32,
        height: 32,
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-weak)',
        flexShrink: 0,
      }}>
        <TicketStubIcon />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          margin: 0,
          fontFamily: SFT,
          fontSize: 14,
          fontWeight: 400,
          lineHeight: '22px',
          letterSpacing: '-0.15px',
          color: 'var(--text)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {ticket.title}
        </p>
        <p style={{
          margin: 0,
          fontFamily: SFT,
          fontSize: 12,
          fontWeight: 400,
          lineHeight: '16px',
          color: 'var(--text-disabled)',
          whiteSpace: 'nowrap',
        }}>
          {ticket.queue}
        </p>
      </div>
      <Pill label={ticket.status} />
    </div>
  );
}

// ── SuggestionsEAView ─────────────────────────────────────────────────────────

export default function SuggestionsEAView() {
  const [selectedId, setSelectedId] = useState(SUGGESTIONS[0].id);
  const [paneClosing, setPaneClosing] = useState(false);
  const [paneOpening, setPaneOpening] = useState(false);
  const [createdMap, setCreatedMap] = useState(() => {
    try { return JSON.parse(localStorage.getItem('kb_suggestions_created') || '{}'); }
    catch { return {}; }
  });
  const [hoverState, setHoverState] = useState(null);
  const [archivedIds, setArchivedIds] = useState(new Set());
  const [archivingIds, setArchivingIds] = useState(new Set());
  const navigate = useNavigate();

  const visible = SUGGESTIONS.filter(s => !archivedIds.has(s.id));
  const selected = visible.find(s => s.id === selectedId) ?? null;

  function handleArchive() {
    if (!selected) return;
    const id = selected.id;
    const idx = visible.findIndex(s => s.id === id);
    const next = visible[idx + 1] ?? visible[idx - 1] ?? null;

    setArchivingIds(prev => new Set([...prev, id]));
    if (next) setSelectedId(next.id);
    else handleClosePane();

    setTimeout(() => {
      setArchivedIds(prev => new Set([...prev, id]));
      setArchivingIds(prev => { const s = new Set(prev); s.delete(id); return s; });
    }, 800);
  }

  function handleClosePane() {
    setPaneClosing(true);
    setTimeout(() => {
      setSelectedId(null);
      setPaneClosing(false);
    }, 260);
  }

  function handleSelectCard(id) {
    if (selectedId === null) {
      setPaneOpening(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setPaneOpening(false)));
    }
    setSelectedId(id);
    setPaneClosing(false);
  }

  function handlePrimaryAction() {
    if (!selected) return;
    if (selected.actionType === 'draft') {
      if (!createdMap[selected.id]) {
        const entry = { by: 'You', at: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) };
        const updated = { ...createdMap, [selected.id]: entry };
        setCreatedMap(updated);
        localStorage.setItem('kb_suggestions_created', JSON.stringify(updated));
      }
      navigate(`/knowledge-base/${selected.targetProjectId}/new`);
    } else {
      const { projectId, articleId } = selected.linkedArticle;
      navigate(`/knowledge-base/${projectId}/${articleId}`);
    }
  }

  function handleArchiveById(id) {
    const remaining = visible.filter(s => s.id !== id);
    setArchivingIds(prev => new Set([...prev, id]));
    if (selectedId === id) {
      const idx = visible.findIndex(s => s.id === id);
      const next = remaining[idx] ?? remaining[idx - 1] ?? null;
      if (next) setSelectedId(next.id);
      else handleClosePane();
    }
    setTimeout(() => {
      setArchivedIds(prev => new Set([...prev, id]));
      setArchivingIds(prev => { const s = new Set(prev); s.delete(id); return s; });
    }, 800);
  }

  function handleCompleteCard(suggestion) {
    if (suggestion.actionType === 'draft') {
      if (!createdMap[suggestion.id]) {
        const entry = { by: 'You', at: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) };
        const updated = { ...createdMap, [suggestion.id]: entry };
        setCreatedMap(updated);
        localStorage.setItem('kb_suggestions_created', JSON.stringify(updated));
      }
      navigate(`/knowledge-base/${suggestion.targetProjectId}/new`);
    } else {
      const { projectId, articleId } = suggestion.linkedArticle;
      navigate(`/knowledge-base/${projectId}/${articleId}`);
    }
  }

  function handleRefresh() {
    localStorage.removeItem('kb_suggestions_created');
    setCreatedMap({});
    setArchivedIds(new Set());
    setArchivingIds(new Set());
    setSelectedId(SUGGESTIONS[0].id);
    setPaneClosing(false);
    setPaneOpening(false);
  }

  return (
    <div className={styles.SuggestionsRoot} style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', background: 'var(--background-weak)' }}>

      {/* ── Page header (full width) ── */}
      <div style={{
        flexShrink: 0,
        padding: '16px 24px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 8,
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <p style={{
            margin: 0,
            fontFamily: SFD,
            fontSize: 20,
            fontWeight: 500,
            lineHeight: '28px',
            letterSpacing: '0.38px',
            color: 'var(--text)',
          }}>
            Suggestions
          </p>
          <p style={{
            margin: 0,
            fontFamily: SFT,
            fontSize: 14,
            fontWeight: 400,
            lineHeight: '22px',
            letterSpacing: '-0.15px',
            color: 'var(--text-weak)',
          }}>
            Patterns detected across your ticket history. Each recommendation includes source evidence and a suggested action.
          </p>
        </div>
        <SubtleIconButton aria-label="Refresh suggestions" onClick={handleRefresh}>
          <RefreshIcon />
        </SubtleIconButton>
      </div>

      {/* ── Content: list + pane ── */}
      <div className={styles.SuggestionsContent}>

        {/* Left list panel */}
        <div className={styles.SuggestionsLeft} style={(selected || paneClosing) ? undefined : { borderRight: 'none' }}>
          <div className={styles.SuggestionsListScroll}>
            {visible.map(s => (
              <SuggestionCard
                key={s.id}
                suggestion={s}
                selected={selectedId === s.id}
                archiving={archivingIds.has(s.id)}
                onClick={() => handleSelectCard(s.id)}
                onComplete={() => handleCompleteCard(s)}
                onDismiss={() => handleArchiveById(s.id)}
              />
            ))}
          </div>
        </div>

      {/* ── Right detail pane ── */}
      {(selected || paneClosing) && (
        <div
          className={styles.SuggestionsPane}
          style={{
            transform: (paneClosing || paneOpening) ? 'translateX(100%)' : 'translateX(0)',
            transition: 'transform 240ms cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          {/* Action bar */}
          <div style={{
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24px 32px 0',
          }}>
            <Button
              variant={createdMap[selected.id] ? 'secondary' : 'primary'}
              size="sm"
              onClick={handlePrimaryAction}
            >
              {createdMap[selected.id]
                ? 'View details'
                : selected.actionType === 'draft' ? 'Create article' : 'Edit article'}
            </Button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <button
                type="button"
                className={`${styles['SuggestionCard-toolbarBtn']} ${styles['SuggestionCard-toolbarBtn--success']}`}
                aria-label="Mark as done"
                onClick={() => handleCompleteCard(selected)}
              >
                <CompleteIcon />
              </button>
              <button
                type="button"
                className={`${styles['SuggestionCard-toolbarBtn']} ${styles['SuggestionCard-toolbarBtn--danger']}`}
                aria-label="Dismiss"
                onClick={handleArchive}
              >
                <DismissIcon />
              </button>
              <SubtleIconButton aria-label="Close detail pane" onClick={handleClosePane}>
                <img src={closePaneIcon} width={16} height={16} alt="" />
              </SubtleIconButton>
            </div>
          </div>

          {/* Pane body */}
          <div style={{ flex: 1, overflow: 'hidden', padding: '16px 32px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Title + description + ticket chips */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
              <p style={{
                margin: 0,
                fontFamily: SFD,
                fontSize: 20,
                fontWeight: 500,
                lineHeight: '28px',
                letterSpacing: '0.38px',
                color: 'var(--text)',
              }}>
                {selected.title}
              </p>
              <p style={{
                margin: 0,
                fontFamily: SFT,
                fontSize: 14,
                fontWeight: 400,
                lineHeight: '22px',
                letterSpacing: '-0.15px',
                color: 'var(--text-weak)',
              }}>
                {selected.description}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 4 }}>
                {selected.tickets.map(t => (
                  <div
                    key={t.id}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      height: 24,
                      padding: '0 8px 0 4px',
                      background: hoverState?.ticket?.id === t.id ? 'var(--background-hover)' : 'var(--background-medium)',
                      borderRadius: 4,
                      cursor: 'default',
                    }}
                    onMouseEnter={e => setHoverState({ ticket: t, rect: e.currentTarget.getBoundingClientRect() })}
                    onMouseLeave={() => setHoverState(null)}
                  >
                    <img src={ticketHIcon} width={16} height={16} alt="" />
                    <span style={{
                      fontFamily: SFT,
                      fontSize: 14,
                      fontWeight: 400,
                      color: 'var(--text)',
                      letterSpacing: '-0.15px',
                      whiteSpace: 'nowrap',
                    }}>
                      {t.id}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested content block — fills remaining pane height */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
              <ContentBlock
                content={selected.suggestedContent}
                originalContent={selected.originalContent ?? null}
                created={createdMap[selected.id] ?? null}
                targetName={selected.topic}
                targetType={selected.topicType}
                onTargetClick={() => {
                  if (selected.actionType === 'draft') {
                    navigate(`/knowledge-base/${selected.targetProjectId}`);
                  } else {
                    const { projectId, articleId } = selected.linkedArticle;
                    navigate(`/knowledge-base/${projectId}/${articleId}`);
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}

      </div>{/* end SuggestionsContent */}

      {hoverState && (
        <TicketHoverCard ticket={hoverState.ticket} anchorRect={hoverState.rect} />
      )}
    </div>
  );
}
