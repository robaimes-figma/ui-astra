### Checkbox & CheckboxItem

**Purpose**: A boolean check control. `Checkbox` is the bare control; `CheckboxItem` pairs it with a label and hint.

**When to use**:
- Toggling independent options; selecting several items from a list (multi-select).

**When NOT to use** (decision tree):
- One-of-N mutually exclusive choice → use `Radio` / `RadioItem`.
- Instant on/off setting (a switch) → use `Toggle` / `ToggleItem`.
- A like/upvote counter → use `ToggleCounter`.

**Structure**: Two exports.
- `Checkbox` — `<span>` wrapper around a native `<input type="checkbox">` plus a styled box (uses internal `Icon name="check"` / `"minus"`). `ref` → the input.
- `CheckboxItem` — a `<label>` wrapping `Checkbox` + text; use when you want a clickable label/hint.

**Checkbox props**:
- `size`: `"sm" | "md" | "xl"` — default `"sm"`.
- `indeterminate`: `boolean` — renders the minus glyph and sets `aria-checked="mixed"`.
- `error`: `boolean`.
- Native `<input>` props: `checked`, `defaultChecked`, `onChange`, `disabled`, `name`, `value`, …

**CheckboxItem props**: all `Checkbox` props plus:
- `label`: `ReactNode`, `hint`: `ReactNode`.
- `reverse`: `boolean` — place the control after the text.

**Controlled vs uncontrolled**: pass `checked` + `onChange` for controlled; `defaultChecked` for uncontrolled.

**Usage Notes**:
- Use `indeterminate` for a "select all" parent whose children are partially selected.
- Prefer `CheckboxItem` when there's a label — it makes the text clickable and aligns hint text.

```tsx
// ✅ CORRECT — labelled, controlled checkbox via CheckboxItem
<CheckboxItem label="Email me updates" hint="You can opt out anytime"
  checked={sub} onChange={(e) => setSub(e.target.checked)} />

// ❌ WRONG — radio semantics (mutually exclusive) modelled with checkboxes
<CheckboxItem label="Small" checked={size === "s"} />
<CheckboxItem label="Large" checked={size === "l"} />
```

**Example**:

```tsx
import { Checkbox, CheckboxItem } from "@devmaprivate/ui-astra";

<Checkbox indeterminate aria-label="Select all" />
<CheckboxItem label="Enable notifications" defaultChecked />
```
