### ToggleCounter

**Purpose**: An icon + count toggle button — e.g. like / upvote / react, showing a pressed state and a running count.

**When to use**:
- A single toggleable reaction with a count (likes, upvotes, bookmarks).

**When NOT to use**:
- A plain settings on/off → use `Toggle`.
- A form boolean → use `Checkbox`.

**Structure**: Self-contained; renders a native `<button>` with `aria-pressed`. `ref` → the button.

**Props**:
- `counter`: `ReactNode` — the count text.
- `icon`: `ReactNode` — icon shown when not pressed (element).
- `activeIcon`: `ReactNode` — icon shown when pressed; falls back to `icon`.
- `pressed`: `boolean` — pressed/active state.
- `horizontal`: `boolean` — lay icon + counter horizontally; default `true`.
- `size`: `"sm" | "md" | "xl"` — default `"sm"`.
- Native `<button>` props (`onClick`, `disabled`, …).

**Usage Notes**:
- Drive `pressed` from state and update `counter` on click — the component is presentational.
- Provide `activeIcon` (e.g. a filled heart) for a clear pressed affordance.

```tsx
// ✅ CORRECT — pressed state + count driven by app state, icon elements
<ToggleCounter icon={<Icon name="heart" />} activeIcon={<Icon name="heart" />}
  pressed={liked} counter={likes} onClick={toggleLike} />

// ❌ WRONG — using a plain Toggle to model a like-with-count
<Toggle checked={liked} /> <span>{likes}</span>
```

**Example**:

```tsx
import { ToggleCounter, Icon } from "@devmaprivate/ui-astra";

<ToggleCounter icon={<Icon name="star" />} counter={42} pressed={saved} />
```
