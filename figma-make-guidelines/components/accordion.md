### Accordion

**Purpose**: A collapsible section with a header and expandable body.

**When to use**:
- Progressive disclosure of secondary content (FAQs, advanced settings).

**When NOT to use**:
- Switching between peer views → use `Tabs`.
- A transient message → use `Alert`.

**Structure**: Self-contained, single section. Renders a `<div>` with a header `<button aria-expanded aria-controls>` and a body region (uses internal `Icon name="chevron-down"`). Supports **both controlled and uncontrolled** open state. `ref` → the outer div.

**Props**:
- `title`: `ReactNode` — **required**; header text.
- `children`: `ReactNode` — expanded content.
- `icon`: `ReactNode` — leading icon element.
- `open`: `boolean` — controlled open state.
- `defaultOpen`: `boolean` — uncontrolled initial state; default `false`.
- `onOpenChange`: `(open: boolean) => void`.
- `size`: `"sm" | "md" | "xl"` — default `"sm"`.
- `outline`: `boolean` — bordered instead of filled.
- `disabled`: `boolean`.

**Controlled vs uncontrolled**: pass `open` + `onOpenChange` to control it; otherwise pass `defaultOpen` and let it manage itself. Do not pass `open` without handling `onOpenChange` — it will appear frozen.

**Usage Notes**:
- For a set of accordions where only one may be open, control `open` on each from shared state.
- Each `Accordion` is a single section; render several for a list.

```tsx
// ✅ CORRECT — uncontrolled accordion with defaultOpen
<Accordion title="Shipping details" defaultOpen>
  <p>Ships in 2–3 business days.</p>
</Accordion>

// ❌ WRONG — controlled open with no onOpenChange; it can never toggle
<Accordion title="Shipping details" open={true}>…</Accordion>
```

**Example**:

```tsx
import { Accordion, Icon } from "@devmaprivate/ui-astra";

<Accordion title="Advanced" icon={<Icon name="settings" />} open={open} onOpenChange={setOpen}>
  <SettingsForm />
</Accordion>
```
