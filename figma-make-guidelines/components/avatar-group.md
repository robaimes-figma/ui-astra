### AvatarGroup

**Purpose**: An overlapping stack of avatars, with an optional "+N" overflow chip and caption.

**When to use**:
- Showing multiple participants compactly (attendees, collaborators, members).

**When NOT to use**:
- A single avatar (+name) → `Avatar` / `AvatarLabel`.

**Structure**: Compound-by-composition; renders a `<div>` and expects `<Avatar>` elements as children. `ref` → the div.

**Props**:
- `children`: `ReactNode` — the `<Avatar>` elements to stack.
- `size`: `AvatarSize` — controls overlap spacing; default `"sm"`.
- `max`: `number` — cap shown avatars; the remainder collapse into a `+N` chip.
- `label`: `ReactNode` — optional caption.
- `side`: `"left" | "right"` — stack direction / caption side; default `"left"`.

**Usage Notes**:
- Pass `<Avatar>` children directly; set `max` to cap the visible count (the overflow chip is computed for you).
- Keep child avatars the same size for a clean stack.

```tsx
// ✅ CORRECT — Avatar children with an overflow cap
<AvatarGroup max={3} label="+ 5 others">
  <Avatar initials="AC" />
  <Avatar initials="JL" />
  <Avatar initials="MB" />
  <Avatar initials="RW" />
  <Avatar initials="TS" />
</AvatarGroup>

// ❌ WRONG — manual negative margins instead of AvatarGroup
<div style={{ display: "flex" }}>
  <Avatar initials="AC" style={{ marginRight: -8 }} />
  <Avatar initials="JL" style={{ marginRight: -8 }} />
</div>
```

**Example**:

```tsx
import { AvatarGroup, Avatar } from "@devmaprivate/ui-astra";

<AvatarGroup max={4}>
  {team.map((m) => <Avatar key={m.id} initials={m.initials} />)}
</AvatarGroup>
```
