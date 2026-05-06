---
description: Reference for the My Performance page — structure, metrics, and layout. Identical across MVP/EA/Vision.
---

# performance-page

Emit the structure and metrics of the **My Performance** page without re-reading the codebase.
Use the reference below as the authoritative snapshot. If the user says the page has changed, update this file to match.

---

## Quick facts

- **Component**: `src/components/AgentPerformanceView.jsx`
- **Route**: `/my-performance`
- **Version gating**: **NONE** — the page is identical across MVP, EA, and Vision. No `useVersion()` branching in the component.
- **Data**: mock, in-file constant `PERIOD_DATA` (no API, no import from `src/data/`).

### Where "performance" appears in nav

Two different views carry the word "performance" in the nav. By design they are **not the same component** — agents see individual metrics, IT admins see the team dashboard:

| Role | Nav label | Route | Component | Scope |
|------|-----------|-------|-----------|-------|
| `agent` (Marcus Lee, IT Agent) | "My performance" (Reporting section) | `/my-performance` | **`AgentPerformanceView`** | individual agent metrics vs team avg |
| `admin2` (Anubhuti Jain, IT Admin) | "Performance" (Reporting section) | `/dashboard` | **`DashboardView`** | team/service-level dashboard (Overview + Team tabs) — *intentional, not a wiring mistake* |

The rest of this document describes **`AgentPerformanceView`** only. For `DashboardView`, see `src/components/DashboardView.jsx` directly — it has its own chart grid (pie/bar/area/treemap) and KPI set.

Not shown in nav for: `admin`, `agent2`, `agent3`, `submitter`. (`admin` and `agent2` have a "Dashboard" nav item that also opens `DashboardView`, but it isn't labeled "Performance".)

---

## Page layout (top → bottom)

Page shell: `padding: '32px 32px 64px'`, scrollable vertically.

### 1. Header row

- **Title**: "My performance" — SF Pro Display, 20px, weight 500, letterSpacing 0.38px.
- **Period picker** (right-aligned segmented control):
  - Options: `This week` · `This month` · `Last month`
  - Default: `This week`
  - Selected pill uses `background: var(--surface)` with a soft shadow; unselected is transparent.

### 2. KPI cards — 4-column grid, 24px gap

Shadow card style (no border accent): `borderRadius: 10`, `padding: 18px 20px`, `boxShadow: elevation-sm → elevation-md on hover`.

Each card:
- Label (12px, text-weak) above.
- Big number — SF Pro Display, 48px, weight 400, lineHeight 56, letterSpacing 0.35px.
- Trend line below — 12px, ↑ green (`--success-text`) if `better: true`, ↓ red (`--danger-text`) if not, with `"vs team avg X"` suffix.

Four KPIs, in order:
1. **Tickets resolved** (count)
2. **CSAT score** (0–5 scale)
3. **FCR rate** (First Contact Resolution, %)
4. **MTTA** (Mean Time To Acknowledge, hours)

Values shift per period. Example — *This week*: 12 / 4.6 / 87% / 1.8h (all better than team avg). *Last month* flips all four to worse-than-team.

### 3. Trend charts — 2×2 grid, 16px gap

Each chart = one card (`border: 1px solid var(--border)`, `borderRadius: 8`, `padding: 16px 20px 12px`) containing:
- Title (14px, weight 500)
- Legend row: solid colored segment = "Me", dashed grey segment = "Team avg"
- `ResponsiveContainer` at 100px height; Recharts `LineChart` with two lines: user series (colored, solid, dots) + team series (grey, dashed, no dots).

The four charts, in order:
| # | Title | Data keys (user / team) | Color | Y domain | Unit |
|---|-------|-------------------------|-------|----------|------|
| 1 | Tickets resolved | `resolved` / `teamResolved` | `--chart-4` | `[0, 20]` | — |
| 2 | CSAT score | `csat` / `teamCsat` | `--success-text` | `[3.5, 5.0]` | — |
| 3 | FCR rate (%) | `fcr` / `teamFcr` | `#8b5cf6` | `[70, 95]` | `%` |
| 4 | MTTA (hours) | `mtta` / `teamMtta` | `--warning-background-strong` | `[1, 3.5]` | `h` |

X-axis labels vary by period: `Mon…Fri` for "This week", `Wk 6…Wk 9` for "This month", `Wk 2…Wk 5` for "Last month".

### 4. Recently resolved — flat table with column dividers

Section label: "Recently resolved" (14px, weight 500).

Table wrapper has a border on top + bottom only. Inner rows are divided by `borderBottom: 1px solid var(--border)`, and cells are divided by `borderRight` on all but the last column (flat "spreadsheet" look, no row shading).

Column widths: `80px 1fr 110px 70px 100px`.

| Column | Content | Font |
|--------|---------|------|
| Ticket | `IT-XXXX` id | 12px, text-disabled |
| Title | Short description | 13px, text, truncated ellipsis |
| Resolved | Relative timestamp (e.g., `2h ago`, `Yesterday`, `Feb 28`) | 12px, text-weak |
| Time | Duration to resolve (e.g., `45m`, `1.2h`) | 12px, text-weak |
| CSAT | 5-star rating, filled stars use `--warning-background-strong`, empty use `--border` | 11px stars |

Row height 48px; hover highlight is `background: var(--background-medium)`.

Row counts vary by period (`This week` ~7, `This month` ~11, `Last month` ~8).

---

## Metric definitions

- **Tickets resolved** — count of tickets the agent closed in the period.
- **CSAT score** — average customer satisfaction (0–5).
- **FCR rate** — % of tickets resolved on first contact without reopening or escalation.
- **MTTA** — Mean Time To Acknowledge, in hours (lower is better, so `↓` vs team avg = better).

Each KPI also appears as a trend series vs the team average so the agent can see direction over the period.

---

## Design conventions reused

- **KPI card standard** — shadow (no border accent), `borderRadius: 10`, `padding: 18px 20px`, 48px big number. Same as Overview/Team/Assets KPIs per CLAUDE.md.
- **24px gap** between KPI cards (between trend-chart grid and surrounding sections). Chart grid uses 16px gap internally.
- **Section labels** sentence case, never uppercase.
- **Colors** all via CSS tokens from `src/styles/tokens.css` (one hardcoded `#8b5cf6` for the FCR chart line — candidate for token migration).

---

## How to modify

- **Add/rename a KPI**: edit each period's `kpis` array in `PERIOD_DATA` (keep all three period buckets in sync), and add a matching `TrendChart` entry in the 2×2 grid if you want trend coverage.
- **Add a period**: add a key to `PERIOD_DATA` and to the `PERIODS` array.
- **Version-gate a metric** (future): import `useVersion` from `src/contexts/VersionContext.jsx` and wrap the KPI/chart. Currently the page is version-agnostic on purpose.
- **Add the page to another role's nav**: add a `NavItem label="My performance"` entry inside that role's nav function in `src/components/ServiceSecondaryNav.jsx`, and make sure `SERVICE_NAV_URL` in `AsanaService.jsx` already maps `'My Performance' → '/my-performance'` (it does).
