---
description: Performance dashboard — DashboardView code structure, data shape, version gating, and how to extend charts or add periods.
---

# dashboard

Emit the structure of the **Performance Dashboard** (`DashboardView`) without re-reading the codebase.
Use the reference below as the authoritative snapshot. If the user says something has changed, update this file to match.

---

## Quick facts

- **Component**: `src/components/DashboardView.jsx`
- **Route**: `/dashboard`
- **Roles**: `admin2` (labeled "Performance"), `admin`, `agent2` (labeled "Dashboard")
- **Data**: `src/data/dashboard.js` — all mock, no API calls
- **Version gating**: Overview tab content, tab bar style, period toggle style

---

## Component structure

`DashboardView` accepts two props:
- `hideTabs` (bool, default `false`) — hides the tab bar + period toggle; renders TeamTab directly. Used when embedding workload in Admin2HomeView.
- `initialTab` (string, default `'Overview'`) — which tab to start on.

### State

| State | Default | Purpose |
|---|---|---|
| `queueId` | `'it'` (MVP), `'all'` (EA/Vision) | Queue filter — swaps all chart data |
| `activeTab` | `initialTab` | Active tab (`'Overview'` or `'Team'`) |
| `timePeriod` | `'Last 3 months'` (EA), `'This month'` (others) | Period filter — swaps all Overview chart data |

### Data lookups (inside DashboardView)

```js
const data   = DASHBOARD_DATA[queueId][timePeriod];   // queue + period slice
const eaData = EA_OVERVIEW_DATA[timePeriod];           // EA-specific, period only
const total  = data.ticketsByCategory.reduce((s, d) => s + d.value, 0);
```

---

## Tabs & Controls

### Tab bar — version-gated

| Version | Tab style | Tabs shown |
|---|---|---|
| MVP | Queue selector buttons | IT Tickets, HR Tickets (no "All Queues") |
| EA | Queue selector buttons | All Queues, IT Tickets, HR Tickets |
| Vision | Overview/Team tabs | Overview, Team |

### Period toggle — version-gated

| Version | Style | Default |
|---|---|---|
| MVP | Pill toggle (segmented control) | This month |
| EA | Filter button with flyout menu (`PeriodFilterButton`) | Last 3 months |
| Vision | Pill toggle (segmented control) | This month |

```
OVERVIEW_PERIODS = ['This week', 'This month', 'Last 3 months']
```

---

## Overview Tab — version-gated

**Gate pattern:**
```jsx
{!hideTabs && activeTab === 'Overview' && version === 'mvp' && <OverviewMVP ... />}
{!hideTabs && activeTab === 'Overview' && version === 'ea'  && <OverviewEA  ... />}
{!hideTabs && activeTab === 'Overview' && version === 'vision' && <> ... </>}
```

### OverviewMVP — 3 draggable charts

`OverviewMVP({ data, total, eaData })` — shares chart components with EA.

| id | Chart | Component | Data source | Layout |
|---|---|---|---|---|
| `bar` | Ticket volume by topic | `DeflectionByCategory` | `eaData.deflectionByCategory` | x:0 w:6 |
| `resolution` | Avg resolution time by topic | `BarChartCard` | `eaData.resolutionTime` | x:6 w:6 |
| `backlog` | Backlog growth — created vs actioned | `BacklogGrowthCard` | `eaData.backlogGrowth` | x:0 w:12 |

### OverviewEA — 5 draggable charts

`OverviewEA({ data, total, eaData })`

| id | Chart | Component | Data source | Layout |
|---|---|---|---|---|
| `ea-deflection` | Ticket volume by topic | `DeflectionByCategory` | `eaData.deflectionByCategory` | x:0 w:6 |
| `ea-resolution` | Avg resolution time by topic | `BarChartCard` | `eaData.resolutionTime` | x:6 w:6 |
| `ea-intake` | Ticket intake by channel | `DonutChartCard` | `eaData.intakeChannels` | x:0 w:6 |
| `ea-agent-workload` | Agent workload & SLA health | `AgentWorkloadCard` | `eaData.agentSlaHealth` + `TEAM_DATA` | x:6 w:6 |
| `ea-backlog` | Backlog growth — created vs actioned | `BacklogGrowthCard` | `eaData.backlogGrowth` | x:0 w:12 |

### Vision — bespoke non-draggable layout

| Row | Content |
|---|---|
| KPI strip | 4× `KpiCard` from `data.kpis` |
| Full-width | `TopicVolumeCard` — treemap + 7-day sparklines from `TICKET_TOPICS` (period-agnostic) |
| 2-col | Backlog line chart (`data.backlogTrend`) + `DashIntegrationsCard` |
| Full-width | `TicketResolutionTable` — from `TICKET_RESOLUTION_BY_TYPE` (period-agnostic) |
| 2-col | `KBPerformanceCard` + `KBOptimizationsCard` — from `KB_PERFORMANCE` (period-agnostic) |

---

## Custom EA/MVP chart components (in DashboardView.jsx)

### `DeflectionByCategory({ eaData })`
Vertical stacked bar chart — 8 ticket topics on X axis (angled -25°), ticket count on Y axis.
Three stacked segments per bar:
- **AI deflected** — `var(--selected-background-strong)` (blue)
- **Escalated to agent** — `var(--danger-background-strong)` (red)
- **Open** — `var(--warning-background-strong)` (amber)

Data: `eaData.deflectionByCategory` — `[{ category, deflected, escalated, open }]` (8 items)
Legend on right side with sublabels.

### `BacklogGrowthCard({ data })`
Stacked area chart showing ticket throughput over time.
Three series:
- **Created** — `var(--warning-background-strong)` (dashed amber line, 6% fill)
- **AI actioned** — `var(--selected-background-strong)` (blue stacked area, 35% fill)
- **Agent actioned** — `var(--success-background-strong)` (green stacked area, 35% fill)

AI actioned + Agent actioned stack together (`stackId="resolved"`).
Tooltip shows all 3 values plus "Total resolved" sum.
Data: `eaData.backlogGrowth` — `[{ month, created, aiActioned, agentActioned }]`
Legend on right side with square swatches.

### `AgentWorkloadCard({ eaData })` + `AgentWorkloadRow({ agent, teamAgent })`
Compact card with 6 agent rows. Each row:
- Avatar circle (26px, agent color, white initials)
- Agent name (13px, 110px truncated)
- Sparkline area chart (32px tall, no axes) from `TEAM_DATA.agents[].daily`
- SLA % badge — green pill for healthy, red pill for < `SLA_DANGER_THRESHOLD` (85)

Agents below threshold get danger-colored sparkline + red badge.
Tooltip renders via `createPortal` to `document.body` to escape `overflow: hidden` on the grid slot. Shows: agent name, open count, resolved count, SLA health %, CSAT.

Data join: iterates `eaData.agentSlaHealth` (sorted by SLA desc), looks up `TEAM_DATA.agents` by name for daily array.

### `PeriodFilterButton({ value, onChange })`
EA-only filter button replacing the pill toggle. Shows filter icon + selected period + chevron.
Clicking opens a flyout menu with checkmark on active option. Options from `OVERVIEW_PERIODS`.

### `SlaBrechesCard({ eaData })` (currently hidden in EA)
Bar chart with `ReferenceArea` highlights for breach weeks. Not currently used in any visible layout but still defined.

---

## Team tab — Vision only

`TeamTab()` — only rendered for Vision version.

- `AgentDropdown` toggles between aggregate (All Agents) and per-agent mode.
- KPI strip: 4 cards — switches between aggregate and per-agent values.
- Horizontally scrollable workload timeline: `AreaChart` per agent, danger highlight above capacity (`WL_THRESHOLD = 34`), portal tooltip on hover.
- Data: `TEAM_DATA` from `src/data/dashboard.js` (not period-keyed).

---

## Data structure — `src/data/dashboard.js`

### `DASHBOARD_DATA` — `[queueId][timePeriod]`

**Queue keys**: `'all'` | `'it'` | `'hr'`
**Period keys**: `'This week'` | `'This month'` | `'Last 3 months'`

Each `[queueId][timePeriod]` object:

```js
{
  kpis: [{ label, value, trend, trendGood, spark[], description }],  // 5 items
  ticketsByCategory: [{ name, value, color }],   // 3 items (all/hr) or 4 (it)
  backlogTrend: [{ month, count, created, resolved }],
  weeklyVolume: [{ day, Deflected, Resolved }],
  automationCoverage: { total, aiResolved, ruleBased },
}
```

### `EA_OVERVIEW_DATA` — `[timePeriod]`

**Period keys**: `'This week'` | `'This month'` | `'Last 3 months'`

Each period object:

```js
{
  resolutionTime:        [{ topic, aiDeflected, agentHandled }],     // 8 items (by topic)
  intakeChannels:        [{ name, value, color }],                   // 3 items: Portal / Email / Slack
  teamWorkloadBySla:     [{ week, resolved, breaches }],
  slaBreachWeeks:        string[],                                   // [] for This week
  deflectedVsEscalated:  [{ name, value, color }],                  // 3 items (legacy, kept in data)
  deflectionByCategory:  [{ category, deflected, escalated, open }], // 8 items (by topic)
  agentSlaHealth:        [{ name, initials, color, slaHealth }],     // 6 agents, sorted by SLA desc
  csatTrend:             [{ week, score, teamAvg }],
  backlogGrowth:         [{ month, created, aiActioned, agentActioned }],
}
```

**8 ticket topics** (shared between `deflectionByCategory` and `resolutionTime`):
Access & Auth, Hardware, Network, Software, Onboarding, Email & Comms, Printing, Other

### `TEAM_DATA` (period-agnostic)

```js
{
  todayIndex: 32,
  dates: string[],       // 40 weekday labels
  summary: { totalOpen, avgCsat, slaBreaches, resolvedThisWeek },
  agents: [{
    id, name, initials, color,
    daily: number[],     // 40 values — daily open ticket count
    csat, avgResolution, resolvedThisWeek, slaHealth
  }]                     // 6 agents
}
```

### Other exports

| Export | Used by | Shape |
|---|---|---|
| `TICKET_TOPICS` | Vision `TopicVolumeCard` | `[{ name, count, sla, spark[] }]` — 8 items |
| `TICKET_RESOLUTION_BY_TYPE` | Vision `TicketResolutionTable` | `[{ type, total, aiSelf, aiAssisted, humanOnly, avgTime }]` |
| `KB_PERFORMANCE` | Vision cards | `{ deflectionRate, articlesPublished, searchHitRate, topArticles[] }` |
| `QUEUE_OPTIONS` | Tab bar, `QueueDropdown` | `[{ id, label }]` — all / it / hr |

### Color constants (used in chart data)

```js
const BLUE   = '#4273D1'; // --selected-background-strong
const GREEN  = '#5DA182'; // --success-background-strong
const AMBER  = '#ECBD85'; // --warning-background-strong
const ROSE   = '#D43D5D'; // --danger-background-strong
const PURPLE = '#7C5EA8'; // muted purple (no token)
```

### Color usage in charts

| Meaning | Token / value |
|---|---|
| AI deflected / AI actioned | `var(--selected-background-strong)` (blue) |
| Escalated to agent | `var(--danger-background-strong)` (red) |
| Open / unresolved | `var(--warning-background-strong)` (amber) |
| Agent handled / actioned | `var(--success-background-strong)` (green) |
| Created (line) | `var(--warning-background-strong)` (amber, dashed) |

---

## Chart card shell

`ChartCardShell` (`src/components/charts/ChartCardShell.jsx`) wraps all chart cards:
- Padding: `20px 24px 24px` (24px bottom)
- Gap between title and body: `24px`
- Body: `flex-direction: column; justify-content: flex-end` (anchors chart to bottom)
- Optional: `filterCount`, `showSeeAll`, `showMore` footer elements

---

## Draggable chart grid

`DraggableChartGrid({ items })` wraps `react-grid-layout` (imported from `react-grid-layout/legacy`).
Each item: `{ id, layout: { x, y, w, h, minH }, chart: <JSX> }`.
12-column grid, `rowHeight: 34`, `compactType: "vertical"`.
Each grid slot has `overflow: hidden` — tooltips that need to escape must use `createPortal`.

---

## How to extend

### Add a new chart to MVP or EA
1. Add a new item to the `items` array in `OverviewMVP` or `OverviewEA` with a unique `id`, a `layout` object, and a `chart` JSX.
2. If the chart needs new data, add the field to `EA_OVERVIEW_DATA` across all 3 periods (and `DASHBOARD_DATA` if queue-specific).
3. For tooltips that may be clipped, use `createPortal(tooltip, document.body)` with a container ref for positioning.

### Add a new time period
1. Add the label to `OVERVIEW_PERIODS` in `DashboardView.jsx`.
2. Add a matching key to every `DASHBOARD_DATA[queue]` object (all 3 queues) and to `EA_OVERVIEW_DATA`.

### Add a new queue
1. Add `{ id, label }` to `QUEUE_OPTIONS` in `dashboard.js`.
2. Add a matching key with all 3 period variants to `DASHBOARD_DATA`.

### Add a new ticket topic
1. Update all `deflectionByCategory` and `resolutionTime` arrays in `EA_OVERVIEW_DATA` (all 3 periods).
2. Update `TICKET_TOPICS` if used by Vision.

### Version-gate a new Overview chart
Use the existing gate pattern; never gate by role when intent is version difference:
```jsx
{(version === 'ea' || version === 'vision') && <NewChart />}
```
