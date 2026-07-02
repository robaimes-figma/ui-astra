# Spacing tokens

## Naming pattern

Spacing is a fixed px scale exposed as CSS variables `--ui-space-{n}` and as the TS `spacing` object (values are `var(--ui-space-n)` strings; `spacingPx` gives the raw numbers).

Use spacing tokens for all `margin`, `padding`, and `gap` values. Reason: the scale is the system's rhythm; arbitrary values break vertical/horizontal alignment across components.

## Scale (px)

`1, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64`

CSS: `--ui-space-1` … `--ui-space-64`. TS: `spacing[8]` → `"var(--ui-space-8)"`, `spacingPx[8]` → `8`. `SpacingToken` is the union of valid steps.

## Selection guidelines

- Component-internal gaps (icon↔label, control padding): `4`–`12`.
- Between related elements in a group: `8`–`16`.
- Between distinct sections / cards: `24`–`40`.
- Page-level gutters: `48`–`64`.
- There is no `10`, `14`, `18`, etc. Do NOT round to an off-scale value — pick the nearest existing step.

## Correct and incorrect patterns

```css
/* ✅ CORRECT — gap and padding come from the scale */
.toolbar { display: flex; gap: var(--ui-space-12); padding: var(--ui-space-16); }

/* ❌ WRONG — off-scale hardcoded values break the rhythm */
.toolbar { display: flex; gap: 10px; padding: 15px; }
```
