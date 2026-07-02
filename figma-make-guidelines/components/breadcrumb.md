### Breadcrumb & BreadcrumbItem

**Purpose**: A breadcrumb trail. `Breadcrumb` inserts separators between `BreadcrumbItem`s.

**When to use**:
- Showing hierarchical location within the app.

**When NOT to use**:
- Switching between peer views → use `Tabs`.
- Primary site navigation → use `NavBar`.

**Structure**: Compound.
- `Breadcrumb` — `<nav aria-label="Breadcrumb">`; renders children with separators between them. Default separator is `Icon name="chevron-right"`; override via `separator`.
- `BreadcrumbItem` — renders an `<a>` when `link` (default), or a `<span aria-current="page">` when `link={false}` (the current page).

**BreadcrumbItem props**:
- `children`: `ReactNode` — label.
- `link`: `boolean` — clickable link vs. current page; default `true`. **Set `link={false}` on the last (current) item.**
- `iconPlacement`: `"none" | "left" | "right" | "both" | "icon-only"`; `leftIcon` / `rightIcon`: `ReactNode`.
- `href`: `string`; `state`: `"default" | "hover" | "disable"`.

**Usage Notes**:
- Mark the final crumb with `link={false}` so it renders as the current page (not a link).
- Only pass `BreadcrumbItem`s as children — the separator insertion assumes it.

```tsx
// ✅ CORRECT — last item is the current page (link={false})
<Breadcrumb>
  <BreadcrumbItem href="/">Home</BreadcrumbItem>
  <BreadcrumbItem href="/settings">Settings</BreadcrumbItem>
  <BreadcrumbItem link={false}>Profile</BreadcrumbItem>
</Breadcrumb>

// ❌ WRONG — current page still a link; separators typed by hand
<Breadcrumb>
  <BreadcrumbItem href="/">Home</BreadcrumbItem>
  <span>/</span>
  <BreadcrumbItem href="/profile">Profile</BreadcrumbItem>
</Breadcrumb>
```

**Example**:

```tsx
import { Breadcrumb, BreadcrumbItem, Icon } from "@devmaprivate/ui-astra";

<Breadcrumb separator={<Icon name="chevron-right" size={14} />}>
  <BreadcrumbItem href="/" iconPlacement="left" leftIcon={<Icon name="profile-circle" />}>Home</BreadcrumbItem>
  <BreadcrumbItem link={false}>Account</BreadcrumbItem>
</Breadcrumb>
```
