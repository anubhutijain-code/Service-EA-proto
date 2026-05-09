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
| `queueId` | `'it'` (EA), `'all'` (GA/Vision) | Queue filter — swaps all chart data |
| `activeTab` | `initialTab` | Active tab (`'Overview'` or `'Team'`) |
| `timePeriod` | `'Last 3 months'` (GA), `'This month'` (others) | Period filter — swaps all Overview chart data; `null` = "all time" cleared state |

### Data lookups (inside DashboardView)

```js
const activePeriod = timePeriod || 'Last 3 months';         // null guard for cleared filter
const data   = DASHBOARD_DATA[queueId][activePeriod];        // queue + period slice
const eaData = EA_OVERVIEW_DATA[activePeriod];               // GA-specific, period only
const total  = data.ticketsByCategory.reduce((s, d) => s + d.value, 0);
```

---

## Tabs & Controls

### Tab bar — version-gated

| Version | Tab style | Tabs shown |
|---|---|---|
| EA | Queue selector buttons | IT Tickets, HR Tickets (no "All Queues") |
| GA | Queue selector buttons | All Queues, IT Tickets, HR Tickets |
| Vision | Overview/Team tabs | Overview, Team |

### Period toggle — version-gated

| Version | Style | Default |
|---|---|---|
| EA | **Hidden** (no toggle) | This month (hardcoded) |
| GA | Filter button with flyout menu (`PeriodFilterButton`) | Last 3 months |
| Vision | Pill toggle (segmented control) | This month |

```
OVERVIEW_PERIODS = ['This week', 'This month', 'Last 3 months']
```

Condition: `version === 'vision'` shows pill toggle; `version === 'ga'` shows filter button.

### `PeriodFilterButton({ value, onChange })` (GA only)

Filter button with flyout dropdown. Key behavior:
- When `value` is set: button uses `var(--selected-background)` / `var(--selected-text)`, shows **X icon** on the right.
- When `value` is null: button uses `var(--background-medium)` / `var(--text)`, shows chevron icon.
- **X icon clears filter**: `onMouseDown` stops propagation (prevents dropdown from opening), calls `onChange(null)` — null = "all time" fallback to `'Last 3 months'` via `activePeriod` guard.
- Active option in dropdown: `var(--selected-background)` / `var(--selected-text)`.

---

## Overview Tab — version-gated

**Gate pattern:**
```jsx
{!hideTabs && activeTab === 'Overview' && version === 'ea'  && <OverviewMVP ... />}
{!hideTabs && activeTab === 'Overview' && version === 'ga'  && <OverviewEA  ... timePeriod={timePeriod} />}
{!hideTabs && activeTab === 'Overview' && version === 'vision' && <> ... </>}
```

> Note: component names (`OverviewMVP`, `OverviewEA`) are internal code names — EA version renders `OverviewMVP`, GA version renders `OverviewEA`.

---

## OverviewMVP (renders in EA version)

`OverviewMVP({ data, total, eaData })`

### KPI strip
4 cards in a `repeat(4, 1fr)` grid with `marginTop: 24` and `marginBottom: 24`.
Filtered from `data.kpis` by label: **Total Requests**, **SLA Compliance**, **Resolved by AI**, **MTTA**.
(MTTR is excluded; `data.kpis` still contains all 5.)

### Chart grid — 5 draggable cards (4-col grid, `cols=4`)

| id | Chart | Component | Data source | Layout (4-col) |
|---|---|---|---|---|
| `mvp-deflection` | Resolved vs. escalated by topics | `DeflectionByCategory` (blueScale) | `eaData.deflectionByCategory` | x:0 w:2 |
| `mvp-agent-table` | Agent workload & SLA health | `AgentWorkloadTableCard` | `eaData.agentSlaHealth` + `TEAM_DATA` | x:2 w:2 |
| `mvp-channel-intake` | Request intake vs. resolved by channel | `ChannelIntakeResolvedCard` | `eaData.channelIntakeResolved` | x:0 w:2 |
| `mvp-sla-priority` | SLA compliance by priority | `SlaPriorityCard` | `eaData.slaByPriority` | x:2 w:2 |
| `mvp-backlog` | Backlog growth — created vs actioned | `BacklogGrowthCard` (blueScale) | `eaData.backlogGrowth` | x:0 w:4 |

---

## OverviewEA (renders in GA version)

`OverviewEA({ data, total, eaData, timePeriod })`

### KPI strip
5 cards `repeat(5, 1fr)` using `DashboardKpiCard` with **inline hover** enabled.

**`DashboardKpiCard` with `inlineHover`:**
- Props: `{ label, value, trend, trendGood, secondary, hoverDetail, inlineHover }`
- On hover: value fades out (opacity 0), detail text fades in (opacity 1) — both always in DOM using `position: absolute`, `transition: 'opacity 0.2s'`.
- `gaKpiHoverDetails` map (keyed by KPI label) provides the hover text for each card.

```js
const gaKpiHoverDetails = {
  'Total Requests': `${totalCount} requests created, ${totalKpi?.secondary}`,
  'SLA Compliance': `${slaCount} requests resolved before deadline`,
  'AI resolution rate': `${aiCount} requests resolved by AI without agent`,
  'MTTR': `Avg ${mttrKpi?.value} from creation to resolution`,
  'MTTA': `Avg ${mttaKpi?.value} to first agent response on escalated requests`,
};
```

### Request volume by topic heatmap (above the draggable grid)

`TopicTrendHeatmap` is rendered **outside** `DraggableChartGrid` (above it, `gap: 48` between heatmap and grid). This allows `height: 'auto'` — the grid forces fixed heights on items.

```jsx
<ChartCardShell title="Request volume by topic" style={{ height: 'auto', gap: 48 }}>
  <TopicTrendHeatmap data={TOPIC_TREND} timePeriod={timePeriod} />
</ChartCardShell>
```

### Chart grid — 6 draggable cards (4-col grid, `cols=4`)

| id | Chart | Component | Data source | Layout |
|---|---|---|---|---|
| `ea-resolution` | Avg resolution time by topic | `BarChartCard` | `eaData.resolutionTime` | x:0, y:0, w:2, h:8 |
| `ea-intake` | Request intake by channel | `DonutChartCard` | `eaData.intakeChannels` (recolored) | x:2, y:0, w:1, h:8 |
| `ea-sla-priority` | Compliance by priority | `SlaPriorityCard` | `eaData.slaByPriority` | x:3, y:0, w:1, h:8 |
| `ea-agent-workload` | Agent workload & SLA health | `AgentWorkloadCard` | `eaData.agentSlaHealth` + `TEAM_DATA` | x:0, y:8, w:2, h:8 |
| `ea-channel-intake` | Resolution vs. escalation by channel | `ChannelIntakeResolvedCard` | `eaData.channelIntakeResolved` | x:2, y:8, w:2, h:8 |
| `ea-backlog` | Backlog growth — created vs actioned | `BacklogGrowthCard` (blueScale) | `eaData.backlogGrowth` | x:0, y:16, w:4, h:8 |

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

### `TopicTrendHeatmap({ data, timePeriod })`

Matrix heatmap: 8 topic rows × N time columns, colored by volume using an 8-step indigo scale.

**`getHeatmapConfig(timePeriod)`** — returns `{ labels, count, daily }`:
- `'This week'` → 7 columns with weekday+date labels (e.g. `"Mon 4"`), `daily: false`
- `'This month'` → 31 columns labeled `'1'`–`'31'`, `daily: true` (uses `TOPIC_TREND_DAILY`)
- `'Last 3 months'` (default/null) → 12 columns with weekly Monday-anchored labels (e.g. `"Feb 3"`), `daily: false`

**`INDIGO_SCALE`** — 8 CSS vars, index 0 = lightest, index 7 = darkest:
```js
const INDIGO_SCALE = [
  'var(--color-chart-indigo-fill-8)', // lightest
  'var(--color-chart-indigo-fill-7)',
  ...
  'var(--color-chart-indigo-fill-1)', // darkest
];
```
Normalize each cell against global max → map to 1–8 → index into `INDIGO_SCALE`.

**Cell interaction:**
- **Hover**: 1.5px inset border using `--color-chart-indigo-fill-1`; `cursor: 'pointer'`
- **Click**: toggles `selected` state `{ topic, colIndex }` — opens `HeatmapDetailPanel`
- **Selected cell**: 2px outer outline using `--color-chart-indigo-fill-1`

**Layout:**
- Topic label column: `80px` fixed width, `11px` text, `var(--text)`
- Cells: `flex: 1`, `height: 28px`, `borderRadius: 3px`, `gap: 2px`
- X-axis labels: rendered **below** the rows (not above)
- Legend: right-aligned at bottom — 8 swatches (`18×8px`, `2px radius`) from light → dark; labels "Low" and "High"

### `HeatmapDetailPanel({ topic, colLabel, cellData, onClose })`

Slide-in panel to the right of the heatmap grid. Width transitions: `width: panelOpen ? 220 : 0`, `transition: 'width 0.25s ease'`, `overflow: 'hidden'`.

**`TOPIC_MTTR`** — static map of avg resolution time per topic:
```js
const TOPIC_MTTR = {
  'Access & Auth': '2.1 hrs', 'Hardware': '4.2 hrs', 'Network': '3.1 hrs',
  'Software': '2.8 hrs', 'Onboarding': '1.8 hrs', 'Email & Comms': '1.4 hrs',
  'Printing': '2.0 hrs', 'Other': '3.5 hrs',
};
```

**Panel content:**
1. Header row: topic name + period label (e.g. "W1") + X close button
2. Total count: `28px` font, bold
3. **Single stacked bar** (full width = total): 3 color segments — AI resolved (hot-pink-1), Agent resolved (blue-green-4), Escalated (danger-background-strong); bar width proportional, `height: 10px`, `borderRadius: 5px`
4. Legend rows: colored dot + label + count for each segment
5. Divider
6. "Avg time to resolution" metric from `TOPIC_MTTR[topic]`

### `DeflectionByCategory({ eaData, blueScale = false })`
Vertical stacked bar chart — 8 ticket topics on X axis (angled -25°).
Three stacked segments:
- **AI resolved** (`deflected` dataKey) — hot-pink-1 (blueScale) or `--selected-background-strong`
- **Escalated** (`escalated` dataKey) — blue-green-4 (blueScale) or `--danger-background-strong`
- **Unresolved** (`open` dataKey) — blue-green-7 (blueScale) or `--warning-background-strong`

Card title: "Resolved vs. escalated by topics". Legend on right with sublabels.

### `BacklogGrowthCard({ data, blueScale = false })`
Stacked area chart. Three series:
- **Created** — blue-green-7 dashed line (blueScale) or `--warning-background-strong`
- **AI actioned** — hot-pink-1 stacked area (blueScale) or `--selected-background-strong`
- **Agent actioned** — blue-green-4 stacked area (blueScale) or `--success-background-strong`

### `AgentWorkloadCard({ eaData })` (GA only — sparklines)
6 agent rows: avatar, name, sparkline, SLA badge. Danger threshold: `SLA_DANGER_THRESHOLD = 85`.
Tooltip via `createPortal`.

### `AgentWorkloadTableCard({ eaData })` (EA only — table)
4-column table inside `ChartCardShell`:
- **Name** (avatar 28px + text, flex-fill)
- **Assigned** (120px, centered) — `TEAM_DATA.agents[n].daily[TEAM_DATA.todayIndex]`
- **Resolved** (120px, centered) — `TEAM_DATA.agents[n].resolvedThisWeek`
- **SLA** (120px, centered) — color-coded badge: ≥90% green, 70–89% amber, <70% red

### `ChannelIntakeResolvedCard({ eaData })` (EA + GA)
Grouped `BarChartCard`:
- **Intake** — `--color-chart-blue-green-fill-7`
- **AI resolved** — `--color-chart-hot-pink-fill-1`

Data: `eaData.channelIntakeResolved` — `[{ channel, intake, resolved }]` (3 items: Portal, Email, Slack)

### `SlaPriorityCard({ eaData })` (EA + GA)
Horizontal `BarChart` (layout="vertical"), 4 priority bars.
Each bar uses blue-green fill scale by index: `--color-chart-blue-green-fill-{i*2+1}` → fill-1/3/5/7 for P1–P4.
`LabelList` shows `%` value to the right of each bar.
Data: `eaData.slaByPriority` — `[{ priority, compliance }]` (P1 Critical → P4 Low)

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

> **Important**: Cards that need `height: 'auto'` (e.g. `TopicTrendHeatmap`) must be rendered **outside** `DraggableChartGrid` — the grid enforces fixed pixel heights on all items.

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
| Heatmap low → high volume | `--color-chart-indigo-fill-8` → `--color-chart-indigo-fill-1` |

---

## Data structure — `src/data/dashboard.js`

### `DASHBOARD_DATA` — `[queueId][timePeriod]`

**Queue keys**: `'all'` | `'it'` | `'hr'`
**Period keys**: `'This week'` | `'This month'` | `'Last 3 months'`

Each object:
```js
{
  kpis: [{ label, value, trend, trendGood, spark[], description }],  // 5 items
  // KPI labels: 'SLA Compliance', 'Total Requests', 'Resolved by AI', 'MTTR', 'MTTA'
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
  channelIntakeResolved: [{ channel, intake, resolved }],             // 3 channels
  slaByPriority:         [{ priority, compliance }],                  // 4 priorities P1–P4
}
```

### `TOPIC_TREND` (weekly heatmap data)
```js
// 12 entries, one per week
export const TOPIC_TREND = [
  { label: 'W1', 'Access & Auth': 52, 'Hardware': 38, 'Network': 29, 'Software': 44,
    'Onboarding': 16, 'Email & Comms': 21, 'Printing': 12, 'Other': 18 },
  // ... 12 total
];
```
Topics match `TICKET_TOPICS`: Access & Auth, Hardware, Network, Software, Onboarding, Email & Comms, Printing, Other.

### `TOPIC_TREND_DAILY` (monthly heatmap data, 31 days)
```js
// 31 entries for May 2026; weekday counts higher (~11–16), weekend lower (~3–5)
export const TOPIC_TREND_DAILY = [
  // May 1 (Fri): { 'Access & Auth': 9, 'Hardware': 7, ... }
  // May 4 (Mon): { 'Access & Auth': 14, 'Hardware': 10, ... }
  // ... 31 total
];
```
Used by `TopicTrendHeatmap` when `timePeriod === 'This month'` (`daily: true` from `getHeatmapConfig`).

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

### Add a new chart to EA or GA
1. Add a new item to `items` in `OverviewMVP` (EA) or `OverviewEA` (GA) with unique `id`, `layout` (4-col units), and `chart` JSX.
2. If the card needs `height: 'auto'`, render it **above** `DraggableChartGrid`, not inside it.
3. If new data is needed, add the field to `EA_OVERVIEW_DATA` across all 3 periods.
4. For tooltips that may be clipped, use `createPortal(tooltip, document.body)`.

### Add a new time period
1. Add the label to `OVERVIEW_PERIODS` in `DashboardView.jsx`.
2. Add a matching key to every `DASHBOARD_DATA[queue]` and `EA_OVERVIEW_DATA`.
3. Update `getHeatmapConfig` to handle the new period label.

### Add a new queue
1. Add `{ id, label }` to `QUEUE_OPTIONS` in `dashboard.js`.
2. Add a matching key with all 3 period variants to `DASHBOARD_DATA`.

### Version-gate a new Overview chart
```jsx
// GA + Vision only
{(version === 'ga' || version === 'vision') && <NewChart />}
// GA only
{version === 'ga' && <NewChart />}
```
