import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import SubtleIconButton from '../ui/primitives/subtle_icon_button/subtle_icon_button';
import { StatusChip, Button } from '../ui';
import Pill from './Pill';
import styles from './_suggestions_ea_view.module.scss';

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

// ── Font helpers ───────────────────────────────────────────────────────────────

const SFT = '"SF Pro Text", -apple-system, BlinkMacSystemFont, sans-serif';
const SFD = '"SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif';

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

function SuggestionCard({ suggestion, selected, archiving, onClick }) {
  const { topic, topicType, actionType, title, sourceTickets, moreCount, confidence } = suggestion;
  const sourceLine = `Asked in ${sourceTickets.join(', ')}${moreCount > 0 ? ` +${moreCount} more` : ''}`;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${styles.SuggestionCard}${selected ? ` ${styles['SuggestionCard--selected']}` : ''}${archiving ? ` ${styles['SuggestionCard--archiving']}` : ''}`}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Pill label={topic} icon={<TopicIcon type={topicType} />} />
        <ActionChip type={actionType} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <p style={{
          margin: 0,
          fontFamily: SFT,
          fontSize: 14,
          fontWeight: 500,
          lineHeight: '20px',
          letterSpacing: '-0.15px',
          color: 'var(--text)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
        }}>
          {title}
        </p>
        <p style={{ margin: 0, fontFamily: SFT, fontSize: 12, fontWeight: 400, lineHeight: '18px', color: 'var(--text-weak)' }}>
          {sourceLine}
        </p>
      </div>
    </button>
  );
}

function ContentBlock({ content, originalContent, actionLabel, onAction, created }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const preStyle = {
    margin: 0,
    fontFamily: SFT,
    fontSize: 13,
    fontWeight: 400,
    lineHeight: '20px',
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
      background: 'var(--background-medium)',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 12px',
        background: created ? 'var(--color-success-background)' : 'var(--background-medium)',
        borderBottom: '1px solid var(--border)',
        gap: 8,
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          <span style={{
            fontFamily: SFT,
            fontSize: 12,
            fontWeight: 500,
            color: 'var(--text-weak)',
            flexShrink: 0,
          }}>
            {created ? 'New article published' : originalContent ? 'Suggested changes' : 'Suggested content'}
          </span>
          {created && (
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              fontFamily: SFT,
              fontSize: 11,
              fontWeight: 400,
              color: 'var(--color-success-text)',
              background: 'var(--color-success-background)',
              borderRadius: 4,
              padding: '1px 6px',
              whiteSpace: 'nowrap',
            }}>
              Created by {created.by} · {created.at}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {!created && (
            <Button variant="secondary" size="sm" onClick={handleCopy}>
              <CopyIcon />
              {copied ? 'Copied' : 'Copy'}
            </Button>
          )}
          <Button variant={created ? 'secondary' : 'primary'} size="sm" onClick={onAction}>
            {created ? 'View details' : actionLabel}
          </Button>
        </div>
      </div>

      {/* Body */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        background: 'var(--background-medium)',
      }}>
        {originalContent ? (
          <>
            {/* Removed content */}
            <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid var(--border)' }}>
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
            <div style={{ padding: '12px 16px 16px' }}>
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
              <pre style={{ ...preStyle, color: 'var(--text)' }}>
                {content}
              </pre>
            </div>
          </>
        ) : (
          <div style={{ padding: '16px' }}>
            <pre style={{ ...preStyle, color: 'var(--text)' }}>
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
    <div className={styles.SuggestionsRoot} style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', height: '100%', overflow: 'hidden', background: 'var(--background-weak)' }}>

      {/* ── Left list panel ── */}
      <div className={styles.SuggestionsLeft} style={(selected || paneClosing) ? undefined : { borderRight: 'none' }}>

        {/* Page header */}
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

        <div className={styles.SuggestionsListScroll}>
          {visible.map(s => (
            <SuggestionCard
              key={s.id}
              suggestion={s}
              selected={selectedId === s.id}
              archiving={archivingIds.has(s.id)}
              onClick={() => handleSelectCard(s.id)}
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
          {/* Pane header */}
          <div style={{
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 16px',
            borderBottom: '1px solid var(--border)',
            gap: 8,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
              <div style={{ flexShrink: 0, color: 'var(--text-weak)', display: 'flex', alignItems: 'center' }}>
                {selected.actionType === 'draft' ? <PencilMiniIcon /> : <IterateMiniIcon />}
              </div>
              <p style={{
                margin: 0,
                fontFamily: SFT,
                fontSize: 16,
                fontWeight: 500,
                lineHeight: '20px',
                letterSpacing: '-0.32px',
                color: 'var(--text)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}>
                {selected.actionType === 'draft' ? 'Create a new article' : 'Edit article'}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
              <SubtleIconButton aria-label="Archive suggestion" onClick={handleArchive}><ArchiveIcon /></SubtleIconButton>
              <SubtleIconButton aria-label="Helpful"><ThumbsUpIcon /></SubtleIconButton>
              <SubtleIconButton aria-label="Not helpful"><ThumbsDownIcon /></SubtleIconButton>
              <SubtleIconButton aria-label="Close detail pane" onClick={handleClosePane}>
                <PaneForwardIcon />
              </SubtleIconButton>
            </div>
          </div>

          {/* Pane body */}
          <div style={{ flex: 1, overflow: 'hidden', padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* Description */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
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
            </div>

            {/* Source tickets */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <p style={{
                margin: 0,
                fontFamily: SFT,
                fontSize: 14,
                fontWeight: 500,
                lineHeight: '20px',
                letterSpacing: '-0.15px',
                color: 'var(--text-weak)',
              }}>
                Source tickets
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {selected.tickets.map(t => (
                  <div
                    key={t.id}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'baseline',
                      gap: 6,
                      background: hoverState?.ticket?.id === t.id ? 'var(--background-hover)' : 'var(--background-medium)',
                      borderRadius: 4,
                      padding: '3px 8px',
                      alignSelf: 'flex-start',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => setHoverState({ ticket: t, rect: e.currentTarget.getBoundingClientRect() })}
                    onMouseLeave={() => setHoverState(null)}
                  >
                    <span style={{
                      fontFamily: SFT,
                      fontSize: 12,
                      fontWeight: 500,
                      color: 'var(--text-weak)',
                      flexShrink: 0,
                    }}>
                      {t.id}
                    </span>
                    <span style={{
                      fontFamily: SFT,
                      fontSize: 12,
                      fontWeight: 400,
                      color: 'var(--text)',
                    }}>
                      {t.title.replace(/^[^:]+:\s*/, '')}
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
                actionLabel={selected.actionType === 'draft' ? 'Create new article' : 'Edit article'}
                onAction={handlePrimaryAction}
                created={createdMap[selected.id] ?? null}
              />
            </div>
          </div>
        </div>
      )}

      {hoverState && (
        <TicketHoverCard ticket={hoverState.ticket} anchorRect={hoverState.rect} />
      )}
    </div>
  );
}
