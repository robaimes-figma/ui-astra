### Loading

**Purpose**: A loading indicator — spinner (`v1`) or bouncing dots (`v2`).

**When to use**:
- Indicating an in-progress / pending state.

**When NOT to use**:
- A persistent empty/error state → use `Alert` or a composed message.

**Structure**: Self-contained; renders `<span role="status" aria-label>`. `ref` → the span.

**Props**:
- `variant`: `"v1" | "v2"` — spinner vs bouncing dots; default `"v1"`.
- `size`: `"sm" | "md" | "lg"` — default `"md"`.
- `label`: `string` — accessible label; default `"Loading"`.

**Usage Notes**:
- Keep the default `label` or set a more specific one — it's the accessible status text.
- Match `size` to context (inline `sm`, section-level `md`/`lg`).

```tsx
// ✅ CORRECT — DS loading indicator with a meaningful label
<Loading variant="v2" size="md" label="Loading results" />

// ❌ WRONG — custom CSS spinner instead of the DS component
<div className="my-spinner" />
```

**Example**:

```tsx
import { Loading } from "@devmaprivate/ui-astra";

{isPending ? <Loading /> : <Results data={data} />}
```
