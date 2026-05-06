---
description: Reusable reporting chart components (MetricCard, BarChartCard, DonutChartCard, AreaChartCard) — the canonical chart vocabulary for MVP and EA dashboards.
---

# chart-components

Canonical chart vocabulary for the **MVP** and **EA** versions of the prototype. Use these components anywhere you'd otherwise hand-roll a Recharts chart — they enforce consistent card chrome, design tokens, typography, and footer affordances.

---

## Scope

- **Use in MVP and EA dashboards.** Vision may keep its own bespoke compositions (treemaps, integration logos, etc.) where those are load-bearing for the Vision story.
- First consumer: `OverviewMVP` inside `src/components/DashboardView.jsx`. Gated with `version === 'mvp'`.
- EA is expected to adopt the same vocabulary — repeat the gate pattern with `(version === 'ea' || version === 'mvp')` when extending.

---

## Files

Under `src/components/charts/`:

| File | Export | Purpose |
|---|---|---|
| `ChartCardShell.jsx` | default `ChartCardShell`, named `FilterChip`, `MoreLink`, `SeeAllButton` | Shared chrome: card container + title + footer with optional filter chip / + more / See all |
| `BarChartCard.jsx` | default | Grouped 2-series bar chart with value labels + right-side legend |
| `DonutChartCard.jsx` | default | Donut chart with center label + stacked swatch legend |
| `AreaChartCard.jsx` | default | Layered area (actual over reference/target baseline) + 45° rotated X ticks |
| `MetricCard.jsx` | default | Centered single-number KPI card |
| `index.js` | barrel | Re-exports everything above |

**Always import from the barrel**, not the individual files:

```jsx
import { MetricCard, BarChartCard, DonutChartCard, AreaChartCard } from './charts';
// or from any nested path:
import { BarChartCard } from '../charts';
```

---

## Visual anatomy (shared chrome)

Every chart card has:

1. **Title** — top-left, 16px SFT weight 500, letterSpacing -0.32px. (MetricCard uses 14px and centered.)
2. **Body** — the chart itself, flex-grown.
3. **Footer row** (renders only if any of `filterCount` / `showSeeAll` / `showMore` is set):
   - Left: `FilterChip` pill (`1 Filter`, `2 Filters`, …) — placeholder, non-interactive.
   - Right: `+ more` link and/or `See all` outline button.

Card: `background: var(--surface)`, `border: 1px solid var(--border)`, `borderRadius: 10`, `padding: 20px 24px`, `boxShadow: var(--elevation-sm)`. 16px vertical gaps between header/body/footer.

---

## Component API

### `MetricCard`

Single big-number KPI card. Use for top-of-dashboard strips.

```jsx
<MetricCard
  title="SLA Compliance"         // required
  value="94%"                    // required — string or number
  sublabel="+3% vs last month"   // optional — trend text under the number
  filterCount={1}                // optional — renders filter chip centered in footer
  style={{ minHeight: 180 }}     // optional style overrides on the outer card
/>
```

- Title: 14px SFT weight 500, centered.
- Value: 48px SFD weight 400, centered, `fontFeatureSettings: "'liga' off, 'clig' off"`.
- Sublabel: 12px text-weak.
- No `showSeeAll` / `showMore` support (by design — they don't appear in the reference).

### `BarChartCard`

Grouped two-series bar chart.

```jsx
<BarChartCard
  title="Tickets by day — deflected vs resolved"
  data={data.weeklyVolume}                  // array of rows
  xKey="day"                                // row field for X-axis category
  seriesA={{
    key: 'Resolved',                         // row field for bar A height
    label: 'Resolved',                       // legend primary text
    sublabel: 'Count, by day',               // optional — legend secondary text
    color: 'var(--selected-background-strong)'  // optional — defaults to --selected-background-strong
  }}
  seriesB={{
    key: 'Deflected',
    label: 'Deflected',
    sublabel: 'Count, by day',
    color: 'var(--success-background-strong)'   // optional — defaults to --success-background-strong
  }}
  height={260}                              // optional — default 260
  filterCount={1}
  showSeeAll
  showMore
/>
```

- Series colors: default palette is `--selected-background-strong` (blue) and `--success-background-strong` (green). Override with tokens — do not pass raw hex.
- Value labels appear above each bar automatically (11px text).
- Legend renders on the **right** of the chart in a 140px column with swatch + label + sublabel.

### `DonutChartCard`

```jsx
<DonutChartCard
  title="Tickets by category"
  data={data.ticketsByCategory}    // [{ name, value, color? }]
  valueKey="value"                  // default 'value'
  nameKey="name"                    // default 'name'
  centerLabel={289}                 // optional — rendered via absolute overlay in SFD 32
  centerSublabel="tickets"          // optional — 12px text-weak below center label
  colors={[...]}                    // optional — override the default palette
  height={260}
  filterCount={1}
  showMore
/>
```

- If a data row has its own `color` field it wins; otherwise the `colors` prop is cycled; otherwise the default semantic palette cycles through `--selected-background-strong`, `--success-background-strong`, `--danger-background-strong`, `--warning-background-strong`, `--chart-4`, `--chart-6`.
- **Why semantic tokens, not `--chart-1/3/5/7`?** The `--chart-N` tokens are all blues by design — using them as the default would produce a monochrome donut. Semantic tokens give proper category distinction. If you need blue-gradient intent (e.g. a ranked category), pass `colors={['var(--chart-0)', 'var(--chart-2)', 'var(--chart-4)', 'var(--chart-6)']}` explicitly.
- Inner radius is 60% of outer (classic donut look). Slice stroke is `var(--surface)` at 2px to give slice separation.

### `AreaChartCard`

Actual vs reference/target, both layered as filled areas.

```jsx
<AreaChartCard
  title="Backlog over time vs target"
  data={backlogWithTarget}        // rows must include BOTH actualKey and referenceKey
  xKey="month"
  actualKey="count"                // foreground, solid, 85% opacity
  actualLabel="Actual backlog"
  referenceKey="target"            // background, faint band
  referenceLabel="Target ceiling"
  yUnit="k"                        // optional — 'k' formats thousands in ticks + tooltip
  yAxisLabel="Tickets (open)"      // optional — small label in top-left of plot area
  height={260}
  filterCount={1}
  showSeeAll
  showMore
/>
```

- Colors: actual uses `--selected-background-strong`; reference uses `--selected-background` (same hue, faint). Not currently overridable — if you need a different hue open a PR that parameterizes it.
- X-axis ticks render at -45° angle — good for dense date labels. `interval={0}` so every label shows.
- Inline legend (actual + reference swatches) is absolutely positioned in the bottom-right of the plot area — does NOT use the footer row.

### `ChartCardShell` (for composition)

If the 4 chart types don't fit, wrap a custom chart in the shell to keep chrome consistent:

```jsx
import ChartCardShell from './charts/ChartCardShell';

<ChartCardShell title="Custom chart" filterCount={1} showSeeAll>
  <ResponsiveContainer width="100%" height={240}>
    {/* your Recharts composition */}
  </ResponsiveContainer>
</ChartCardShell>
```

Use `bodyStyle` to tweak the inner layout (e.g., `bodyStyle={{ display: 'flex', gap: 16 }}` if you need a side-by-side chart + legend composition).

---

## Design tokens used

All tokens come from `src/styles/tokens.css` and work in dark mode automatically.

| Purpose | Token |
|---|---|
| Card background | `--surface` |
| Card border | `--border` |
| Card shadow | `--elevation-sm` (body), `--shadow-md` (tooltips) |
| Primary text | `--text` |
| Secondary text | `--text-weak` |
| Tick / axis text | `--text-disabled` |
| Primary series (bar A, area actual) | `--selected-background-strong` |
| Secondary series (bar B) | `--success-background-strong` |
| Reference / target area | `--selected-background` |
| Donut default palette | `--selected-background-strong`, `--success-background-strong`, `--danger-background-strong`, `--warning-background-strong`, `--chart-4`, `--chart-6` |
| Filter chip background | `--surface` (pill on white card) |
| Tooltip background | `--surface` |

**Never use hardcoded hex values in chart components.** If a needed color doesn't have a token, either add one to `tokens.css` (with a dark-mode counterpart) or use the closest semantic token.

---

## Typography

Import from `src/constants/typography.js`:

```js
import { SFT, SFD } from '../../constants/typography';
```

- **SFT** — SF Pro Text: body, labels, axis ticks, legend text (11–14px).
- **SFD** — SF Pro Display: large numbers (32px center label, 48px MetricCard value).
- All large numbers set `fontFeatureSettings: "'liga' off, 'clig' off"` for consistent digit rendering.

Do not redefine these font stacks inline in chart components.

---

## Gating pattern

When adding these to a versioned render path, gate with `useVersion()`:

```jsx
import { useVersion } from '../contexts/VersionContext';
import { MetricCard, BarChartCard } from './charts';

function MyView() {
  const { version } = useVersion();
  const mvpOrEa = version === 'mvp' || version === 'ea';

  return mvpOrEa
    ? <NewLayout />      // uses the chart components
    : <VisionLayout />;  // existing Vision-only composition
}
```

Keep Vision's bespoke compositions untouched unless the product explicitly asks for a unified layout.

---

## Where this is used today

- `src/components/DashboardView.jsx` → local `OverviewMVP` function (~L1112) → rendered when `version === 'mvp'` && `activeTab === 'Overview'`. IT admin (`admin2`) reaches this via **Performance** in the secondary nav.

Add more consumers here as they land.

---

## How to extend

1. **Add a new chart type** — create `src/components/charts/FooChartCard.jsx` that wraps a Recharts primitive with `ChartCardShell`. Mirror the API shape of the existing cards (required `title` + `data`, optional `filterCount`/`showSeeAll`/`showMore`/`style`). Add to `index.js`.
2. **Add a new chart consumer** — import from the barrel, pass data from `src/data/dashboard.js`, and gate with `useVersion()` if the view is version-specific.
3. **Add a new token** — edit `src/styles/tokens.css` in both the `:root` (light) and `[data-theme="dark"]` blocks. Never hardcode hex in a chart component.

---

## Non-goals

- Wiring the filter chip / "See all" / "+ more" to real interactions. They are intentional visual placeholders to match the Asana reporting aesthetic.
- Generic chart primitives beyond these 4 shapes. Add new card types only when a second real consumer needs them.
- Replacing `DashboardView`'s Vision-only content (treemap, integrations card, KB cards). Keep those as-is.
