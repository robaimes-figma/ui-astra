### ButtonGroup

**Purpose**: Joins adjacent `Button` / `IconButton` elements into a single segmented control — collapses inner radii and shared borders.

**When to use**:
- 2+ related actions that form one control (e.g. a segmented toggle, a split action row).

**When NOT to use**:
- Unrelated buttons spaced apart → just lay them out with a flex `gap` and spacing tokens.

**Structure**: Compound-by-composition. `<ButtonGroup>` wraps `<Button>`/`<IconButton>` children; renders a `<div role="group">`.

**Props**:
- `children`: `ReactNode` — the grouped buttons.
- `pill`: `boolean` — fully rounded outer corners.
- Accepts native `<div>` attributes.

**Usage Notes**:
- Put `Button` or `IconButton` directly as children — the group manages their shared edges.
- Keep variants consistent across the group (don't mix `primary` and `ghost` in one segmented control).

```tsx
// ✅ CORRECT — related buttons wrapped so edges merge into one control
<ButtonGroup>
  <Button variant="secondary">Day</Button>
  <Button variant="secondary">Week</Button>
  <Button variant="secondary">Month</Button>
</ButtonGroup>

// ❌ WRONG — loose buttons with manual margins instead of the group
<div>
  <Button style={{ marginRight: -1 }}>Day</Button>
  <Button style={{ marginRight: -1 }}>Week</Button>
</div>
```

**Example**:

```tsx
import { ButtonGroup, IconButton, Icon } from "@devmaprivate/ui-astra";

<ButtonGroup>
  <IconButton icon={<Icon name="chevron-left" />} aria-label="Previous" />
  <IconButton icon={<Icon name="chevron-right" />} aria-label="Next" />
</ButtonGroup>
```
