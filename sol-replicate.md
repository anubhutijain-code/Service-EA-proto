# Lightweight Component Library for Prototype Repo — "Middle Path" Plan

## Context

The user is building a prototype in a separate repo (outside the Asana monorepo). They want a component library that captures the rigor of Asana's Sol design system (accessibility, token-driven theming, headless hook pattern) without dragging in Sol's coupling points — `UiServiceSet`, Bazel, GraphQL fragment defs, and internal SCSS pipelines.

**Chosen approach (the "middle path"):**
- Stack: JavaScript + React (mostly JS, not TS)
- Styling: SCSS Modules
- Sourcing strategy: Port Sol's token JSON + re-implement base hooks using **Ariakit** as the upstream source (which Sol itself is forked from — this is the cleanest IP path and gets you ongoing upstream maintenance)
- Scope: ~20 components (core primitives + form controls)

**Why Ariakit over hand-rolled hooks:** Sol's headless layer (`createComponent`, `createHook`, `useCommand`, polymorphic `as` prop) is a fork of Ariakit. Using Ariakit directly gets you the same API surface Sol internally uses, actively maintained, and with no IP concerns. You skip the hardest part of Sol (ARIA correctness) while still matching its architectural shape.

---

## Target Architecture

Mirrors Sol's 5-layer stack, minus the service injection layer:

```
Layer 4: Product components       (prototype screens import from here)
Layer 3: Composed components      (Button, TextInput, Modal — your public API)
Layer 2: Presentation + SCSS      (themeable SCSS modules driven by tokens)
Layer 1: Ariakit primitives       (Button, Dialog, Tab, Combobox — headless)
Layer 0: Design tokens (CSS vars) (generated from JSON via Style Dictionary)
```

Notable simplifications vs Sol:
- **No `UiServiceSet`** — components take plain props; localization becomes an optional `labels` prop on complex components
- **No GraphQL fragment defs** — components are pure view
- **No Bazel** — standard npm/yarn + a build tool of your choice

---

## Step-by-Step Plan

### Phase 1 — Repo scaffold & tooling (½ day)

**Directory layout:**
```
prototype-repo/
├── src/
│   ├── ui/                    # the component library
│   │   ├── tokens/            # generated CSS variables
│   │   ├── primitives/        # Button, Input, Modal, etc.
│   │   ├── hooks/             # useMergeRefs, useEventCallback, etc.
│   │   ├── util/              # cx(), classnames helper
│   │   └── index.js           # barrel export
│   └── app/                   # prototype screens
├── tokens/
│   ├── definitions/           # JSON source (ported from Sol)
│   └── build.js               # Style Dictionary build script
└── package.json
```

**Dependencies to add:**
- `@ariakit/react` — headless base components & hooks (the real source Sol is forked from)
- `clsx` — class name composition (replaces Sol's `cx()` util)
- `style-dictionary` — token JSON → CSS variables
- `sass` — for SCSS modules
- Framework-specific SCSS-modules support (Vite: built-in; CRA: built-in; Next.js: built-in)

### Phase 2 — Token pipeline (1 day)

Reference: [`asana2/tools/web/style_dictionary/color_tokens/definitions/`](/Users/hanyugong/sandbox/asana/asana2/asana/.claude/worktrees/bold-greider/asana2/tools/web/style_dictionary/color_tokens/definitions/) for the schema shape: `color > feature > sentiment > usage > prominence > interaction > status`.

**Do:**
1. Write your own token JSON following a flattened version of Sol's schema. Focus on: color (default/hover/active/focus/disabled × primary/secondary/danger/success), spacing (0/4/8/12/16/24/32/48), sizing (xs/sm/md/lg/xl), border-radius, z-index.
2. Configure `style-dictionary` to output:
   - `tokens.css` — `:root { --color-primary-background-strong: #...; }` + `[data-theme="dark"]` selector for dark mode
   - Optionally `tokens.scss` — `@use` partial if you want `$variables` in SCSS modules
3. Include `tokens.css` once at the app root.

**Validation:** `document.documentElement.style.getPropertyValue('--color-primary-background-strong')` returns a hex value.

### Phase 3 — Utility hooks (½ day)

Port these small JS-safe helpers (write from scratch, ~20 lines each):
- `useMergeRefs(...refs)` — merge forwarded ref with local ref
- `useEventCallback(fn)` — stable callback ref (equivalent to Sol's `util/useEventCallback`)
- `cx(...args)` — thin wrapper over `clsx`

These live in `src/ui/hooks/` and `src/ui/util/`. No copying from Sol; trivial to reimplement.

### Phase 4 — Core primitives (2–3 days, 10 components)

For each: create a folder `src/ui/primitives/<name>/` with `<name>.jsx`, `<name>.module.scss`, `<name>.examples.jsx`.

**Component list & Ariakit mapping:**
| Your component | Ariakit primitive | Notes |
|---|---|---|
| `Button` (Primary/Secondary/Subtle) | `@ariakit/react` `Button` | Variants via a `variant` prop; sentiment via `sentiment` prop |
| `Icon` | — (pure svg) | Port the subset of icons you need from any open-source set (Lucide is a great fit; don't copy Sol's icons) |
| `Stack` (HStack/VStack) | — | Pure CSS flex wrapper; `gap` prop reads token |
| `Heading` / `Paragraph` / `InlineText` | — | Typography tokens → SCSS |
| `Card` | — | Composable container; interactive variant wraps Ariakit `Button` |
| `Modal` | Ariakit `Dialog` | Handles focus trap + backdrop |
| `Tooltip` | Ariakit `Tooltip` | |
| `Menu` | Ariakit `Menu` | |
| `Tabs` | Ariakit `Tab` | |
| `Toast` | `sonner` (external) or hand-rolled | Ariakit doesn't ship one |

**SCSS module pattern (mirrors Sol's SUIT CSS):**
```scss
/* button.module.scss */
.Button { /* base */ }
.Button--primary { background: var(--color-primary-background-strong); }
.Button--small { padding: var(--spacing-4) var(--spacing-8); }
```

```jsx
// button.jsx
import { Button as AriakitButton } from "@ariakit/react";
import styles from "./button.module.scss";
import { cx } from "../../util/cx";

export const Button = React.forwardRef(function Button(
  { variant = "primary", size = "medium", className, ...props },
  ref
) {
  return (
    <AriakitButton
      ref={ref}
      className={cx(
        styles.Button,
        styles[`Button--${variant}`],
        styles[`Button--${size}`],
        className
      )}
      {...props}
    />
  );
});
```

### Phase 5 — Form controls (2 days, 10 components)

| Component | Ariakit primitive |
|---|---|
| `TextInput` | Ariakit `FormInput` or plain `<input>` |
| `Textarea` | plain + label association |
| `Select` | Ariakit `Select` (accessible combobox) |
| `Checkbox` | Ariakit `Checkbox` |
| `Radio` / `RadioGroup` | Ariakit `Radio` + `RadioGroup` |
| `Switch` | Ariakit `Checkbox` with switch styling |
| `Label` | plain `<label>` with token-based styles |
| `FormField` | wrapper: label + input + helper text + error |
| `Badge` | plain |
| `Avatar` | plain `<img>` + fallback |

**FormField pattern** — solves the label/error/helper-text association in one composable shell so per-input components stay thin.

### Phase 6 — Examples harness (½ day)

Sol uses `examplesSuite()` + an internal viewer. For your prototype, a cheap-but-effective substitute:
- Add **Ladle** (`npm i -D @ladle/react`) — Storybook-compatible, zero-config, Vite-based
- Or **Histoire** if you're on Vite already
- Each component's `<name>.examples.jsx` becomes a `.stories.jsx` file

This gives you visual regression surface + a documentation URL without the weight of Storybook.

---

## Critical files to reference from Asana codebase

Read these as architecture references; **do not copy code**:
- [`asana2/docs/design_system/working_with_building_blocks.md`](/Users/hanyugong/sandbox/asana/asana2/asana/.claude/worktrees/bold-greider/asana2/docs/design_system/working_with_building_blocks.md) — headless/presentation/themeable layering philosophy
- [`asana2/docs/design_system/sol_component_props.md`](/Users/hanyugong/sandbox/asana/asana2/asana/.claude/worktrees/bold-greider/asana2/docs/design_system/sol_component_props.md) — prop naming conventions (`isActive`, `size`, `sentiment`) worth mirroring verbatim
- [`asana2/docs/web_app/luna-ui/css/scss_conventions.md`](/Users/hanyugong/sandbox/asana/asana2/asana/.claude/worktrees/bold-greider/asana2/docs/web_app/luna-ui/css/scss_conventions.md) — SUIT CSS naming (adopt this directly)
- [`asana2/asana/web/ui/buttons/base/button_base.tsx`](/Users/hanyugong/sandbox/asana/asana2/asana/.claude/worktrees/bold-greider/asana2/asana/web/ui/buttons/base/button_base.tsx) — reference for what a base hook looks like (you'll use Ariakit's version instead)
- [`asana2/tools/web/style_dictionary/working_with_style_dictionary.md`](/Users/hanyugong/sandbox/asana/asana2/asana/.claude/worktrees/bold-greider/asana2/tools/web/style_dictionary/working_with_style_dictionary.md) — Style Dictionary pipeline pattern

---

## IP / Legal note

Your prototype repo is outside Asana's codebase. The safe posture:
- **OK:** copy/adapt token JSON values you author yourself (color hex values are not copyrightable; the schema shape is trivial)
- **OK:** adopt naming conventions and architectural patterns
- **Not OK:** copy Sol's TSX/SCSS source files verbatim into the prototype
- Using **Ariakit** (MIT-licensed) as the real source of your headless layer sidesteps any question about Sol's forked derivative

---

## Verification

For each phase:
1. **Tokens:** inspect a rendered component in DevTools; confirm CSS custom properties resolve from `:root`
2. **Each component:** write a `.examples.jsx` file and visually verify in Ladle/Histoire; sanity-check keyboard nav (Tab, Enter, Space, Esc) and screen reader output (VoiceOver/NVDA) for interactive components
3. **Accessibility:** run `axe-core` via `@axe-core/react` in dev mode — zero violations is the bar
4. **Integration:** build one real prototype screen using only your library; if you reach for a raw `<button>` or inline style, add that gap to the library instead

**Rough timeline:** ~1 week for a solid v1 of 20 components if you work straight through; 2 weeks at a realistic pace with prototype screens building in parallel.
