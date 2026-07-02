### Command & CommandItem

**Purpose**: A command palette / menu list. `Command` is the `listbox` container; `CommandItem` is a row with icon, label, and optional shortcut.

**When to use** (decision tree):
- A list of actions/commands or a menu of selectable rows → `Command` + `CommandItem`.
- Choosing one value from a fixed form list → use `Dropdown`.
- Brief hover help → use `Tooltip`.

**Structure**: Compound.
- `Command` — `<div role="listbox">`; container for items.
- `CommandItem` — `<div role="option" aria-selected aria-disabled>` with icon/label/shortcut slots.

Selection/keyboard handling is **yours to wire** (via `active`, `onClick`, `disabled`); the components are presentational.

**CommandItem props**:
- `children`: `ReactNode` — label.
- `icon`: `ReactNode` — leading icon element.
- `shortcut`: `ReactNode` — trailing hint (e.g. `"⌘K"`).
- `active`: `boolean` — highlighted/hover state.
- `disabled`: `boolean`.
- Native `<div>` props (`onClick`, …).

**Usage Notes**:
- Put `CommandItem`s inside `Command`.
- Drive `active` (e.g. from keyboard navigation) and handle `onClick` per item.

```tsx
// ✅ CORRECT — listbox of command rows with icon + shortcut
<Command>
  <CommandItem icon={<Icon name="edit" />} shortcut="⌘E" onClick={onEdit}>Edit</CommandItem>
  <CommandItem icon={<Icon name="trash" />} active onClick={onDelete}>Delete</CommandItem>
</Command>

// ❌ WRONG — a Dropdown used to present actions (Dropdown is for value selection)
<Dropdown options={[{ label: "Edit", value: "edit" }]} />
```

**Example**:

```tsx
import { Command, CommandItem, Icon } from "@devmaprivate/ui-astra";

<Command>
  <CommandItem icon={<Icon name="search" />} shortcut="⌘K">Search…</CommandItem>
  <CommandItem icon={<Icon name="settings" />}>Settings</CommandItem>
</Command>
```
