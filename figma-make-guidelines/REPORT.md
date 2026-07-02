# Figma Make guidelines — generation report

**Design system:** UI Astra — `@devmaprivate/ui-astra` v0.1.0
**Generated:** figma-make-guidelines/ (39 files: Guidelines.md, 3 overviews, 5 token files, 29 component files, + this report and COPY-TO-KIT.md)

## Source-richness score (Phase 1b)

| Signal | Score | Notes |
|---|---|---|
| Type information | 🟢 Green | TypeScript with exported prop interfaces + JSDoc on nearly every prop |
| Component usage examples | 🟡 Yellow | 30 Storybook stories (one per component), but no MDX docs. JSDoc + stories made this a non-issue in practice |
| Token source | 🟢 Green | Structured, grouped TS token objects + generated CSS custom properties (from Figma), named consistently |
| Public API surface | 🟢 Green | Explicit `exports` field + curated `index.ts` barrels |

Overall: **mostly green** → generated normally. The single yellow (no MDX) did not degrade output; component APIs and examples came from source + JSDoc + stories.

## Kit topology (Phase 1c)

- **Self-contained DS package** (not a re-export/byoc kit). Real `dist/index.js` (~80 KB) with actual exports; `main`/`module`/`types` all point at `dist/`.
- **Styling architecture:** CSS custom properties + per-component CSS bundled into `dist/uiastra.css`. Single coherent token system. **Not hybrid** — no MUI/emotion/Tailwind.
- **Peer dependencies:** `react` / `react-dom` **>= 18** only. No shared-context/single-instance requirement → no pnpm strict-isolation trap. npm is the DS lockfile (package-lock.json).
- **Required providers:** none. `ThemeProvider` is **optional** — defaults (light/green/rounded) are baked into `:root`.
- **One real setup requirement:** the stylesheet (`@devmaprivate/ui-astra/styles.css`) must be imported once globally → `overview-setup.md` generated and referenced as Step 0.
- **Theme default:** light — matches typical consumer expectation, so no override-mismatch risk (documented anyway).

## Components documented (29)

button, icon-button, button-group, input, dropdown, text-area, checkbox (+CheckboxItem), radio (+RadioItem), toggle (+ToggleItem), toggle-counter, tag, status, avatar, avatar-label, avatar-group, breadcrumb (+BreadcrumbItem), tabs (+Tab), pagination, value-paginator, accordion, alert, tooltip, rating (+RatingWithLabel), loading, command (+CommandItem), card, table (+TableHead/Body/Row/Cell/ColumnTitle), calendar (+Day), nav-bar.

Compound/sub-components are documented within their family's file (e.g. table.md covers all table primitives; checkbox.md covers Checkbox + CheckboxItem).

## Components skipped

None. All 29 exported component families are documented.

## Components with `## Known issues` sections

None for the Figma Make **preview environment** — no component uses `ResizeObserver`, portals (`createPortal`), or measured-parent-dimension patterns, so preview-rendering risk is low. `Tooltip` is pure CSS (no portal) and renders reliably.

## Token categories

- **Included:** colors (two-tier: primitives → semantic, theme-aware via `data-theme`/`data-accent`/`data-radius`), typography (148 named Inter styles → utility classes), spacing (px scale), radius (semantic radius + corner ramp), shadows (elevation + focus ring + blur).
- **Looked for but not present:** dedicated motion/duration/easing tokens, z-index tokens, breakpoint tokens. Not generated (no source).

## TODOs / gaps flagged — RESOLVED

1. **`Alert` error icon (`close-circle`) — FIXED in source.** `Alert` mapped `type="error"` to icon name `"close-circle"` (via an `as IconName` cast), which was **not** in the icon set, so error alerts rendered a blank icon. Fixed by adding the `close-circle` icon to `src/icons/icons.gen.ts` (+ `src/icons/svg/close-circle.svg`) and removing the cast in `src/components/Alert/Alert.tsx`. Typecheck + `npm run build` pass; `close-circle` is present in `dist/index.js`, `dist/index.cjs`, and the `IconName` union in `dist/index.d.ts`. The icon set is now **20** icons; `overview-icons.md` and `components/alert.md` reflect the fixed state.

## Phase 5 stress tests (8 run)

| # | Category | Result |
|---|---|---|
| 1 | Component disambiguation (destructive action → `danger`) | Pass |
| 2 | Token discipline (error text → semantic token) | Pass |
| 3 | Composition (login form: Input + submit Button) | Pass |
| 4 | Theme handling (dark mode via ThemeProvider/data-theme) | Pass |
| 5 | Icon handling (valid name as element in slot) | Pass |
| 6 | Icon not in set (invent-guard) | Pass |
| 7 | Controlled component (Pagination page+onChange) | Pass |
| 8 | Edge case (empty state, no matching component) | **Fixed** → see below |

**Fix applied during Phase 5:** Prompt #8 revealed Make could invent a non-existent `EmptyState` component. Added an `IMPORTANT` rule to `overview-components.md` stating the component table is exhaustive and that missing patterns must be composed from listed components + tokens (never invented). Re-run passed.

## Wording rewrites applied

- `design-tokens/typography.md` — replaced "use `light` sparingly" with a prescriptive "use `light` only for large Display text; do not use it for body/UI text."
- `components/alert.md` — "action buttons (usually `<Button>`s)" → "put `<Button>`s here."
- `components/avatar-label.md`, `components/table.md` — example emails changed to `@example.com` (avoid any impression of a different package scope).

## Structural verification (Phase 4)

- 29/29 component files present and linked from `overview-components.md` (all links resolve).
- Every component file and every token file contains at least one ✅ / ❌ pair.
- `Guidelines.md` uses the step-numbered `(REQUIRED)` structure with Step 0 → Step 6.
- Icon architecture (single-component-with-`name`, "Architecture B") documented in `overview-icons.md`.
- Two-tier primitive-vs-semantic rule + theming mechanism documented in `colors.md`.
- Non-component exports (`ThemeProvider`, `useTheme`, token objects) documented in `overview-components.md` and referenced as `Guidelines.md` Step 6.
- Code Connect presence noted in the `Guidelines.md` header.
- No placeholder/FPL text remains.

## Make-kit publishing notes (informational)

- Package is published to Figma's private registry (`@devmaprivate` scope via `.npmrc`). Confirm the `@devmaprivate` scope is not also used for public packages.
- No `workspace:*` / `file:` dependencies present — good for kit publishing.
- `dist/` build artifacts and `.d.ts` types are present and referenced by `exports`. Good.
