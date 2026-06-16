// ─── KB content suggestions (EA + GA) ───────────────────────────────────────
// Shared by SuggestionsEAView (list/pane) and SuggestionDraftView (full-screen
// draft editor). Each suggestion describes either a new article to draft
// (actionType: 'draft') or an edit to an existing article (actionType: 'edit').

export const SUGGESTIONS = [
  {
    id: 1,
    topic: 'IT-policies',
    topicType: 'project',
    actionType: 'draft',
    title: 'Setting Up MFA on a New Device After Hardware Replacement',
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
    title: 'Use --location=global instead of -g for global npm installs',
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
    title: 'Split-Tunnel VPN Configuration',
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
    title: 'Re-authenticating Slack After a Password Reset',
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
