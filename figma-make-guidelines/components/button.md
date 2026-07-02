### Button

**Purpose**: The standard clickable action. Six visual types, five sizes, corner modifiers, and left/right icon slots.

**When to use**:
- Any button-triggered action (submit, confirm, navigate-as-action).
- Use `variant="link"` for a text-style action that reads as a link but is a button.

**When NOT to use**:
- Icon-only action → use `IconButton` (it requires an `aria-label`).
- Real navigation to a URL → use an `<a>` / router link, not a Button.
- Two or more adjacent related buttons that should read as one control → wrap in `ButtonGroup`.

**Structure**: Self-contained `<Button>`. Renders a native `<button>`; forwards `ref` and all native button attributes.

**Props**:
- `variant`: `"primary" | "secondary" | "tertiary" | "ghost" | "danger" | "link"` — visual style; default `"primary"`.
- `size`: `"xs" | "sm" | "md" | "lg" | "xl"` — default `"md"`.
- `leftIcon` / `rightIcon`: `ReactNode` — icon **element** slots (pass `<Icon name="…" />`).
- `sharp`: `boolean` — 0-radius corners. `pill`: `boolean` — fully rounded. Default both `false`.
- `fullWidth`: `boolean` — stretch to container width.
- `state`: `"default" | "hover" | "focused" | "disable"` — force a visual state (mainly for docs); `"disable"` also sets native `disabled`.
- `htmlType`: `"button" | "submit" | "reset"` — native behavior; default `"button"`. (Note: `htmlType`, NOT `type` — `type` is repurposed.)
- Also accepts all native `<button>` props (`onClick`, `disabled`, `className`, …).

**Usage Notes**:
- Use exactly one `primary` button per view for the main action; use `secondary`/`tertiary`/`ghost` for the rest.
- `danger` is for destructive actions (delete, remove). Do not style a `primary` button red by hand.
- To set the native submit behavior, use `htmlType="submit"`, not `type`.

**Icons**: pass an **element**, not a name string: `leftIcon={<Icon name="plus" />}`.

```tsx
// ✅ CORRECT — destructive action uses the danger variant + icon element
<Button variant="danger" leftIcon={<Icon name="trash" />} onClick={remove}>
  Delete
</Button>

// ❌ WRONG — primary variant hand-painted red, icon passed as a string
<Button variant="primary" style={{ background: "#f50800" }} leftIcon="trash">
  Delete
</Button>
```

**Example**:

```tsx
import { Button, Icon } from "@devmaprivate/ui-astra";

<Button variant="primary" size="md" htmlType="submit" fullWidth>
  Save changes
</Button>
```
