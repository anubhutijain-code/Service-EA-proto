# Handoff: KB Creation Flow (Empty State → Empty Detail View)

## Overview

When a user has no knowledge bases and clicks "Create a knowledge base," the app navigates directly to an empty KB detail view where they can name the KB inline. This replaces the previous full-screen modal creation flow (which is retained behind a feature flag for bulk-creation).

**Figma references:**
- Empty state: `node-id=407-29940`
- Empty KB detail view: `node-id=626-25672`
- Column headers: `node-id=407-32809`
- Toolbar (not yet built in prototype): `node-id=853-21717` / `node-id=968-22487`

All within: `figma.com/design/67AiEQKCHrhxbhqjX6ZxPD/Squad-C---KB--dashboard--etc.`

---

## Flow

```
KB Landing Page (no KBs exist)
  → Empty state illustration + "Create a knowledge base" button
  → Click button
  → Navigate to /knowledge-base/new (or equivalent route)
  → Empty KB detail view with:
      - Breadcrumb: "Knowledge Bases > New knowledge base"
      - Editable title input (auto-focused, blue border)
      - Folder icon + privacy indicator
      - Column headers (empty table)
      - Empty body: "No articles yet"
```

---

## Screen 1: Empty State (KB Landing Page)

When the KB landing page has zero knowledge bases, render a centered empty state.

### Structure

```
VStack (centered, full height)
  ├── Illustration image (EducationBooks — see Figma node 407-29940)
  ├── Heading h2: "Establish your knowledge base"
  ├── Paragraph (weak): "A knowledge base reduces ticket volume..."
  └── SecondaryButton: "+ Create a knowledge base"
```

### Sol components to use

| Element | Sol component |
|---------|--------------|
| Layout | `VStack` with `alignItems="center"` |
| Heading | `Heading level="h2"` |
| Body text | `Paragraph size="medium" color="weak"` |
| CTA button | `SecondaryButton` with plus icon |
| Illustration | Static `<img>` — asset: `EducationBooks.png` |

### Behavior

- On button click → `navigate('/knowledge-base/new')` (or create a real KB entity and navigate to its detail route)

---

## Screen 2: Empty KB Detail View

The core of this handoff. This view renders when the user arrives at a new/empty KB.

### Layout (top to bottom)

```
VStack (full height, background: $background-weak)
  ├── Header (border-bottom: 1px solid $border)
  │     ├── Breadcrumb (compact divider spacing)
  │     │     ├── Link: "Knowledge Bases" → navigates back
  │     │     └── Text: "{kbName || 'New knowledge base'}"
  │     └── HStack (title row)
  │           ├── Folder icon (40px circle, $background-medium, $xlarge radius)
  │           ├── Editable title (flex: 1)
  │           │     ├── Input wrapper (border + hover states)
  │           │     └── <input> auto-focused
  │           └── Privacy indicator (ColorlessPill: building icon + "Public to workspace")
  │
  ├── Toolbar (TBD — see Figma node 853-21717)
  │
  ├── Column headers (table header row)
  │     ├── # (44px, centered)
  │     ├── Article name (flex: 1)
  │     ├── Source (120px)
  │     ├── Author (150px)
  │     ├── Status (120px)
  │     ├── Category (150px)
  │     └── Last updated (130px)
  │
  └── Empty body (centered)
        └── InlineText color="disabled": "No articles yet"
```

### Sol components to use

| Element | Sol component | Notes |
|---------|--------------|-------|
| Breadcrumb | `Breadcrumb` + `HiddenLink` | Prototype couldn't use these (missing `url-parse` dep); real codebase can |
| Breadcrumb text | `InlineText size="small"` | `color="weak"` for link, `color="default"` for current page |
| Title input | `DynamicTextInput` | **Ideal choice** — reveals outline on hover/focus. See interaction spec below. If DynamicTextInput doesn't support heading-sized text, use a custom input with the SCSS below |
| Privacy pill | `ColorlessPill` | Contains a building `MiniIcon` + `InlineText overflow="truncate"` |
| Column headers | `IndexTable` with `IndexTableHeaderRow` + `IndexTableColumnHeaderCell` | Or standalone header row if IndexTable requires row data |
| Empty state body | `InlineText color="disabled"` | Or `EmptyStateCta` if a richer empty state is needed |
| Layout stacks | `HStack`, `VStack` | Replace all `display: flex` containers |
| Icons | Use Sol `Icon`/`MiniIcon` equivalents | Folder icon, pencil/edit icon, building icon |

### Editable title — interaction spec

The title field has **3 visual states**:

| State | Border | Background | Pencil icon | Cursor |
|-------|--------|------------|-------------|--------|
| **Focused** (editing) | 2px solid `$selected-background-strong` | transparent | hidden | text |
| **Hovered** (not focused) | 2px solid transparent | `$background-medium` | visible (right of text) | text |
| **Idle** | 2px solid transparent | transparent | hidden | text |

**Transitions:**
- On mount → auto-focus the input (enters focused state)
- Press **Enter** or **click outside** (blur) → exit focused state, border disappears
- Hover over the field when not focused → show `$background-medium` fill + pencil icon
- Click when not focused → re-enter focused state

**If using `DynamicTextInput`:** This component already handles hover/focus outline reveal natively. You may only need to:
1. Set `inputSize` appropriately (or override with heading-level typography)
2. Add the pencil icon on hover via a wrapper or `TextInputIconContainer`
3. Auto-focus on mount

**If using custom input:** Use the SCSS pattern below.

### Folder icon

- Container: 40 x 40px, `$xlarge` border-radius (16px), `$background-medium` fill
- SVG: 20 x 20px filled folder shape, `$icon` color
- In real codebase: check if a Sol `FolderIcon` or `FolderFillIcon` exists in the icon library

### Privacy indicator

- `ColorlessPill` containing:
  - Building icon (16 x 16px, filled, `$icon` color) — check for `BuildingFillMiniIcon` or similar
  - `InlineText overflow="truncate"`: "Public to workspace"
- Positioned at far right of the title row (`flex-shrink: 0`)

### Column headers

Fixed-width columns with "Article name" filling remaining space:

| Column | Width | Alignment |
|--------|-------|-----------|
| # | 44px | center |
| Article name | flex: 1 | left |
| Source | 120px | left |
| Author | 150px | left |
| Status | 120px | left |
| Category | 150px | left |
| Last updated | 130px | left |

In real codebase, prefer `IndexTable` with `columnsConfig`:
```tsx
columnsConfig={[
  { key: "index", label: "#", fixedWidth: 44 },
  { key: "name", label: "Article name", minWidth: 200 },
  { key: "source", label: "Source", fixedWidth: 120 },
  { key: "author", label: "Author", fixedWidth: 150 },
  { key: "status", label: "Status", fixedWidth: 120 },
  { key: "category", label: "Category", fixedWidth: 150 },
  { key: "lastUpdated", label: "Last updated", fixedWidth: 130 },
]}
rowData={[]}
```

---

## SCSS reference (for custom input path)

This is the prototype's SCSS using Sol tokens. In the real codebase, replace any custom layout with `HStack`/`VStack` where possible, and use `DynamicTextInput` instead of the manual input wrapper if feasible.

```scss
@use "asana/web/ui/scss/tokens/color/default/color_tokens" as ColorTokens;
@use "asana/web/ui/scss/tokens/spacing/spacing_tokens" as SpacingTokens;
@use "asana/web/ui/scss/tokens/sizing/sizing_tokens" as SizingTokens;
@use "asana/web/ui/scss/tokens/border_radius/border_radius_tokens" as BorderRadiusTokens;

// Root
.NewKBArticleIndex {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background: ColorTokens.$background-weak;
}

// Header
.NewKBArticleIndex-header {
  flex-shrink: 0;
  padding: SpacingTokens.$spacing-32 SpacingTokens.$spacing-24 0;
  border-bottom: 1px solid ColorTokens.$border;
}

.NewKBArticleIndex-breadcrumb {
  margin-bottom: SpacingTokens.$spacing-12;
}

.NewKBArticleIndex-titleRow {
  display: flex;
  align-items: center;
  gap: SpacingTokens.$spacing-12;
  margin-bottom: SpacingTokens.$spacing-12;
}

// Folder icon container
.NewKBArticleIndex-folderIcon {
  width: SizingTokens.$sizing-40;
  height: SizingTokens.$sizing-40;
  border-radius: BorderRadiusTokens.$xlarge;
  background: ColorTokens.$background-medium;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.NewKBArticleIndex-folderIconSvg {
  width: SizingTokens.$sizing-20;
  height: SizingTokens.$sizing-20;
  fill: ColorTokens.$icon;
}

// Editable title wrapper — 3 states
.NewKBArticleIndex-titleWrapper {
  display: inline-flex;
  align-items: center;
  gap: SpacingTokens.$spacing-8;
  border-radius: BorderRadiusTokens.$small;
  cursor: text;
  border: 2px solid transparent;
  transition: background 0.12s;
}

.NewKBArticleIndex-titleWrapper--focused {
  border-color: ColorTokens.$selected-background-strong;
}

.NewKBArticleIndex-titleWrapper--hovered {
  background: ColorTokens.$background-medium;
}

// Title input — heading-level typography
.NewKBArticleIndex-titleInput {
  border: none;
  border-radius: 0;
  outline: none;
  background: transparent;
  padding: SpacingTokens.$spacing-4 SpacingTokens.$spacing-8;
  color: ColorTokens.$text;
  width: 400px;
  font-size: 20px;
  font-weight: 500;
  line-height: 28px;
  letter-spacing: 0.38px;
}

// Pencil icon (shown on hover, hidden on focus)
.NewKBArticleIndex-pencilIcon {
  flex-shrink: 0;
  margin-right: SpacingTokens.$spacing-8;
  width: SizingTokens.$sizing-16;
  height: SizingTokens.$sizing-16;
}

.NewKBArticleIndex-pencilIconPath {
  stroke: ColorTokens.$icon;
}

// Privacy pill
.NewKBArticleIndex-privacyIndicator {
  flex-shrink: 0;
}

.NewKBArticleIndex-privacyIcon {
  width: SizingTokens.$sizing-16;
  height: SizingTokens.$sizing-16;
  fill: ColorTokens.$icon;
}

// Column headers
.NewKBArticleIndex-columnHeaders {
  display: flex;
  align-items: stretch;
  width: 100%;
  background: ColorTokens.$background-weak;
  border-bottom: 1px solid ColorTokens.$border;
}

// Empty body
.NewKBArticleIndex-emptyBody {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

---

## What's not built yet

- **Toolbar** between header and column headers (Figma node `853-21717` / `968-22487`) — search, filter, sort, and possibly an "Add article" button
- **Persisting the KB name** — prototype uses ephemeral `useState`; real implementation creates an actual KB entity
- **Article CRUD** — adding/editing/deleting articles within the new KB

---

## Prototype reference files

| What | File in prototype |
|------|-------------------|
| Empty state component | `src/components/GoogleDriveSyncFlow.jsx` → `KBMvpEmptyState` |
| Empty KB detail view | `src/components/KnowledgeBaseView.jsx` → `NewKBArticleIndex` |
| SCSS (Sol tokens) | `src/components/_new_kb_article_index.scss` |
| Route handling | `src/components/KnowledgeBaseView.jsx` → `projectId === 'new'` check |
| Navigation trigger | `src/components/KnowledgeBaseView.jsx` → `KBLandingPage` → `onCreateClick` |
