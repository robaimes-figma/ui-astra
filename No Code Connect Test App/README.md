# No Code Connect Test App

A standalone implementation of the **Overview — Astra Console** screen from the
[Astra Workflow File](https://www.figma.com/design/0hGcywA8pYTwvQaBiHO4FY/Astra-Workflow-File?node-id=110-3273)
(Figma node `110-3273`, "No Code Connect Console").

This is the counterpart to the **Code Connect Test App**. It renders the exact
same screen — but **without the design system**. Nothing is imported from
`@uiastra/react`: every button, tag, avatar, alert, field, and status dot is
hand-built from plain elements, hardcoded values, and inline SVGs. It's what you
get from a Figma export when the file carries no Code Connect mappings.

| | Code Connect Test App | No Code Connect Test App |
| --- | --- | --- |
| Components | `@uiastra/react` (`Button`, `Tag`, `Avatar`, `Alert`, …) | hand-rolled markup + CSS classes |
| Icons | design-system `<Icon>` | inline SVGs (`src/icons.tsx`) |
| Styling | `--ui-*` design tokens (re-themes light/dark/accent) | raw hex/px values read from the frame |
| Depends on the library | yes (aliased to `../src`) | no — fully self-contained |

## Run

From the repo root:

```bash
npx vite --config "No Code Connect Test App/vite.config.ts"
# or
cd "No Code Connect Test App" && npx vite
```

Then open http://localhost:5175.

Because it imports nothing from the design system, editing the library has no
effect here — that's the point of the comparison.
