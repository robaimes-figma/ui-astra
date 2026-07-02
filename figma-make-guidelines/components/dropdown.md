### Dropdown

**Purpose**: A native `<select>` styled to match the Input field system, with a trailing chevron.

**When to use**:
- Choosing one value from a fixed list of options (4–20 or so).

**When NOT to use**:
- Free-form text → use `Input`.
- A command/action menu or large searchable list → use `Command`.
- Multi-line entry → use `TextArea`.

**Structure**: Self-contained; wraps a native `<select>` in the shared `ui-field` shell. `ref` forwards to the `<select>`. `className` applies to the outer wrapper. The chevron uses the internal `Icon name="chevron-down"`.

**Props**:
- `size`: `"sm" | "md" | "xl"` — default `"sm"`.
- `shape`: `"default" | "underline" | "square" | "pill"` — default `"default"`.
- `outline`: `boolean`, `error`: `boolean`.
- `options`: `DropdownOption[]` — `{ label: string; value: string; disabled?: boolean }`. Alternatively pass `<option>` children.
- `leftIcon`: `ReactNode` — leading icon element.
- `hint`: `ReactNode`.
- Accepts native `<select>` props (`value`, `defaultValue`, `onChange`, `disabled`, …).

**Usage Notes**:
- Prefer the `options` prop over hand-writing `<option>` children when the list is data-driven.
- It's a real `<select>` — controlled via `value`/`onChange`, uncontrolled via `defaultValue`.

```tsx
// ✅ CORRECT — data-driven options, controlled value
<Dropdown value={role} onChange={(e) => setRole(e.target.value)}
  options={[{ label: "Admin", value: "admin" }, { label: "Member", value: "member" }]} />

// ❌ WRONG — using an Input to fake a select, or a non-DS custom menu
<Input value={role} onFocus={openCustomMenu} />
```

**Example**:

```tsx
import { Dropdown } from "@devmaprivate/ui-astra";

<Dropdown size="md" hint="Pick a timezone"
  options={[{ label: "UTC", value: "utc" }, { label: "PST", value: "pst" }]} />
```
