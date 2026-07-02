### Status

**Purpose**: A presence / verification indicator dot, with an optional text label.

**When to use**:
- Showing online/offline/away/dnd/verified state next to a name or avatar.

**When NOT to use**:
- A general category chip → use `Tag`.
- The presence badge on an avatar → use `Avatar`'s `status` prop (it renders `Status` internally).

**Structure**: Self-contained; renders a `<span>` with a colored dot (`role="img"`) and optional label. `ref` → the span.

**Props**:
- `state`: `"online" | "offline" | "away" | "dnd" | "verified"` — default `"online"`.
- `size`: `"xs" | "sm" | "md" | "xl"` — default `"sm"`.
- `border`: `boolean` — white ring around the dot (use when overlapping an avatar/photo).
- `label`: `ReactNode` — text after the dot; also used as the dot's `aria-label` when it's a string.

**Usage Notes**:
- Provide a `label` (or rely on the state name) so the dot has an accessible name.
- Inside an `Avatar`, don't add `Status` manually — set `status`/`statusState` on the Avatar.

```tsx
// ✅ CORRECT — status dot with an accessible label
<Status state="online" label="Online" />

// ❌ WRONG — using a bare colored Tag/box to signal presence
<Tag style={{ background: "green", width: 8, height: 8 }} />
```

**Example**:

```tsx
import { Status } from "@devmaprivate/ui-astra";

<Status state="dnd" size="md" label="Do not disturb" />
```
