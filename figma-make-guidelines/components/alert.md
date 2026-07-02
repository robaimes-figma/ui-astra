### Alert

**Purpose**: A notification banner with an icon, title/description, optional dismiss control, and optional action buttons.

**When to use** (decision tree):
- An inline status/feedback message tied to a region or the page → `Alert`.
- A small static label/chip → use `Tag`.
- A presence dot → use `Status`.

**Structure**: Self-contained; renders `<div role="alert">` with an icon slot, content (title/description/actions), and an optional close button (uses internal `Icon`). `ref` → the div.

**Props**:
- `type`: `"default" | "success" | "error" | "warning"` — semantic type; default `"default"`. Drives the color and the default icon.
- `title`: `ReactNode`, `description`: `ReactNode`.
- `icon`: `ReactNode` — override the leading icon (element).
- `closable`: `boolean` — show the dismiss control; `onClose`: `() => void`.
- `actions`: `ReactNode` — action buttons; put `<Button>`s here.

**Usage Notes**:
- Choose `type` semantically (`error` for failures, `success` for confirmations) — the color comes from the matching feedback tokens.
- If `closable`, handle `onClose` to actually remove/hide the alert.
- Put `Button`s in `actions`, not free-floating below the alert.

Each `type` has a sensible default icon (`error` → `close-circle`, `success` → `check-circle`, `warning`/`default` → `info`); pass `icon` only to override it.

```tsx
// ✅ CORRECT — semantic type; default error icon is used, actions in the actions slot
<Alert type="error" title="Upload failed" description="The file was too large."
  closable onClose={dismiss}
  actions={<Button size="sm" variant="secondary" onClick={retry}>Retry</Button>} />

// ❌ WRONG — hand-built colored div instead of Alert; buttons outside the component
<div style={{ background: "#ffd8d6", padding: 12 }}>Upload failed</div>
<Button onClick={retry}>Retry</Button>
```

**Example**:

```tsx
import { Alert, Button } from "@devmaprivate/ui-astra";

<Alert type="success" title="Saved" description="Your changes are live." closable onClose={hide} />
```
