### Calendar & Day

**Purpose**: A month-grid date picker with selectable days. `Day` is the individual day cell.

**When to use**:
- Picking a single date from a month view.

**When NOT to use**:
- A free-typed date → use `Input` with `type="date"`.

**Structure**: Self-contained.
- `Calendar` — `<div>`; renders month header (prev/next nav via internal `Icon`), weekday row, and a grid of `Day` cells. Manages the displayed month internally; supports **controlled and uncontrolled** selection. `ref` → the div.
- `Day` — `<button>` day cell (prop `day`, `status`, `outside`); normally rendered by `Calendar`, exported for custom grids.

**Calendar props**:
- `value`: `Date` — controlled selected date.
- `defaultValue`: `Date` — uncontrolled initial selection.
- `onChange`: `(date: Date) => void`.
- `defaultMonth`: `Date` — month shown initially (defaults to today or the selected value).

**Controlled vs uncontrolled**: pass `value` + `onChange` to control the selection; otherwise pass `defaultValue`. Month navigation is always internal.

**Usage Notes**:
- Weeks are Monday-first. Today is highlighted (`focused`), the selection is `selected`.
- Read the chosen date from `onChange`.

```tsx
// ✅ CORRECT — controlled selected date
<Calendar value={date} onChange={setDate} />

// ❌ WRONG — a plain grid of buttons instead of the Calendar component
<div className="grid">{days.map((d) => <button key={d}>{d}</button>)}</div>
```

**Example**:

```tsx
import { Calendar } from "@devmaprivate/ui-astra";

<Calendar defaultValue={new Date()} onChange={(d) => setDeadline(d)} />
```
