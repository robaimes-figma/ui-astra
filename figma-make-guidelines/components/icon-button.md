### IconButton

**Purpose**: An icon-only, square button. Shares Button's type/size/state/corner axes but renders a single icon and no label.

**When to use**:
- Compact, self-explanatory actions (close, edit, settings, search) where a label would be redundant.

**When NOT to use**:
- Actions whose meaning isn't obvious from the icon alone → use `Button` with a label.
- No `variant="link"` here (unlike Button).

**Structure**: Self-contained `<IconButton>`. Renders a native `<button>`; forwards `ref` and native button attributes.

**Props**:
- `icon`: `ReactNode` — **required**; the icon element (`<Icon name="…" />`).
- `aria-label`: `string` — **required**; the accessible name (there is no visible text).
- `variant`: `"primary" | "secondary" | "tertiary" | "ghost" | "danger"` — default `"primary"`.
- `size`: `"xs" | "sm" | "md" | "lg" | "xl"` — default `"md"`.
- `sharp` / `pill`: `boolean` corner modifiers.
- `state`: `"default" | "hover" | "focused" | "disable"`.
- `htmlType`: `"button" | "submit" | "reset"` — default `"button"`.

**Usage Notes**:
- `aria-label` is required — an icon-only control with no accessible name is a defect.
- Use `ghost` or `tertiary` for toolbar/inline icon actions; reserve `primary` for a genuinely primary icon action.

```tsx
// ✅ CORRECT — icon element + required aria-label
<IconButton icon={<Icon name="close" />} aria-label="Close" variant="ghost" />

// ❌ WRONG — missing aria-label (inaccessible), icon passed as a string
<IconButton icon="close" variant="ghost" />
```

**Example**:

```tsx
import { IconButton, Icon } from "@devmaprivate/ui-astra";

<IconButton icon={<Icon name="settings" />} aria-label="Settings" size="sm" />
```
