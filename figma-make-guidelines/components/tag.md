### Tag

**Purpose**: A compact chip/label with optional leading/trailing icons.

**When to use** (decision tree):
- A small static label, category, or metadata chip → `Tag`.
- A presence/verification dot (online/offline) → use `Status`.
- A notification banner with a message → use `Alert`.

**When NOT to use**:
- As a button — Tag renders a `<span>`, not an interactive control.

**Structure**: Self-contained; renders a `<span>`. `ref` → the span.

**Props**:
- `children`: `ReactNode` — the label.
- `size`: `"xs" | "sm" | "md" | "lg"` — default `"xs"`.
- `outline`: `boolean` — no fill.
- `pill`: `boolean` — fully rounded.
- `state`: `"default" | "hover" | "disable"`.
- `leftIcon` / `rightIcon`: `ReactNode` — icon **elements**.

**Usage Notes**:
- For a removable chip, put an `IconButton` (or an `onClick` handler on a `rightIcon` wrapper) next to it — Tag itself isn't a button.

```tsx
// ✅ CORRECT — labelled chip with an icon element
<Tag size="sm" leftIcon={<Icon name="check" />}>Verified</Tag>

// ❌ WRONG — using a Tag where an interactive Button is needed
<Tag onClick={submit}>Submit</Tag>
```

**Example**:

```tsx
import { Tag, Icon } from "@devmaprivate/ui-astra";

<Tag size="md" pill leftIcon={<Icon name="star" />}>Featured</Tag>
```
