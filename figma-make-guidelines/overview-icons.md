## Icons

UI Astra does **not** have a separate icons package. There is one `Icon` component with a `name` prop accepting one of a fixed set of names, all exported from `@devmaprivate/ui-astra`.

```tsx
import { Icon } from "@devmaprivate/ui-astra";

<Icon name="search" size={20} />
```

IMPORTANT: `name` must be one of the values in the `IconName` union exported from `@devmaprivate/ui-astra`. **Do not invent icon names** or substitute visually similar ones. If the icon you want is not in the list below, surface a TODO instead of guessing — the icon will render blank if the name is not in the set.

**How to verify an icon exists**: the names live in the `iconNames` array (and the `IconName` type) exported from the package. Check against that list.

**Available icons (20):**

```
arrow-right, calendar, check, check-circle, chevron-down, chevron-left,
chevron-right, chevron-up, close, close-circle, edit, heart, info, minus,
plus, profile-circle, search, settings, star, trash
```

**Sizes**: `size` is a number (px) or any CSS length; **default `24`**. Common in-component uses are `16` and `20`. There is no size variant prop — pass the pixel value.

**Color**: icons inherit `color` via `currentColor`. To recolor an icon, set the surrounding text `color` (ideally a semantic token, e.g. `color: var(--ui-text-body)`). Do not hardcode a hex on the icon.

**Accessibility**: an `Icon` is `aria-hidden` by default (decorative). To make it meaningful standalone, pass `title` — this sets `role="img"` and an `aria-label`.

**Component integration**: components that accept an icon take an **icon element**, not a name string. Pass `<Icon name="…" />` into slots like `Button`'s `leftIcon`/`rightIcon`, `IconButton`'s `icon`, `Input`'s `leftIcon`, `Tag`'s `leftIcon`, `Accordion`'s `icon`, etc. See the "Icons inside components" rule in `overview-components.md`.

**Rules**:
- Do not invent `name` values — use only the 19 names above (verify against `iconNames` / `IconName`).
- Pass an `<Icon>` **element** into component icon slots, not a bare name string.
- Recolor via `currentColor` (surrounding `color`), not a hardcoded hex.

```tsx
// ✅ CORRECT — verified name; element passed into a component slot
<Button leftIcon={<Icon name="plus" />}>Add</Button>

// ❌ WRONG — invented name + string passed instead of an element
<Button leftIcon="add-circle">Add</Button>
```
