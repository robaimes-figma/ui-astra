### Rating & RatingWithLabel

**Purpose**: A star rating. `Rating` is the stars; `RatingWithLabel` appends a numeric/text label.

**When to use**:
- Displaying or capturing a 0–max star score.

**When NOT to use**:
- A like/count reaction → use `ToggleCounter`.

**Structure**: Two exports.
- `Rating` — `<div>`; renders `max` stars. Interactive by default (each star is a button); `readOnly` renders static stars. Filled stars use `--ui-warning-surface-default` (gold). `ref` → the div.
- `RatingWithLabel` — `Rating` + a trailing label (`label`, defaults to `value.toFixed(1)`).

**Rating props**:
- `value`: `number` — current rating (0–max); default `0`.
- `max`: `number` — number of stars; default `5`.
- `size`: `"xs" | "sm" | "md" | "lg"` — default `"xs"`.
- `readOnly`: `boolean` — disable interaction.
- `onChange`: `(value: number) => void` — called with the clicked star (1-based).

**RatingWithLabel props**: all `Rating` props plus `label`: `ReactNode`.

**Usage Notes**:
- For display-only ratings, set `readOnly`.
- For input, control `value` and update from `onChange`.

```tsx
// ✅ CORRECT — read-only display and interactive input
<Rating value={4} readOnly />
<Rating value={score} onChange={setScore} />

// ❌ WRONG — hand-rolled star spans instead of the Rating component
<div>{"★★★★☆"}</div>
```

**Example**:

```tsx
import { Rating, RatingWithLabel } from "@devmaprivate/ui-astra";

<RatingWithLabel value={4.5} readOnly size="md" />
```
