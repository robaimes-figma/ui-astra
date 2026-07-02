### Table (Table, TableHead, TableBody, TableRow, TableCell, ColumnTitle)

**Purpose**: A styled table primitive set that maps onto native table elements, with a sortable header cell.

**When to use**:
- Displaying tabular data in rows and columns.

**When NOT to use**:
- A list of actions/commands → use `Command`.
- A stack of cards/tiles → use `Card`.

**Structure**: Compound; each export wraps a native table element and forwards `ref` + native attributes:
- `Table` → `<table>` (prop: `size`).
- `TableHead` → `<thead>`, `TableBody` → `<tbody>`, `TableRow` → `<tr>`, `TableCell` → `<td>`.
- `ColumnTitle` → `<th>` with a sort affordance (uses internal `Icon` chevrons).

**Table props**:
- `size`: `"sm" | "md" | "lg"` — row density; default `"md"`.

**ColumnTitle props**:
- `children`: `ReactNode` — header label.
- `sort`: `"asc" | "desc" | "none"` — sort indicator (sets `aria-sort`).
- `onSort`: `() => void` — makes the header a sortable button; omit for a non-sortable header.

**Usage Notes**:
- Compose the native structure: `Table > TableHead > TableRow > ColumnTitle`, then `TableBody > TableRow > TableCell`.
- Provide `onSort` only for sortable columns; drive `sort` from your sort state.

```tsx
// ✅ CORRECT — DS table primitives; sortable header driven by state
<Table size="sm">
  <TableHead>
    <TableRow>
      <ColumnTitle sort={sort} onSort={toggleSort}>Name</ColumnTitle>
      <ColumnTitle>Email</ColumnTitle>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow><TableCell>Adam</TableCell><TableCell>adam@example.com</TableCell></TableRow>
  </TableBody>
</Table>

// ❌ WRONG — raw <table> with ad-hoc styles instead of the DS primitives
<table className="my-table"><tr><th>Name</th></tr></table>
```

**Example**:

```tsx
import { Table, TableHead, TableBody, TableRow, TableCell, ColumnTitle } from "@devmaprivate/ui-astra";

<Table>
  <TableHead><TableRow><ColumnTitle>Item</ColumnTitle><ColumnTitle>Qty</ColumnTitle></TableRow></TableHead>
  <TableBody>{rows.map((r) => (
    <TableRow key={r.id}><TableCell>{r.name}</TableCell><TableCell>{r.qty}</TableCell></TableRow>
  ))}</TableBody>
</Table>
```
