### Tooltip

**Purpose**: A small dark bubble with a directional arrow that describes the wrapped trigger, shown on hover/focus.

**When to use** (decision tree):
- Brief supplementary help on hover/focus of a control → `Tooltip`.
- A persistent inline message → use `Alert`.
- A menu/list of actions → use `Command`.

**Structure**: Self-contained wrapper. Renders a `<span class="ui-tooltip">` that wraps the trigger (`children`) and a bubble (`role="tooltip"`). CSS-driven (hover/focus) — **no portal**, so it renders reliably in the Figma Make preview.

**Props**:
- `content`: `ReactNode` — **required**; the tooltip text/content.
- `children`: `ReactNode` — **required**; the trigger element the tooltip describes.
- `placement`: `"up" | "down" | "left" | "right"` — arrow direction; default `"up"`.
- `open`: `boolean` — force the bubble visible (docs/testing).

**Usage Notes**:
- Wrap the trigger as `children`; put the message in `content` (don't nest another tooltip).
- Keep content short — for anything interactive or lengthy, use a different pattern.

```tsx
// ✅ CORRECT — trigger wrapped as children, message in content
<Tooltip content="Delete permanently" placement="up">
  <IconButton icon={<Icon name="trash" />} aria-label="Delete" />
</Tooltip>

// ❌ WRONG — content passed as children; no trigger wrapped
<Tooltip>Delete permanently</Tooltip>
```

**Example**:

```tsx
import { Tooltip, IconButton, Icon } from "@devmaprivate/ui-astra";

<Tooltip content="Search" placement="down">
  <IconButton icon={<Icon name="search" />} aria-label="Search" />
</Tooltip>
```
