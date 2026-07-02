### Card

**Purpose**: A content container with optional media, title/description, footer, and elevation.

**When to use**:
- Grouping related content into a surface (product card, summary tile, panel).

**When NOT to use**:
- A transient message → use `Alert`.
- App navigation chrome → use `NavBar`.

**Structure**: Self-contained; renders a `<div>` with optional `media`, a `body`, and optional `footer`. Provide either `title`/`description` **or** custom `children` (children override the title/description composition). `ref` → the div.

**Props**:
- `media`: `ReactNode` — media rendered above the body.
- `title`: `ReactNode`, `description`: `ReactNode` — used when `children` is not provided.
- `footer`: `ReactNode` — actions/price/rating row.
- `children`: `ReactNode` — full custom body (overrides title/description).
- `size`: `"sm" | "md"` — default `"md"`.
- `elevated`: `boolean` — shadow; default `true`.

**Usage Notes**:
- For simple cards, use `title` + `description` + `footer`. For rich layouts, pass `children` and compose freely.
- Don't add your own `box-shadow` — use `elevated` (see `design-tokens/shadows.md`).

```tsx
// ✅ CORRECT — title/description/footer slots; elevation via prop
<Card title="Pro plan" description="Everything in Free, plus analytics."
  footer={<Button size="sm">Upgrade</Button>} />

// ❌ WRONG — bare div with hand-rolled padding + shadow instead of Card
<div style={{ padding: 16, boxShadow: "0 2px 8px rgba(0,0,0,.1)" }}>Pro plan</div>
```

**Example**:

```tsx
import { Card, Button } from "@devmaprivate/ui-astra";

<Card size="sm" media={<img src={thumb} alt="" />} title="Sunset"
  description="Golden hour over the bay." footer={<Button size="sm" variant="ghost">View</Button>} />
```
