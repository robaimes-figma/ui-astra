### Toggle & ToggleItem

**Purpose**: An on/off switch. `Toggle` is the bare switch; `ToggleItem` pairs it with a label and hint.

**When to use** (decision tree):
- An instant on/off setting that applies immediately (dark mode, notifications) → `Toggle` / `ToggleItem`.
- A choice that's only committed on submit, or part of a form group → prefer `Checkbox`.
- One-of-N → use `Radio`.

**Structure**: Two exports.
- `Toggle` — `<span>` wrapping a native `<input type="checkbox" role="switch">` + track/thumb. `ref` → the input. `checked` maps to Figma `On`.
- `ToggleItem` — `<label>` wrapping `Toggle` + text.

**Toggle props**:
- `size`: `"sm" | "md" | "xl"` — default `"sm"`.
- Native `<input>` props: `checked`, `defaultChecked`, `onChange`, `disabled`, …

**ToggleItem props**: all `Toggle` props plus `label`, `hint`, `reverse`.

**Usage Notes**:
- Because it's `role="switch"`, treat it as an immediate action — reflect the change in app state right away.
- Controlled via `checked` + `onChange`; uncontrolled via `defaultChecked`.

```tsx
// ✅ CORRECT — immediate on/off setting as a controlled switch
<ToggleItem label="Dark mode" checked={dark} onChange={(e) => setDark(e.target.checked)} />

// ❌ WRONG — using a Toggle for a one-of-many choice (should be Radio)
<ToggleItem label="Small" />
<ToggleItem label="Large" />
```

**Example**:

```tsx
import { Toggle, ToggleItem } from "@devmaprivate/ui-astra";

<ToggleItem label="Enable notifications" defaultChecked />
```
