### AvatarLabel

**Purpose**: An `Avatar` paired with a name and optional subtitle.

**When to use**:
- Showing a person/entity with their name (list rows, comment headers, account menus).

**When NOT to use**:
- Avatar alone → `Avatar`. Multiple stacked avatars → `AvatarGroup`.

**Structure**: Compound-by-composition; renders a `<div>` containing an `Avatar` + text block. `ref` → the div.

**Props**:
- `name`: `string` — primary text.
- `subtitle`: `string` — secondary text (hidden unless provided).
- `size`: `"sm" | "md" | "lg" | "xl"` — default `"sm"` (maps internally to a larger Avatar size).
- `type`: `"initials" | "image"`, `initials`, `src`.
- `vertical`: `boolean` — stack avatar above text.
- `square`, `story`, `status`, `statusState` — forwarded to the inner `Avatar`.

**Usage Notes**:
- Set avatar content (`initials` or `type="image"` + `src`) here, not by nesting an `<Avatar>` child — AvatarLabel renders its own Avatar.

```tsx
// ✅ CORRECT — name + subtitle + presence in one component
<AvatarLabel name="Adam Cox" subtitle="Product Designer" type="image" src={photo} status />

// ❌ WRONG — hand-assembling avatar + text instead of AvatarLabel
<div style={{ display: "flex", gap: 8 }}>
  <Avatar type="image" src={photo} />
  <div><b>Adam Cox</b><div>Product Designer</div></div>
</div>
```

**Example**:

```tsx
import { AvatarLabel } from "@devmaprivate/ui-astra";

<AvatarLabel name="Jordan Lee" subtitle="jordan@example.com" initials="JL" size="md" />
```
