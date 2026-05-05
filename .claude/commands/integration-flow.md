---
description: KB integration connection flow — IntegrationCard state machine, OAuthFlow screens, and how to add new integration types to the KB creation modal.
---

# integration-flow

Canonical implementation of the integration connection + OAuth lifecycle used in the **MVP Knowledge Base creation modal**. Two components manage the full flow — `IntegrationCard` (state machine) and `OAuthFlow` (portal overlay). The modal (`CreateKnowledgeBaseModal`) renders one `IntegrationCard` per integration type; no state is shared between them.

---

## Files

| File | Purpose |
|---|---|
| `src/components/IntegrationCard.jsx` | Self-contained card with full state machine for one integration |
| `src/components/OAuthFlow.jsx` | Full-screen portal rendering the 5-step OAuth sequence |
| `src/components/GoogleDriveSyncFlow.jsx` | KB creation modal — renders `<IntegrationCard type="google-drive" />` and `<IntegrationCard type="sharepoint" />` inside `CreateKnowledgeBaseModal` |
| `src/data/knowledgeBase.js` | `GDRIVE_FOLDERS` (typeahead source) and `GOOGLE_ACCOUNTS` (account picker mock data) |
| `src/components/ui/GoogleDriveIcon.jsx` | Brand icon, `size` prop, viewBox `0 0 87.3 78` |
| `src/components/ui/SharePointIcon.jsx` | Brand icon, `size` prop, viewBox `0 0 24 24` |

---

## IntegrationCard state machine

```
idle  ──[Connect clicked]──▶  oauth
                                │
               [X / Deny / Cancel]│[Allow on screen 5]
                                ▼
                            connected
                                │
                    [input clicked]
                                ▼
                           selecting  ◀──────────────────────┐
                                │                            │
                  [click a folder]                 [click "add more" from synced]
                                ▼
                           confirming
                                │[Sync clicked]
                                ▼
                             synced
```

- `idle` → `oauth`: clicking "Connect" renders the `OAuthFlow` portal on top.
- `oauth` → `connected`: `OAuthFlow` calls `onComplete()` after the user approves on screen 5.
- `oauth` → `idle`: `OAuthFlow` calls `onCancel()` (X button, Deny on screen 3, Cancel on screen 5).
- `connected` → `selecting`: clicking the input trigger.
- `selecting` → `confirming`: a folder is picked (pendingFolders ≥ 1); input stays focused so more can be added.
- `selecting` → `connected`: click-outside with 0 pending folders.
- `confirming` → `connected`: "Cancel" clears pending.
- `confirming` → `synced`: "Sync" moves pending into `syncedFolders`.
- `synced` → `selecting`: clicking the input trigger again (adds more).

---

## IntegrationCard props

```jsx
<IntegrationCard type="google-drive" />
<IntegrationCard type="sharepoint" />
```

`type` is the only prop. Derives `{ Icon, appName, subtitle, appType }` from the `CONFIG` map at the top of the file. `appType` is forwarded to `OAuthFlow`.

Internal state (all `useState`):

| State var | Initial | Purpose |
|---|---|---|
| `cardState` | `'idle'` | Current step in the state machine |
| `searchText` | `''` | Typeahead filter string |
| `pendingFolders` | `[]` | Folders selected but not yet synced |
| `syncedFolders` | `[]` | Folders committed via "Sync" |

---

## OAuthFlow props

```jsx
<OAuthFlow
  appType="google-drive"   // 'google-drive' | 'sharepoint'
  open={true}
  onComplete={fn}          // called when user clicks Allow on screen 5
  onCancel={fn}            // called on X, Deny, or Cancel
/>
```

Renders via `createPortal(…, document.body)` at `z-index: 10001`.

### Screen sequence

| Step | Screen | Key interactions |
|---|---|---|
| 1 | Connect — `{appName} + Asana` illustration, CTA | "Connect to {appName}" → step 2 |
| 2 | Authenticating — fingerprint illustration, spinner | Auto-advances to step 3 after **2 seconds** |
| 3 | Asana grant permission — bullet permission list | "Deny" → `onCancel()` · "Allow" → step 4 (Google) or step 5 (SharePoint) |
| 4 | Google account picker — styled as Google auth UI | Click any account row → step 5 *(Google Drive only)* |
| 5 | App permissions — styled as Google/Microsoft consent | "Cancel" → `onCancel()` · "Allow" → `onComplete()` |

SharePoint skips step 4 (no account picker) and goes directly step 3 → step 5.

Header shows "Step N of 3" using a shared `Header` inner component. Escape key triggers `onCancel()`.

---

## Mock data

**`GDRIVE_FOLDERS`** (`src/data/knowledgeBase.js`) — 10 folders, `{ id, name, itemCount }`. Used by the typeahead in `selecting` state. Already-synced and already-pending folders are excluded from the dropdown.

**`GOOGLE_ACCOUNTS`** — 2 rows shown in the Google account picker (screen 4):
```js
{ id: 'acc-001', email: 'hanyugong@asana.com', name: 'Hanyu Gong', initials: 'HG', color: '#1AABBA' },
{ id: 'acc-002', email: 'hanyugong@gmail.com', name: 'Hanyu Gong', initials: 'HG', color: '#4B8BFF' },
```

---

## Synced state visual anatomy

Each synced folder row (inside the `synced` card state):

- **Left** — `background-medium` pill with `Icon 12px + folder name 12px`; below it: `"{N} articles • last synced 1 min ago"` (12px text-weak)
- **Right** — `"Synced"` chip (`#E6F4EA` bg, `#1E8A2E` text) + `⋯` icon button (no-op in prototype)

---

## Where this is used today

- `src/components/GoogleDriveSyncFlow.jsx` → `CreateKnowledgeBaseModal` → Integrations section
- `CreateKnowledgeBaseModal` is rendered from `src/components/KnowledgeBaseView.jsx` when `version === 'mvp'` and the user clicks "Create a knowledge base" on the empty state

---

## How to add a new integration type

1. **Add an icon** to `src/components/ui/` following the same pattern as `GoogleDriveIcon.jsx` and `SharePointIcon.jsx` (inline SVG, `size` prop, brand colors).

2. **Add a CONFIG entry** in `IntegrationCard.jsx`:
   ```js
   const CONFIG = {
     'google-drive': { ... },
     'sharepoint':   { ... },
     'confluence':   {
       appType: 'confluence',
       Icon: ConfluenceIcon,
       appName: 'Confluence',
       subtitle: 'Sync from Confluence spaces',
     },
   };
   ```

3. **Add screen 5 permissions** in `OAuthFlow.jsx` — the `step === 5` block already handles `isGoogle` vs Microsoft. Add another branch for the new `appType` with the appropriate permission lines.

4. **Decide whether screen 4 (account picker) applies** — currently only Google Drive shows it. Add another condition in the `step === 3` "Allow" handler: `setStep(appType === 'google-drive' ? 4 : 5)`.

5. **Render in the modal** — in `CreateKnowledgeBaseModal` inside `GoogleDriveSyncFlow.jsx`, add:
   ```jsx
   <IntegrationCard type="confluence" />
   ```

---

## Non-goals

- Real OAuth. All flows are simulated; `onComplete()` is called after the user clicks Allow.
- Persisting synced folders across page reloads. State lives in component memory only.
- SharePoint account picker (screen 4). Microsoft's flow goes directly to the permissions screen.
