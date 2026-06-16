# version-roles

Emit the current version and role structure of this prototype without reading the codebase.
Use the reference below as the authoritative snapshot. If the user says something has changed,
update this file to match.

---

## Versions

Managed by `src/contexts/VersionContext.jsx`. Provider is mounted in `src/main.jsx` (above `AsanaService`) so all components including `AsanaService` can use `useVersion()`.
- Three versions: **EA** (`ea`), **GA** (`ga`), **Vision** (`vision`)
- Default (localStorage fallback): `'vision'`
- Hook: `const { version, setVersion } = useVersion()`
- Version toggle (`VersionToggle` component, bottom-right) persists to `localStorage('protoVersion')`
- **Migration**: old values `'mvp'`/`'ea-mvp'` → `'ea'`, `'ea-ideal'` → `'ga'` are auto-migrated on load in `VersionContext.jsx`

### Feature flags per version

| Feature | EA | GA | Vision |
|---------|----|----|--------|
| Assets page | ✗ | ✗ | ✓ |
| Playbooks / Automations page | ✗ | ✗ | ✓ |
| admin2: Overview (Home) nav item | ✗ | ✗ | ✓ |
| admin2: My Tickets nav item | ✓ | ✓ | ✓ |
| admin2: "AI resolved" nav item (Vision label for Activity/Inbox) | ✗ | ✗ | ✓ |
| admin2: Inbox nav item (Service mode, 2nd position) | ✗ | ✗ | ✗ |
| IT queue (`/tickets`, `/tickets/:id`) | ✗ | ✗ | ✓ |
| HR queue (`/hr-tickets`, `/hr-tickets/:id`) | ✗ | ✗ | ✓ |
| Optimize page (`/optimize`) | ✗ | ✗ | ✓ |
| Suggestions page (`/optimize-v2`) | ✓ | ✓ | ✓ |
| *(add new flags here as they are introduced)* | | | |

> **`/optimize-v2`** is the **Suggestions** page (nav label "Suggestions" in all versions). EA + GA render `SuggestionsEAView`; Vision renders `OptimizeV2View`. EA-only sub-routes hang off it: `/suggestions/:suggestionId/draft` → `SuggestionDraftView` (full-screen draft editor; non-EA → `ComingSoon`). EA **edit** suggestions instead open the real article at `/knowledge-base/:projectId/:articleId?suggestion=:id` (no separate editor) — `ArticleDetailViewEA` shows a "Suggestion" side-pane tab + editable body. See memory `project_suggestions_flow.md`.

### Runtime feature flags (FeatureFlagContext)

These are **cross-version** toggles stored in localStorage, independent of the version selector. Hook: `const { bulkCreation } = useFeatureFlags()` from `src/contexts/FeatureFlagContext.jsx`.

| Flag | localStorage key | Default | EA effect | GA/Vision effect |
|------|-----------------|---------|-----------|-----------------|
| `bulkCreation` | `ff_bulkCreation` | `false` | Empty state → two-button mode (Sync from GDrive + Create from scratch); "Add KB" opens `CreateKnowledgeBaseModal`; `GoogleDriveConnectModal` uses multi-select checkboxes; `handleFoldersSync` creates article stubs immediately | `GoogleDriveConnectModal` uses multi-select |
| `filteredInbox` | `ff_filteredInbox` | `false` | EA only: replaces My Tickets nav item with Inbox; `/my-tickets` route falls back to `AgentMyTicketsView` | no effect (My Tickets always shown in GA/Vision) |
| `suggestionsTabs` | `ff_suggestionsTabs` | `false` | Suggestions page toolbar becomes a 3-tab bar (Needs review / Accepted / Rejected); accept/reject move suggestions between tabs instead of archiving | same (EA + GA share `SuggestionsEAView`) |
| `uiDevPlayground` | `ff_uiDevPlayground` | `false` | adds a "Dev" nav section with a "Test page" item (admin2 nav) | same |

**Gate pattern for runtime flags:**
```jsx
const { bulkCreation } = useFeatureFlags();
{bulkCreation ? <MultiSelectFlow /> : <SingleSelectFlow />}
```

Never conflate runtime flags (FeatureFlagContext) with version gates (VersionContext). Runtime flags layer on top of the version.

**Gate pattern:**
```jsx
const { version } = useVersion();
// show only in Vision
{version === 'vision' && <AssetsNavItem />}
// show in GA + Vision
{(version === 'ga' || version === 'vision') && <SomeGAFeature />}
// hide in EA + GA (show "Coming soon" placeholder instead)
{(version === 'ea' || version === 'ga') ? <ComingSoon /> : <FullFeature />}
```

`ComingSoon` is a local component in `AsanaService.jsx` that renders "Coming soon" centered in the content area.

Never gate by role when the intent is a version difference, and vice versa.

---

## Roles

All roles exist in all versions. Role controls **persona + nav content**; version controls **features within that nav**.

### Role table

| Role ID | Persona | Home route | Mode sidebar | Nav component |
|---------|---------|-----------|--------------|---------------|
| `admin2` | Hanyu Gong, IT Admin | `/home` | All 5 modes | `Admin2NavContent` |
| `agent` | Marcus Lee, IT Agent | `/my-tickets` | Service + Company only | `AgentNavContent` |
| `admin` | Priya Sharma, Analytics Admin | `/dashboard` | All 5 modes | `AdminNavContent` |
| `agent3` | Jordan Kim, Support Agent | `/agent-home` | All 5 modes | `Agent3NavContent` |
| `agent2` | (no named persona) | `/inbox` | All 5 modes | `Agent2NavContent` |
| `submitter` | Taylor Chen, Requester | `/my-tickets` | Service + Company only | `SubmitterNavContent` |

Default role on load: `admin2`.

### Mode sidebar restrictions

`agent` and `submitter` are filtered to `AGENT_PRIMARY = new Set(['service', 'company'])`.
Remaining modes appear in an expandable More/Less toggle.

### Nav items per role (secondary nav)

**admin2** — Performance · *Queues*: IT Ops T1 + HR Payroll · *Knowledge base*: All KB · Suggestions · *Admin*: Queue settings; **EA only**: Inbox (2nd position); **GA+Vision**: My Tickets (2nd position); **Vision only**: Overview (Home) · AI resolved · Toolkit (Playbooks · Agents · Assets)

**agent** — **EA**: *Queues*: IT Ops T1 (default landing), *Toolkit*: Knowledge Base; **GA/Vision**: My Tickets, *Queues*: IT Ops T1, *Reporting*: My Performance, *Toolkit*: Knowledge Base · Assets (Vision only); **Vision only**: @mentions
> `/my-tickets` route: EA+GA renders `Admin2MyTicketsView` (queue table) for both `admin2` and `agent`; Vision renders `AgentMyTicketsView` (3-pane workbench). Route condition: `(role === 'admin2' || role === 'agent') && (version === 'ea' || version === 'ga')`.

**agent3** — Overview (Agent Home), My Tickets, Collaborating, *Team*: Unassigned · All Tickets, *Reference*: Knowledge Base · Assets

**admin** — *Queues*: IT Tickets · HR Tickets, *Insights*: Dashboard · Optimize V2, *Resources*: Knowledge Base · Assets, *Configure*: Automations · Settings · Create Queue

**agent2** — Inbox, IT Tickets, HR Tickets, Dashboard, Optimize, Assets, Knowledge Base, Automations, Settings

**submitter** — My Tickets, Submit a Request

---

## Key files (for verification or modification)

| What | File | Key location |
|------|------|-------------|
| Version context & hook | `src/contexts/VersionContext.jsx` | entire file |
| Role state + routing | `src/AsanaService.jsx` | `getRouteState()` ~L47, `SERVICE_NAV_URL` ~L149, role `useEffect`/`handleRoleChange` ~L197–219 |
| Role picker + mode sidebar | `src/components/ModeSidebar.jsx` | `ROLES` array ~L122, `AGENT_PRIMARY` ~L119 |
| Per-role nav content | `src/components/ServiceSecondaryNav.jsx` | one function per role, render switch ~L412 |

---

## How to add a new feature flag

1. Decide which versions get it (EA / GA / Vision).
2. Update the Feature flags table above.
3. In `ServiceSecondaryNav.jsx`, import `useVersion` and add the conditional inside the relevant role nav function.
4. Update this file's feature flag table.

## How to add a new role

See the role-checklist in memory file `reference_prototype_structure.md` (3 files: ModeSidebar → ServiceSecondaryNav → AsanaService).
After wiring, add the role to the Role table above.
