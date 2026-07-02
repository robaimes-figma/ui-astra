### NavBar

**Purpose**: An application navigation bar with brand, center items, and right-aligned actions.

**When to use**:
- Top-level app navigation chrome.

**When NOT to use**:
- Hierarchical location within a page → use `Breadcrumb`.
- Switching peer views inside a page → use `Tabs`.

**Structure**: Self-contained; renders `<nav>` with `brand`, `items`, and `actions` slots. `ref` → the nav.

**Props**:
- `brand`: `ReactNode` — logo/brand slot.
- `items`: `ReactNode` — center navigation items.
- `actions`: `ReactNode` — right-aligned actions (also accepts `children` as a fallback for actions).
- `device`: `"desktop" | "tablet" | "mobile"` — layout target; default `"desktop"`.
- `type`: `"square" | "rounded"` — corner style; default `"square"`.

**Usage Notes**:
- Fill the three slots (`brand`, `items`, `actions`) rather than laying out a custom flex bar.
- Put navigation links in `items` and account/CTA controls (`Button`, `Avatar`, `IconButton`) in `actions`.

```tsx
// ✅ CORRECT — brand / items / actions slots
<NavBar
  brand={<Logo />}
  items={<Tabs><Tab active>Home</Tab><Tab>Docs</Tab></Tabs>}
  actions={<AvatarLabel name="Adam Cox" initials="AC" />}
/>

// ❌ WRONG — hand-built flex bar instead of NavBar
<div style={{ display: "flex", justifyContent: "space-between", padding: 16 }}>…</div>
```

**Example**:

```tsx
import { NavBar, Button, Icon, IconButton } from "@devmaprivate/ui-astra";

<NavBar brand={<Logo />} type="rounded"
  actions={<><IconButton icon={<Icon name="search" />} aria-label="Search" /><Button>Sign in</Button></>} />
```
