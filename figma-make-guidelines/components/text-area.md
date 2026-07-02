### TextArea

**Purpose**: Multi-line text field — the multiline variant of the Input field system.

**When to use**:
- Free-form multi-line entry (comments, descriptions, messages).

**When NOT to use**:
- Single-line entry → use `Input`.
- Fixed option selection → use `Dropdown`.

**Structure**: Self-contained; renders `<label class="ui-field ui-field--textarea">` wrapping a `<textarea>`. `ref` forwards to the `<textarea>`; `className` applies to the outer wrapper.

**Props**:
- `size`: `"sm" | "md" | "lg"` — default `"sm"`.
- `shape`: `"default" | "underline" | "square" | "pill"` — default `"default"`.
- `outline`: `boolean`, `error`: `boolean`.
- `hint`: `ReactNode` — helper text.
- `rows`: native, default `3`.
- Accepts native `<textarea>` props (`value`, `defaultValue`, `onChange`, `placeholder`, `disabled`, …).

**Controlled vs uncontrolled**: `value` + `onChange` for controlled; `defaultValue` for uncontrolled.

**Usage Notes**:
- Use `error` + `hint` for validation, same as Input.

```tsx
// ✅ CORRECT — DS TextArea with hint and rows
<TextArea rows={4} hint="Max 500 characters" value={notes} onChange={onNotes} />

// ❌ WRONG — raw textarea styled by hand instead of the DS component
<textarea style={{ border: "1px solid #ccc", padding: 8 }} />
```

**Example**:

```tsx
import { TextArea } from "@devmaprivate/ui-astra";

<TextArea size="md" rows={5} placeholder="Write a description…" />
```
