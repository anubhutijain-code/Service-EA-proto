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
| MVP | **Hidden** (no toggle) | This month (hardcoded) |
| EA | Filter button with flyout menu (`PeriodFilterButton`) | Last 3 months |
| Vision | Pill toggle (segmented control) | This month |

```
OVERVIEW_PERIODS = ['This week', 'This month', 'Last 3 months']
```

Condition: `version === 'vision'` shows pill toggle; `version === 'ea'` shows filter button.

---

## Overview Tab — version-gated

**Gate pattern:**
```jsx
{!hideTabs && activeTab === 'Overview' && version === 'mvp' && <OverviewMVP ... />}
{!hideTabs && activeTab === 'Overview' && version === 'ea'  && <OverviewEA  ... />}
{!hideTabs && activeTab === 'Overview' && version === 'vision' && <> ... </>}
```

---

## OverviewMVP

`OverviewMVP({ data, total, eaData })`

### KPI strip
4 cards in a `repeat(4, 1fr)` grid with `marginTop: 24` and `marginBottom: 24`.
Filtered from `data.kpis` by label: **Total Tickets**, **SLA Compliance**, **Resolved by AI**, **MTTA**.
(MTTR is excluded; `data.kpis` still contains all 5.)

### Chart grid — 5 draggable cards (4-col grid, `cols=4`)

| id | Chart | Component | Data source | Layout (4-col) |
|---|---|---|---|---|
| `mvp-deflection` | Resolved vs. escalated by topics | `DeflectionByCategory` (blueScale) | `eaData.deflectionByCategory` | x:0 w:2 |
| `mvp-agent-table` | Agent workload & SLA health | `AgentWorkloadTableCard` | `eaData.agentSlaHealth` + `TEAM_DATA` | x:2 w:2 |
| `mvp-channel-intake` | Ticket intake vs. resolved by channel | `ChannelIntakeResolvedCard` | `eaData.channelIntakeResolved` | x:0 w:2 |
| `mvp-sla-priority` | SLA compliance by priority | `SlaPriorityCard` | `eaData.slaByPriority` | x:2 w:2 |
| `mvp-backlog` | Backlog growth — created vs actioned | `BacklogGrowthCard` (blueScale) | `eaData.backlogGrowth` | x:0 w:4 |

---

## OverviewEA

`OverviewEA({ data, total, eaData })`

### KPI strip
5 cards `repeat(5, 1fr)`, all from `data.kpis`.

### Chart grid — 5 draggable cards (4-col grid, `cols=4`)

| id | Chart | Component | Data source | Layout (4-col) |
|---|---|---|---|---|
| `ea-deflection` | Resolved vs. escalated by topics | `DeflectionByCategory` (blueScale) | `eaData.deflectionByCategory` | x:0 w:2 |
| `ea-resolution` | Avg resolution time by topic | `BarChartCard` | `eaData.resolutionTime` | x:2 w:2 |
| `ea-intake` | Ticket intake by channel | `DonutChartCard` | `eaData.intakeChannels` (recolored) | x:0 w:2 |
| `ea-agent-workload` | Agent workload & SLA health | `AgentWorkloadCard` | `eaData.agentSlaHealth` + `TEAM_DATA` | x:2 w:2 |
| `ea-backlog` | Backlog growth — created vs actioned | `BacklogGrowthCard` (blueScale) | `eaData.backlogGrowth` | x:0 w:4 |

**Intake donut colors**: `intakeChannels` sorted descending by value, colors overridden to `--color-chart-blue-green-fill-1/4/7`.

---

## Vision — bespoke non-draggable layout

| Row | Content |
|---|---|
| KPI strip | 4× `KpiCard` from `data.kpis` |
| Full-width | `TopicVolumeCard` — treemap + 7-day sparklines from `TICKET_TOPICS` (period-agnostic) |
| 2-col | Backlog line chart (`data.backlogTrend`) + `DashIntegrationsCard` |
| Full-width | `TicketResolutionTable` — from `TICKET_RESOLUTION_BY_TYPE` (period-agnostic) |
| 2-col | `KBPerformanceCard` + `KBOptimizationsCard` — from `KB_PERFORMANCE` (period-agnostic) |

---

## Custom chart components (in DashboardView.jsx)

### `DeflectionByCategory({ eaData, blueScale = false })`
Vertical stacked bar chart — 8 ticket topics on X axis (angled -25°).
Three stacked segments:
- **Resolved by AI** (`deflected` dataKey) — hot-pink-1 (blueScale) or `--selected-background-strong`
- **Escalated** (`escalated` dataKey) — blue-green-4 (blueScale) or `--danger-background-strong`
- **Unresolved** (`open` dataKey) — blue-green-7 (blueScale) or `--warning-background-strong`

Card title: "Resolved vs. escalated by topics". Legend on right with sublabels.

### `BacklogGrowthCard({ data, blueScale = false })`
Stacked area chart. Three series:
- **Created** — blue-green-7 dashed line (blueScale) or `--warning-background-strong`
- **AI actioned** — hot-pink-1 stacked area (blueScale) or `--selected-background-strong`
- **Agent actioned** — blue-green-4 stacked area (blueScale) or `--success-background-strong`

### `AgentWorkloadCard({ eaData })` (EA only — sparklines)
6 agent rows: avatar, name, sparkline, SLA badge. Danger threshold: `SLA_DANGER_THRESHOLD = 85`.
Tooltip via `createPortal`.

### `AgentWorkloadTableCard({ eaData })` (MVP only — table)
4-column table inside `ChartCardShell`:
- **Name** (avatar 28px + text, flex-fill)
- **Assigned** (120px, centered) — `TEAM_DATA.agents[n].daily[TEAM_DATA.todayIndex]`
- **Resolved** (120px, centered) — `TEAM_DATA.agents[n].resolvedThisWeek`
- **SLA** (120px, centered) — color-coded badge: ≥90% green, 70–89% amber, <70% red

### `ChannelIntakeResolvedCard({ eaData })` (MVP only)
Grouped `BarChartCard`:
- **Intake** — `--color-chart-blue-green-fill-7`
- **Resolved by AI** — `--color-chart-hot-pink-fill-1`

Data: `eaData.channelIntakeResolved` — `[{ channel, intake, resolved }]` (3 items: Portal, Email, Slack)

### `SlaPriorityCard({ eaData })` (MVP only)
Horizontal `BarChart` (layout="vertical"), 4 priority bars.
Each bar uses blue-green fill scale by index: `--color-chart-blue-green-fill-{i*2+1}` → fill-1/3/5/7 for P1–P4.
`LabelList` shows `%` value to the right of each bar.
Data: `eaData.slaByPriority` — `[{ priority, compliance }]` (P1 Critical → P4 Low)

### `PeriodFilterButton({ value, onChange })` (EA only)
Filter button with flyout menu. Options from `OVERVIEW_PERIODS`.

---

## Draggable chart grid

`DraggableChartGrid({ items })` wraps `react-grid-layout` (from `react-grid-layout/legacy`).
Each item: `{ id, layout: { x, y, w, h, minH, minW }, chart: <JSX> }`.

**4-column grid** (`cols=4`), `rowHeight=34`, `margin=[24,16]`, `compactType="vertical"`.

Column snap points:
| w | Visual width |
|---|---|
| 1 | 25% |
| 2 | 50% |
| 3 | 75% |
| 4 | 100% |

Each grid slot has `overflow: hidden` — tooltips that escape must use `createPortal`.

---

## Color language

| Meaning | Token |
|---|---|
| AI resolved / AI actioned | `--color-chart-hot-pink-fill-1` |
| Escalated / agent actioned | `--color-chart-blue-green-fill-4` |
| Open / unresolved / created (dashed) | `--color-chart-blue-green-fill-7` |
| Agent handled (resolution time) | `--color-chart-blue-green-fill-1` |
| Intake (channel chart) | `--color-chart-blue-green-fill-7` |
| SLA priority bars (P1→P4) | `--color-chart-blue-green-fill-1/3/5/7` |
| Intake donut (by volume, largest→smallest) | `--color-chart-blue-green-fill-1/4/7` |

---

## Data structure — `src/data/dashboard.js`

### `DASHBOARD_DATA` — `[queueId][timePeriod]`

**Queue keys**: `'all'` | `'it'` | `'hr'`
**Period keys**: `'This week'` | `'This month'` | `'Last 3 months'`

Each object:
```js
{
  kpis: [{ label, value, trend, trendGood, spark[], description }],  // 5 items
  // KPI labels: 'SLA Compliance', 'Total Tickets', 'Resolved by AI', 'MTTR', 'MTTA'
  ticketsByCategory: [{ name, value, color }],
  backlogTrend: [{ month, count, created, resolved }],
  weeklyVolume: [{ day, Deflected, Resolved }],
  automationCoverage: { total, aiResolved, ruleBased },
}
```

### `EA_OVERVIEW_DATA` — `[timePeriod]`

Each period object:
```js
{
  resolutionTime:        [{ topic, aiDeflected, agentHandled }],      // 8 topics
  intakeChannels:        [{ name, value, color }],                    // Portal / Email / Slack
  teamWorkloadBySla:     [{ week, resolved, breaches }],
  slaBreachWeeks:        string[],
  deflectedVsEscalated:  [{ name, value, color }],                   // legacy, kept in data
  deflectionByCategory:  [{ category, deflected, escalated, open }], // 8 topics
  agentSlaHealth:        [{ name, initials, color, slaHealth }],      // 6 agents, sorted SLA desc
  csatTrend:             [{ week, score, teamAvg }],
  backlogGrowth:         [{ month, created, aiActioned, agentActioned }],
  channelIntakeResolved: [{ channel, intake, resolved }],             // 3 channels (MVP charts)
  slaByPriority:         [{ priority, compliance }],                  // 4 priorities P1–P4 (MVP charts)
}
```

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

---

## How to extend

### Add a new chart to MVP or EA
1. Add a new item to `items` in `OverviewMVP` or `OverviewEA` with unique `id`, `layout` (4-col units), and `chart` JSX.
2. If new data is needed, add the field to `EA_OVERVIEW_DATA` across all 3 periods.
3. For tooltips that may be clipped, use `createPortal(tooltip, document.body)`.

### Add a new time period
1. Add the label to `OVERVIEW_PERIODS` in `DashboardView.jsx`.
2. Add a matching key to every `DASHBOARD_DATA[queue]` and `EA_OVERVIEW_DATA`.

### Add a new queue
1. Add `{ id, label }` to `QUEUE_OPTIONS` in `dashboard.js`.
2. Add a matching key with all 3 period variants to `DASHBOARD_DATA`.

### Version-gate a new Overview chart
```jsx
{(version === 'ea' || version === 'vision') && <NewChart />}
```
