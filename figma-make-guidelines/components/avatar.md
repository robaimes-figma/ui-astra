### Avatar

**Purpose**: A user/entity avatar — initials, image, or custom icon — with optional border, square shape, story ring, and presence badge.

**When to use** (decision tree):
- Just the avatar → `Avatar`.
- Avatar + name/subtitle → use `AvatarLabel`.
- A stack of overlapping avatars → use `AvatarGroup`.

**Structure**: Self-contained; renders a `<span>`. When `status` is set it renders a `Status` badge internally. `ref` → the span.

**Props**:
- `size`: `"xs" | "sm" | "md" | "lg" | "xl" | "xxl"` — default `"sm"`.
- `type`: `"initials" | "image"` — default `"initials"`.
- `initials`: `string` (shown when `type="initials"`); `src` + `alt` (when `type="image"`).
- `icon`: `ReactNode` — custom icon content that overrides initials/image.
- `border`: `boolean`, `square`: `boolean` (rounded-square vs circle), `story`: `boolean` (story ring).
- `status`: `boolean` — show a presence badge; `statusState`: `StatusState` — which state (default `"online"`).

**Usage Notes**:
- For images, always set `alt`.
- Use the `status`/`statusState` props for presence — the badge size is derived from the avatar size automatically.

```tsx
// ✅ CORRECT — image avatar with alt and a presence badge via props
<Avatar type="image" src={user.photo} alt={user.name} status statusState="online" />

// ❌ WRONG — manually overlaying a Status dot instead of using the status prop
<div style={{ position: "relative" }}>
  <Avatar type="image" src={user.photo} />
  <Status state="online" style={{ position: "absolute", bottom: 0, right: 0 }} />
</div>
```

**Example**:

```tsx
import { Avatar } from "@devmaprivate/ui-astra";

<Avatar size="lg" initials="AC" story />
```
