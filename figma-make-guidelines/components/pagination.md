### Pagination

**Purpose**: Page navigation — Previous/Next plus numbered page buttons with ellipsis truncation. The active page uses the accent color.

**When to use** (decision tree):
- Navigating discrete numbered pages of results → `Pagination`.
- Stepping a single numeric value up/down (quantity, page-of-N stepper) → use `ValuePaginator`.

**Structure**: Self-contained; renders `<nav aria-label="Pagination">` with prev/next buttons (internal `Icon`) and page buttons. **Controlled** — you own `page` and update it via `onChange`. `ref` → the nav.

**Props**:
- `count`: `number` — **required**; total pages.
- `page`: `number` — **required**; active page (1-based).
- `onChange`: `(page: number) => void` — called with the next page.
- `size`: `"sm" | "md" | "lg"` — default `"sm"`.
- `variant`: `"flat" | "gradient"` — active-page fill; default `"flat"`.
- `siblingCount`: `number` — max page buttons before truncating; default `7`.
- `showLabels`: `boolean` — show "Previous"/"Next" text; default `true`.

**Usage Notes**:
- Always controlled: keep `page` in state and set it from `onChange`. The component clamps to `[1, count]` and ignores no-op clicks.

```tsx
// ✅ CORRECT — controlled page state
<Pagination count={12} page={page} onChange={setPage} />

// ❌ WRONG — no page/onChange; expecting internal page state (there is none)
<Pagination count={12} />
```

**Example**:

```tsx
import { Pagination } from "@devmaprivate/ui-astra";

<Pagination count={20} page={page} onChange={setPage} size="md" showLabels={false} />
```
