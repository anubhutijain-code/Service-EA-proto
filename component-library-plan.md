# Component library plan

## Goal

Ship a production-quality component library for this prototype — pixel-perfect, accessible, dark-mode-ready — without blocking on a full migration of the existing `src/components/` tree. Pages adopt the library as they are restructured.

## Approach: lean foundation + lazy growth

1. Build a minimum foundation upfront (~2–3 days): tokens, utilities, catalog, one canonical primitive as template, plus ~6 primitives every page will need.
2. Grow the library on demand as pages are restructured. Each restructure pulls in 2–4 new primitives, built in context of real usage.
3. **No migration of existing pages.** The old `src/components/` tree is frozen; it only gets replaced when a page is restructured.

## Stack (locked)

- **JS + React** — no TypeScript, consistent with existing repo.
- **SCSS modules + SUIT CSS naming** (`Component--variant`, `Component--size`) — per-component pixel control, co-located styles.
- **CSS custom properties for tokens** — hand-written `tokens.scss` (light + dark). No Style Dictionary yet.
- **Ariakit** (`@ariakit/react`) for headless behavior — a11y on every interactive primitive.
- **Lucide** (`lucide-react`) for icons — tree-shakeable, MIT, zero setup.
- **Ladle** (`@ladle/react`) for the component catalog and tuning loop.
- **axe-core** (`@axe-core/react`) in dev for a11y verification.

## Directory layout

```
src/ui/
├── tokens/
│   └── tokens.scss           # CSS vars, light + dark
├── primitives/
│   └── button/
│       ├── button.jsx
│       ├── button.module.scss
│       └── button.stories.jsx
├── hooks/
│   ├── useMergeRefs.js
│   └── useEventCallback.js
├── util/
│   └── cx.js
└── index.js                  # barrel export
```

`src/components/` and `src/components/ui/` stay as they are; they are the frozen legacy tree.

## Phased plan

### Phase 0 — Foundation ✅ DONE

- [x] Install: `@ariakit/react`, `sass`, `clsx`, `@ladle/react`, `lucide-react`, `@axe-core/react`.
- [x] Scaffold `src/ui/` per layout above.
- [x] Hand-write `src/ui/tokens/tokens.scss`:
  - [x] Port values from current `src/styles/tokens.css` (colors, shadows, motion).
  - [x] Add scales CLAUDE.md encoded as prose: typography (incl. KPI-number recipe), spacing (0–9 = 0/4/8/12/16/20/24/32/48/64), radius (sm/md/lg/xl/full), z-index (nav=50, sidebar=40, overlay=60, modal=70, tooltip=80, toast=90), focus ring.
  - [x] Dark theme via `[data-theme="dark"]`.
- [x] Utilities: `cx.js` (clsx wrapper), `useMergeRefs.js`, `useEventCallback.js`.
- [x] Ladle running with dark-mode toggle wired to `[data-theme]` on html root (cmd+T).
- [ ] Font loading `font-display: optional` — **skipped**: SF Pro is a system font here, no `@font-face` loaded, so FOIT/FOUT doesn't apply.
- [x] Build **`Button`** end-to-end as canonical template: Ariakit `Button` base, SCSS module with SUIT naming, variants (primary/secondary/subtle/ghost) × sizes (sm/md/lg/icon) × sentiments (neutral/danger) × states (disabled/loading/active), polymorphic `render` prop, focus ring via box-shadow (no layout shift), motion tokens wired to transitions, `.stories.jsx` with Matrix + PolymorphicLink, keyboard verified.

### Phase 1 — Primitives every page needs ✅ DONE

- [x] Typography: `Heading` (level 1–6 + size override), `Paragraph` (sm/md/lg), `InlineText` (xs/sm/md/lg); shared weight & tone modifiers.
- [x] Layout: `Stack` / `HStack` / `VStack` — gap mapped to space-N tokens, align/justify/wrap/as.
- [x] `Card` — padding (incl. `md` = 18/20 CLAUDE.md KPI recipe), elevation, interactive hover lift.
- [x] `Icon` — Lucide wrapper, size/tone/stroke mapped to tokens, decorative by default.
- [x] `Badge` — neutral/success/warning/danger/info × sm/md. Explicit API, no auto-derive.
- [x] `Divider` — horizontal/vertical, default/strong tone, `role="separator"`.

Barrel `src/ui/index.js` exports all primitives + utilities.

**Foundation complete.** Ready for iteration in Ladle (`npm run ladle`) — primitives can be tuned in isolation with light + dark parity.

### Phase 2 — On-demand, driven by page restructures

Each page restructure builds the primitives it needs. Expected order based on likely demand:

- `Modal` (Ariakit `Dialog` — real focus trap, esc, scroll lock).
- `Input`, `Textarea`, `Label`, `FormField` (label + helper + error wrapper).
- `Select` (Ariakit), `Menu` (Ariakit).
- `Checkbox` (Ariakit), `RadioGroup` (Ariakit), `Switch`.
- `Tooltip` (Ariakit), `Tabs` (Ariakit).
- `Toast` (via `sonner`).
- Product-shaped primitives (extracted from the current prototype's repeated inline patterns):
  - `KPIStat` — the 48/400/56 number + trend row.
  - `ListRow` — 48px interactive row with pills + title + trailing meta.
  - `SectionHeader` — sentence case + optional trailing action.
  - `PageShell` — `32px 32px 64px` inset.
  - `EmptyState`, `Tag`.

## Quality bar (every primitive)

- SCSS module, SUIT naming, no hex literals — all values reference tokens.
- Ariakit for interactive behavior (focus, keyboard, ARIA).
- Light + dark mode both verified in Ladle.
- `.stories.jsx` covering variants × sizes × states.
- axe-core zero violations.
- Keyboard spot-check: Tab, Shift-Tab, Enter, Space, Esc where applicable.
- Focus ring uses outline-offset + box-shadow (no layout shift).
- Uses motion tokens for any transitions.

## Known gaps (small, non-blocking)

- **`src/ui/tokens/tokens.scss` not imported into the main app yet.** Tokens load via `.ladle/components.jsx` for the catalog. When a primitive is first used in a restructured page, add one line to `src/main.jsx`: `import "./ui/tokens/tokens.scss";`. Legacy `src/styles/tokens.css` covers color/shadow/motion but not the new typography, spacing, radius, z-index, or focus-ring scales.
- **axe-core not wired into Ladle yet.** Primitives are built a11y-clean via Ariakit; automated verification loop is not live. Add when first story needs automated checks.

## Deferred (re-open when triggered)

These were in the more comprehensive plans considered earlier; cut for scope, not quality. Re-open when the listed trigger occurs.

| Item | Trigger to re-open |
|---|---|
| Migration sweep of existing `src/components/` | User explicitly requests it, or a page is reused rather than restructured. |
| Style Dictionary pipeline (JSON → CSS/SCSS) | Figma / Tokens Studio sync becomes a need; multi-platform output required. Current `tokens.scss` is structured enough to port cleanly. |
| Playwright visual regression + baselines | Library stabilizes; visual drift becomes a real risk during token changes. |
| Chromatic (hosted visual review) | Team grows beyond one reviewer; async design review UX becomes valuable. |
| TypeScript on primitives | Prop-shape drift across feature components becomes painful to debug; primitive surface area grows past ~20. |
| Density modes (compact/comfortable) | Product decision to support compact UI. Token plumbing needs a small retrofit, not a rewrite. |
| Custom SVG icon sprite | Branding demands custom glyphs beyond Lucide's set. |
| Build all ~20 primitives upfront before any page work | Never — lazy growth is the chosen path. |
| `src/tokens.js` consolidation & deletion | When a restructured page drops all imports of it. |
| `src/App.css` cleanup (leftover Vite boilerplate) | Anytime — trivial, low risk. Can fold into Phase 0 if convenient. |

## Open decisions

(none — all locked)

## Referenced docs

- [`sol-replicate.md`](./sol-replicate.md) — architectural inspiration: Sol's 5-layer stack, Ariakit rationale, IP posture.
- [`CLAUDE.md`](./CLAUDE.md) — current design conventions (KPI card recipe, list row pattern, spacing, secondary nav layout) — these inform token scales and product-shaped primitives.
