# Typography tokens

## Design philosophy

UI Astra ships **148 named text styles** in one family — **Inter** (`"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`). Styles are grouped into scales: **Display** (H1–H6), **Title** (Title 50 → Title 20, i.e. Title 1–5), plus Body/Label/Caption scales. Each style is a fixed bundle of `fontFamily` + `fontWeight` + `fontSize` + `lineHeight` + `letterSpacing`, and each maps to a **utility CSS class**.

Do NOT set `font-size` / `font-weight` / `line-height` individually for text that matches a named style. Apply the style instead — either the utility class or the token object.

## How to apply a text style

Two equivalent ways, both from `@devmaprivate/ui-astra`:

1. **Utility class** (preferred in markup) — every style has a `className` like `ui-display-h1-bold`, `ui-title-title-3-medium`, applied from `typography.css` (bundled into `styles.css`).
2. **Token object** — the `typography` export gives the raw metrics and the class name: `typography.displayH1Bold.className`, `typography.titleTitle3Medium.fontSize`, etc. Keys are camelCase (`displayH1Bold`, `titleTitle50Medium`). The `TypographyToken` type is the union of all 148 keys.

## Scales and representative styles

Weights available per style: `light` (300), `regular` (400), `medium` (500), `bold` (700) — not every scale step exposes all four.

### Display (large marketing / hero headings)
- `displayH1Bold` → `.ui-display-h1-bold` — 80/96
- `displayH2*` — 64/80, `displayH3*` — 56/64, `displayH4*` — 48–40/56, `displayH5*` — 32/48, `displayH6*` — 24/32

### Title (UI headings)
- `titleTitle50*` → `.ui-title-title-50-*` — 20/32
- `titleTitle2*` — 18/32, `titleTitle3*` — 16/26, `titleTitle4*` — 14/22

(Body, Label, and Caption scales continue below Title in the `typography` object — consult the `typography` export or `typography.css` for the exhaustive list. Do not invent style keys; every key is enumerated there.)

## Selection guidelines

- Use a **Display** style only for hero / marketing headings. Do not use Display sizes for in-app section headers.
- Use **Title** styles for page and section headings (`titleTitle50*` for page titles, `titleTitle3*`/`titleTitle4*` for section and card headings).
- Use the Body scale as the default for paragraphs, form values, and control labels.
- Match weight to hierarchy: `bold` for emphasis/headings, `medium` for UI labels, `regular` for body. Use `light` only for large Display text — do not use `light` for body or UI text.
- Do not mix two sizes within one text block without a semantic reason.

## Correct and incorrect patterns

```tsx
// ✅ CORRECT — apply the named style via its utility class
<h1 className="ui-display-h1-bold">Welcome</h1>
<p className="ui-title-title-4-regular">Section body copy.</p>

// ❌ WRONG — ad-hoc metrics that don't match any UI Astra style
<h1 style={{ fontSize: 78, fontWeight: 700, lineHeight: '1.2' }}>Welcome</h1>
```
