# Color design tokens

## Architecture

UI Astra uses a **two-tier color system**, exposed both as CSS custom properties and as TypeScript objects (from `@devmaprivate/ui-astra`).

- **Tier 1 — Primitives**: raw palette values (`--ui-gray-100`, `--ui-red-600`, `--ui-lgreen-500`). Implementation detail.
- **Tier 2 — Semantic**: theme-aware aliases (`--ui-surface-default`, `--ui-text-body`, `--ui-primary-surface-default`, `--ui-error-border-default`). Use these in application code.

**Rule: always use the semantic layer. Do not consume primitives (`--ui-gray-*`, `--ui-red-*`, `--ui-lgreen-*`) directly in application code** — primitives are re-mapped per theme/accent, so bypassing the semantic layer breaks theming. Reason: the semantic tokens are what `[data-theme]` and `[data-accent]` swap; primitives are fixed.

## Theming

UI Astra is theme-aware through three independent attributes on `<html>` (set by `ThemeProvider`, or manually):

- `data-theme="light" | "dark"` — swaps the semantic color mode. **Default: `light`** (baked into `:root`, so the app is styled correctly with no provider).
- `data-accent="green" | "gray" | "blue"` — swaps the `--ui-accent-*` ramp that feeds `--ui-primary-*`. **Default: `green`**.
- `data-radius="rounded" | "sharp" | "pill"` — swaps `--ui-radius-*` (see `radius.md`). **Default: `rounded`**.

When the theme changes, semantic tokens re-map automatically. Primitives and the fixed feedback ramps (`--ui-red-*`, `--ui-green-*`, `--ui-yellow-*`, `--ui-blue-*`) stay constant.

IMPORTANT: To render dark mode, set `data-theme="dark"` on `<html>` (or use `<ThemeProvider defaultTheme="dark">`). Do NOT hardcode dark colors — the semantic tokens already flip.

## Naming pattern

Semantic color tokens follow: `--ui-{role}-{slot}-{prominence}-{state}`

- `{role}` — `surface`, `border`, `text`, or a feedback/brand family: `primary`, `secondary`, `info`, `error`, `warning`, `success`.
- `{slot}` — `surface`, `border`, `text` (for feedback/brand families).
- `{prominence}` — `subtle`, `light`, (base), `dark`.
- `{state}` — `hover`, `pressed` where applicable.

Examples: `--ui-surface-default`, `--ui-surface-hover`, `--ui-text-title`, `--ui-border-default`, `--ui-primary-surface-default`, `--ui-error-surface-default-subtle`, `--ui-primary-text-link-lable` (spelling as generated from Figma).

TypeScript access mirrors this via the `semantic` object: `semantic.surface.default`, `semantic.text.title`, `semantic.primary.surfaceDefault`, `semantic.error.borderDefault`.

## Quick decision tree

**Need a surface (background)?**
→ Neutral container → `--ui-surface-default` (cards, panels), `--ui-surface-bg-1` / `--ui-surface-bg-2` (page backgrounds), `--ui-surface-hover` (hover).
→ Branded/CTA fill → `--ui-primary-surface-default`.
→ Feedback fill → `--ui-{error|warning|success|info}-surface-default` (or `-subtle` for tints).

**Need text?**
→ On a neutral surface → `--ui-text-title` (headings), `--ui-text-body` (default), `--ui-text-subtitle`, `--ui-text-caption`, `--ui-text-disable`.
→ On a solid colored/branded surface → `--ui-text-on-solid`. Do NOT use a same-role text token on its own colored surface.

**Need a border?**
→ Neutral → `--ui-border-default`, `--ui-border-hover`, `--ui-border-pressed`.
→ Feedback/brand → `--ui-{role}-border-default`.

**Need the active accent color?**
→ `--ui-accent-500` (etc.) or the `--ui-primary-*` tokens that derive from it — these follow `data-accent`.

## Roles / semantic groups

### Neutral (surface / border / text)
- `--ui-surface-bg-1`, `--ui-surface-bg-2`, `--ui-surface-default`, `--ui-surface-hover`, `--ui-surface-negative`
- `--ui-border-default`, `--ui-border-hover`, `--ui-border-pressed`
- `--ui-text-title`, `--ui-text-subtitle`, `--ui-text-body`, `--ui-text-caption`, `--ui-text-negative`, `--ui-text-disable`, `--ui-text-on-solid`

### primary (brand — follows `data-accent`)
- Use for: primary buttons, active states, links, selected controls.
- `--ui-primary-surface-default`, `--ui-primary-surface-default-subtle`, `--ui-primary-border-default`, `--ui-primary-text-link-lable`

### error / warning / success / info
- Use for: alerts, validation, status. `error` = red, `warning` = yellow, `success` = green, `info` = blue.
- `--ui-error-surface-default`, `--ui-error-surface-default-subtle`, `--ui-error-border-default`, `--ui-error-text-link-lable` (and the parallel `warning-*`, `success-*`, `info-*`, `secondary-*`).

## Correct and incorrect patterns

```css
/* ✅ CORRECT — text uses the on-solid token over a solid branded surface */
.cta {
  background: var(--ui-primary-surface-default);
  color: var(--ui-text-on-solid);
}

/* ❌ WRONG — same-family surface + text tokens clash; text is unreadable */
.cta {
  background: var(--ui-primary-surface-default);
  color: var(--ui-primary-surface-default); /* no contrast — use --ui-text-on-solid */
}
```

```css
/* ❌ WRONG — hardcoded hex bypasses theming; will not flip in dark mode */
.errorText { color: #f50800; }

/* ✅ CORRECT — semantic feedback token flips with the theme */
.errorText { color: var(--ui-error-text-link-lable); }
```

## States and interactions

Interaction states are separate tokens, not opacity tricks: `--ui-surface-hover`, `--ui-border-hover`, `--ui-border-pressed`, `--ui-primary-border-hover`. Use the matching `-hover` / `-pressed` token rather than filtering or darkening a base color.
