### Input

**Purpose**: Single-line text field with sizes, shape variants, optional icons, and hint text.

**When to use**:
- Any single-line text entry (text, email, number, search…). Set the native `type` for the input mode.

**When NOT to use**:
- Multi-line text → use `TextArea`.
- Choosing from a fixed option list → use `Dropdown`.

**Structure**: Self-contained. Renders a `<label class="ui-field">` wrapping the `<input>`; `ref` forwards to the `<input>`. `className` applies to the **outer wrapper**.

**Props**:
- `size`: `"sm" | "md" | "lg"` — default `"sm"`.
- `shape`: `"default" | "underline" | "sharp" | "pill"` — default `"default"`.
- `outline`: `boolean` — transparent fill + border.
- `error`: `boolean` — error styling.
- `leftIcon` / `rightIcon`: `ReactNode` — icon **element** slots.
- `hint`: `ReactNode` — helper text under the field.
- `state`: `"default" | "hover" | "error" | "disable" | "selected"` — force a visual state (docs).
- Accepts native `<input>` props (`value`, `defaultValue`, `onChange`, `placeholder`, `type`, `disabled`, …).

**Controlled vs uncontrolled**: pass `value` + `onChange` for controlled; `defaultValue` works for uncontrolled (forwarded to the native input).

**Usage Notes**:
- Prefer the `error` boolean + `hint` for validation messaging rather than a separate error component.
- Set the input mode with the native `type` prop (`type="email"`), which passes straight through.

```tsx
// ✅ CORRECT — error state + hint convey validation; icon is an element
<Input error hint="Enter a valid email" leftIcon={<Icon name="search" />} value={q} onChange={onQ} />

// ❌ WRONG — custom red border + separate manual error text instead of error/hint
<Input style={{ border: "1px solid red" }} />
<span style={{ color: "red" }}>Enter a valid email</span>
```

**Example**:

```tsx
import { Input, Icon } from "@devmaprivate/ui-astra";

<Input size="md" type="email" placeholder="you@company.com"
  leftIcon={<Icon name="profile-circle" />} hint="We'll never share it." />
```
