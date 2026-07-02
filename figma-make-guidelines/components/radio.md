### Radio & RadioItem

**Purpose**: A single-choice control. `Radio` is the bare control; `RadioItem` pairs it with a label and hint.

**When to use** (decision tree):
- Exactly one choice from a small set of mutually exclusive options (2–5) → `Radio` / `RadioItem`.
- Multiple independent selections → use `Checkbox`.
- Instant on/off → use `Toggle`.
- More than ~6 options, or dynamic data → use `Dropdown`.

**Structure**: Two exports.
- `Radio` — `<span>` wrapper around a native `<input type="radio">` + styled circle/dot. `ref` → the input.
- `RadioItem` — `<label>` wrapping `Radio` + text.

**Radio props**:
- `size`: `"sm" | "md" | "xl"` — default `"sm"`.
- `error`: `boolean`.
- Native `<input>` props: `checked`, `defaultChecked`, `onChange`, `disabled`, `name`, `value`, …

**RadioItem props**: all `Radio` props plus `label`, `hint`, `reverse`.

**Usage Notes**:
- Give every radio in a set the **same `name`** so the browser enforces single-selection.
- Use `RadioItem` for labelled options.

```tsx
// ✅ CORRECT — shared name enforces single selection
<RadioItem name="plan" value="free" label="Free" checked={plan === "free"} onChange={onPlan} />
<RadioItem name="plan" value="pro" label="Pro" checked={plan === "pro"} onChange={onPlan} />

// ❌ WRONG — no shared name; both can be selected at once
<RadioItem label="Free" />
<RadioItem label="Pro" />
```

**Example**:

```tsx
import { RadioItem } from "@devmaprivate/ui-astra";

<RadioItem name="size" value="s" label="Small" hint="Fits most" defaultChecked />
```
