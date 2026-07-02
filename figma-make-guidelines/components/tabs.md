### Tabs & Tab

**Purpose**: A row of tabs with an active indicator. `Tabs` is the `tablist` container; `Tab` is a single tab.

**When to use**:
- Switching between peer views/panels in the same context.

**When NOT to use**:
- Hierarchical location → use `Breadcrumb`.
- One-of-N form choice → use `Radio`.

**Structure**: Compound. `Tabs` renders `<div role="tablist">`; `Tab` renders `<button role="tab" aria-selected>`. Selection is **controlled by you** — set `active` on the selected `Tab` and handle `onClick` to change which panel shows. There is no internal panel/state management.

**Tabs props**:
- `children`: `ReactNode` — the `Tab`s.
- `size`: `"sm" | "md" | "lg"` — default `"lg"`.
- `variant`: `"v1" … "v7"` — Figma style variants; default `"v1"`.

**Tab props**:
- `children`: `ReactNode` — label.
- `active`: `boolean` — selected state.
- `icon`: `ReactNode` — leading icon element; `tag`: `ReactNode` — trailing badge (e.g. a `Tag`).
- `disabled`: `boolean`.

**Usage Notes**:
- Drive `active` from your own state; render the corresponding panel yourself below the `Tabs`.
- Keep `variant` consistent across a tab set.

```tsx
// ✅ CORRECT — controlled active tab, panel rendered by the app
<Tabs>
  <Tab active={tab === "overview"} onClick={() => setTab("overview")}>Overview</Tab>
  <Tab active={tab === "activity"} onClick={() => setTab("activity")} tag={<Tag size="xs">3</Tag>}>Activity</Tab>
</Tabs>
{tab === "overview" ? <Overview /> : <Activity />}

// ❌ WRONG — no active tab set; relying on Tabs to manage panels (it doesn't)
<Tabs>
  <Tab>Overview</Tab>
  <Tab>Activity</Tab>
</Tabs>
```

**Example**:

```tsx
import { Tabs, Tab, Icon } from "@devmaprivate/ui-astra";

<Tabs size="md" variant="v2">
  <Tab active icon={<Icon name="settings" />}>Settings</Tab>
  <Tab>Members</Tab>
</Tabs>
```
