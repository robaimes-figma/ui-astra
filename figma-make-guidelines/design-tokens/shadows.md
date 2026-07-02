# Shadow, focus, and blur tokens

Elevation, focus ring, and blur are exposed as CSS variables and TS objects from `@devmaprivate/ui-astra`.

## Shadows (elevation)

Steps: `xs, sm, md, lg, xl, xxl` → `--ui-shadow-xs` … `--ui-shadow-xxl`. TS: `shadows.md` → `"var(--ui-shadow-md)"`; `ShadowToken` is the key union.

- Use `xs`/`sm` for subtle lift (inputs, hovered rows).
- Use `md`/`lg` for raised surfaces (cards, dropdowns, popovers).
- Use `xl`/`xxl` for high-elevation overlays (modals).
- Card elevation is already handled by the `Card` component's `elevated` prop — don't add a manual shadow on top of it.

## Focus ring

`--ui-focus-ring` / `focusRing`. Use this for keyboard-focus outlines instead of a custom `outline`, so focus styling is consistent and theme-aware.

## Blur

Steps: `xs, sm, md, lg, xl` → `--ui-blur-xs` … `--ui-blur-xl`. TS: `blur.md`; `BlurToken` is the key union. Use for glass/overlay backdrops (`backdrop-filter`).

## Correct and incorrect patterns

```css
/* ✅ CORRECT — elevation and focus from tokens */
.popover { box-shadow: var(--ui-shadow-lg); }
.control:focus-visible { box-shadow: var(--ui-focus-ring); }

/* ❌ WRONG — hand-rolled shadow and focus ring drift from the system */
.popover { box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
.control:focus-visible { outline: 2px solid blue; }
```
