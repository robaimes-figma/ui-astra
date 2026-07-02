### ValuePaginator

**Purpose**: A compact previous / value / next stepper for a single numeric value.

**When to use** (decision tree):
- Incrementing/decrementing one number within optional min/max bounds (quantity, step index) → `ValuePaginator`.
- Navigating many discrete numbered pages → use `Pagination`.

**Structure**: Self-contained; renders a `<div>` with prev/next buttons (internal `Icon`) around the value. **Controlled** — you own `value` and update via `onChange`. `ref` → the div.

**Props**:
- `value`: `number` — **required**; current value.
- `min`: `number` — default `1`; `max`: `number` — optional upper bound.
- `onChange`: `(value: number) => void`.
- `size`: `"sm" | "md" | "lg"` — default `"sm"`.
- `variant`: `"flat" | "gradient"` — default `"flat"`.

**Usage Notes**:
- Controlled: keep `value` in state. Buttons auto-disable at `min` / `max`.

```tsx
// ✅ CORRECT — controlled numeric value with bounds
<ValuePaginator value={qty} min={1} max={10} onChange={setQty} />

// ❌ WRONG — using Pagination for a single bounded value
<Pagination count={10} page={qty} onChange={setQty} />
```

**Example**:

```tsx
import { ValuePaginator } from "@devmaprivate/ui-astra";

<ValuePaginator value={page} max={totalPages} onChange={setPage} size="md" />
```
