## Components

Always prefer components from `@devmaprivate/ui-astra` if they are available. Each component has a guidelines file in `components/` with usage examples and additional context. You MUST follow all relevant instructions and read a component's file before using it.

UI Astra is a **flat** component library (no atomic-design folders). Every exported component appears once in the table below — **this table is exhaustive.**

IMPORTANT: Do NOT invent or import a UI Astra component that is not in this table (there is no `EmptyState`, `Modal`, `Dialog`, `Drawer`, `Menu`, `Skeleton`, `Badge`, etc.). If no listed component fits, compose the UI from listed components plus plain HTML styled with UI Astra tokens (`var(--ui-…)` and the utility text classes). For example, build an empty state from a `<div>`, a heading utility class, a caption color token, and a `Button` — do not reach for a component that isn't listed.

| Component | Purpose | Guidelines |
|---|---|---|
| Button | Standard clickable action (6 variants) | [button.md](components/button.md) |
| IconButton | Icon-only square button | [icon-button.md](components/icon-button.md) |
| ButtonGroup | Segmented group of buttons | [button-group.md](components/button-group.md) |
| Input | Single-line text field | [input.md](components/input.md) |
| Dropdown | Styled native `<select>` | [dropdown.md](components/dropdown.md) |
| TextArea | Multi-line text field | [text-area.md](components/text-area.md) |
| Checkbox / CheckboxItem | Boolean check (+ labelled) | [checkbox.md](components/checkbox.md) |
| Radio / RadioItem | Single choice (+ labelled) | [radio.md](components/radio.md) |
| Toggle / ToggleItem | On/off switch (+ labelled) | [toggle.md](components/toggle.md) |
| ToggleCounter | Icon + count toggle (like/upvote) | [toggle-counter.md](components/toggle-counter.md) |
| Tag | Compact chip/label | [tag.md](components/tag.md) |
| Status | Presence/verification dot | [status.md](components/status.md) |
| Avatar | User avatar (initials/image) | [avatar.md](components/avatar.md) |
| AvatarLabel | Avatar + name/subtitle | [avatar-label.md](components/avatar-label.md) |
| AvatarGroup | Overlapping avatar stack | [avatar-group.md](components/avatar-group.md) |
| Breadcrumb / BreadcrumbItem | Hierarchy trail | [breadcrumb.md](components/breadcrumb.md) |
| Tabs / Tab | Peer-view switcher | [tabs.md](components/tabs.md) |
| Pagination | Numbered page navigation | [pagination.md](components/pagination.md) |
| ValuePaginator | Prev/value/next numeric stepper | [value-paginator.md](components/value-paginator.md) |
| Accordion | Collapsible section | [accordion.md](components/accordion.md) |
| Alert | Notification banner | [alert.md](components/alert.md) |
| Tooltip | Hover/focus help bubble | [tooltip.md](components/tooltip.md) |
| Rating / RatingWithLabel | Star rating | [rating.md](components/rating.md) |
| Loading | Spinner / bouncing dots | [loading.md](components/loading.md) |
| Command / CommandItem | Command palette / menu list | [command.md](components/command.md) |
| Card | Content container | [card.md](components/card.md) |
| Table (+ Head/Body/Row/Cell/ColumnTitle) | Data table primitives | [table.md](components/table.md) |
| Calendar / Day | Month-grid date picker | [calendar.md](components/calendar.md) |
| NavBar | App navigation bar | [nav-bar.md](components/nav-bar.md) |

## Non-component exports

IMPORTANT: For state and values already owned by UI Astra, use these exports instead of building your own equivalents.

### Theme

| Export | Purpose |
|---|---|
| `ThemeProvider` | Sets `data-theme`/`data-accent`/`data-radius`; wrap the app to change theme at runtime. See `overview-setup.md`. |
| `useTheme()` | Read/mutate the active theme: `{ theme, accent, radius, setTheme, setAccent, setRadius, toggleTheme }`. Use this to build theme switchers — do NOT track theme in your own state. |

### Design tokens (values, not components)

| Export | Purpose |
|---|---|
| `tokens` | Aggregated object: `{ spacing, spacingPx, colors, corner, radius, typography, shadows, focusRing, blur }`. |
| `colors`, `spacing`, `radius`, `corner`, `typography`, `shadows`, `focusRing`, `blur` | Individual token groups. Also the color ramps `base`, `gray`, `ngray`, `lgreen`, `lblue`, `blue`, `red`, `green`, `yellow`, `accent`, and `semantic`. |

Prefer CSS custom properties (`var(--ui-…)`) for styling; use the TS token objects when you need values in JS. See the `design-tokens/` files. Types available: `IconName`, `SpacingToken`, `RadiusMode`, `ShadowToken`, `BlurToken`, `TypographyToken`, `TextStyle`, `ColorTheme`, `Accent`.

## Cross-cutting rules

IMPORTANT: Every UI Astra component uses `forwardRef`, extends its underlying HTML element's props, and **forwards `className` and spreads remaining native attributes onto its root element**. Consequences:

- **`className` is safe for layout overrides** (margin, grid placement, width) — it is appended to the component's own classes, not dropped. Do NOT use it to restyle component internals; use the documented props and tokens instead.
- **Native attributes pass through** (`onClick`, `disabled`, `aria-*`, `data-*`, `id`, form attributes). Use them directly.
- For field components (`Input`, `Dropdown`, `TextArea`) `className` applies to the **outer wrapper**; `ref` forwards to the inner `<input>`/`<select>`/`<textarea>`.

### Icons inside components (verify — do not guess)

IMPORTANT: Components that accept an icon take an **icon element** (`<Icon name="…" />`), NOT a name string. This applies to `Button` (`leftIcon`/`rightIcon`), `IconButton` (`icon`), `Input`/`Dropdown` (`leftIcon`), `Tag` (`leftIcon`/`rightIcon`), `Accordion` (`icon`), `Tabs`'s `Tab` (`icon`), `ToggleCounter` (`icon`/`activeIcon`), `Command`'s `CommandItem` (`icon`), `Card` (via `media`/children), `Breadcrumb`'s `BreadcrumbItem` (`leftIcon`/`rightIcon`), `Alert` (`icon`). The bare `name`-string form is only for the `Icon` component itself. See `overview-icons.md`.

## General usage and best practices

### Common props

- `size` — most components accept a `size` prop, but the **scales differ**: buttons use `xs|sm|md|lg|xl`; fields use `sm|md|lg` (Dropdown `sm|md|xl`); selection controls use `sm|md|xl`; avatars use `xs…xxl`. Check the component's file for its scale; do not assume one scale across components.
- Components extend their native element's props (e.g. `Button` accepts `<button>` props, `Input` accepts `<input>` props).

### Controlled vs uncontrolled

- Form/stateful components are thin wrappers over native elements. Controlled: pass `value`/`checked` + `onChange`. Uncontrolled: pass `defaultValue`/`defaultChecked` (forwarded to the native element).
- `Accordion` and `Calendar` additionally support both modes with `open`/`defaultOpen` and `value`/`defaultValue`. Do not pass the controlled prop (`open`, `value`) without its `onChange`/`onOpenChange`, or the control appears frozen.
- `Tabs`, `Pagination`, and `ValuePaginator` are **fully controlled** — they hold no internal selection state; you must supply the current value and an `onChange`.

### Choosing between similar components (decision trees)

**Boolean / choice controls**
- Independent on/off options, multi-select → `Checkbox` / `CheckboxItem`
- Exactly one of a small set → `Radio` / `RadioItem`
- Instant on/off setting (a switch) → `Toggle` / `ToggleItem`
- One of many options from a list (form) → `Dropdown`
- Like/upvote with a count → `ToggleCounter`

**Numeric navigation**
- Many discrete numbered pages → `Pagination`
- Step one bounded number up/down → `ValuePaginator`

**Actions vs selection lists**
- List of commands/actions or a menu → `Command` / `CommandItem`
- Pick one value from a fixed list → `Dropdown`

**Messaging / status**
- Inline message tied to a region → `Alert`
- Small static label/chip → `Tag`
- Presence/verification dot → `Status`
- Brief hover/focus help → `Tooltip`

**Avatars**
- Just the avatar → `Avatar`
- Avatar + name → `AvatarLabel`
- Multiple stacked → `AvatarGroup`

**Navigation**
- Top-level app chrome → `NavBar`
- Hierarchical location → `Breadcrumb`
- Peer-view switching → `Tabs`
