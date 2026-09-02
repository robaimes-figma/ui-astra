# Code Connect Test App

A standalone implementation of the **Overview — Astra Console** screen from the
[Astra Workflow File](https://www.figma.com/design/0hGcywA8pYTwvQaBiHO4FY/Astra-Workflow-File?node-id=4-2)
(Figma node `4-2`), built to exercise the UI Astra **Code Connect** mappings.

Every component that has a Code Connect mapping in the Figma file is rendered
through its connected `@uiastra/react` counterpart, using the exact props the
Code Connect snippets describe:

| Figma component | `@uiastra/react` component |
| --- | --- |
| Button / button base | `Button` |
| Icon button | `IconButton` |
| Input | `Input` |
| Dropdown | `Dropdown` |
| Info Alert | `Alert` |
| Tag | `Tag` |
| Status | `Status` |
| Avatar | `Avatar` |
| Avatar group | `AvatarGroup` |
| Avatar & Label | `AvatarLabel` |

The sidebar chrome, top bar, stat cards, and panels are composed from design
tokens in `src/shell.css` (the system has no Sidebar/Shell component yet).

## Run

From the repo root (dependencies are shared with the library):

```bash
npx vite --config "Code Connect Test App/vite.config.ts"
# or
cd "Code Connect Test App" && npx vite
```

Then open http://localhost:5174.

The `@uiastra/react` import is aliased to the library **source** (`../src`), so
edits to the design system hot-reload here instantly.
