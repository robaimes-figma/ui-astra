# Radius / corner tokens

## Two related sets

UI Astra has two corner-radius token sets, both exposed as CSS variables and TS objects from `@devmaprivate/ui-astra`:

- **Semantic radius** — `--ui-radius-{step}` / the `radius` object. These are **theme-driven**: they swap wholesale with `data-radius`. **Use these for component corners** so components respond to the global corner mode.
- **Corner ramp** — `--ui-corner-{n}` / the `corner` object. Fixed px values (not swapped). Use only when you deliberately need a constant radius regardless of corner mode.

## Semantic radius steps

`xs, sm, md, lg, xl, 2xl, 3xl, 4x, 5xl, full` → `--ui-radius-xs` … `--ui-radius-full`.

Default (`data-radius="rounded"`): `xs=1, sm=2, md=4, lg=6, xl=8, 2xl=12, 3xl=16, 4x=20, 5xl=24, full=999`.

`data-radius` re-maps them:
- `sharp` → every step becomes `0px`.
- `pill` → every step becomes `999px`.

IMPORTANT: Because `data-radius` collapses the whole ramp, a component built on `--ui-radius-*` automatically goes square under `sharp` and fully-rounded under `pill`. Do NOT hardcode `border-radius: 8px` — use `var(--ui-radius-xl)` so the corner mode applies.

TS: `radius.xl` → `"var(--ui-radius-xl)"` (note the object keys are `"2Xl"`, `"3Xl"`, `"4X"`, `"5Xl"`, `full`).

## Correct and incorrect patterns

```css
/* ✅ CORRECT — semantic radius responds to data-radius (rounded/sharp/pill) */
.card { border-radius: var(--ui-radius-2xl); }

/* ❌ WRONG — fixed px ignores the global corner mode; stays rounded under "sharp" */
.card { border-radius: 12px; }
```
