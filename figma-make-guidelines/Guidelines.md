This project has access to a custom Design System called UI Astra that's installed via an npm package (`@devmaprivate/ui-astra`). Files in the `guidelines/` directory show how to use UI Astra.

UI Astra components have Figma Code Connect bindings (`src/components/**/*.figma.ts`), so the Figma components map to these React components — prefer the real component APIs documented here.

IMPORTANT: UI Astra's stylesheet MUST be imported once at the app root or every component renders unstyled: `import "@devmaprivate/ui-astra/styles.css";`. See `overview-setup.md`.

IMPORTANT: UI Astra defaults to **light** theme, **green** accent, **rounded** corners (baked into `:root` — no provider required). To use dark mode, set `data-theme="dark"` on `<html>` or wrap the app in `<ThemeProvider defaultTheme="dark">`. Never hardcode colors — semantic tokens flip automatically.

## Component Usage Guidelines — READ THIS FIRST

IMPORTANT: Always prefer components from UI Astra if they exist. For example, prefer the UI Astra `Button` component over a raw `<button>` element, and the `Icon` component over inline SVG.

IMPORTANT: Follow these steps IN ORDER before writing any code:

Step 0: Read Setup File (REQUIRED)
Read `overview-setup.md` first. It documents the REQUIRED stylesheet import, the theming attributes/defaults, and the (optional) `ThemeProvider`. Skipping the stylesheet import causes every component to render unstyled — no other guideline file can prevent that.

Step 1: Read Overview Files (REQUIRED)
Read ALL files whose name starts with `overview-` in the guidelines directory:
- overview-setup.md
- overview-components.md
- overview-icons.md

Step 2: Read Design Tokens (REQUIRED)
Read ALL files in the `design-tokens/` folder (colors, typography, spacing, radius, shadows). Do NOT skip this step. Never hardcode a color, size, spacing, radius, or shadow that has a token.

Step 3: Plan what components you need to use (REQUIRED)
Map the UI to UI Astra components. Use the decision trees in `overview-components.md` when two components look interchangeable (e.g. Checkbox vs Radio vs Toggle, Pagination vs ValuePaginator, Alert vs Tag vs Status).

Step 4: Read Component Guidelines BEFORE Using Components (REQUIRED)
BEFORE using ANY component, you MUST read its guidelines file first.
- Using Button? → Read `guidelines/components/button.md` FIRST
- Using Input? → Read `guidelines/components/input.md` FIRST
- Using Alert? → Read `guidelines/components/alert.md` FIRST
Pay attention to controlled-vs-uncontrolled notes (Tabs/Pagination/ValuePaginator are fully controlled; Accordion/Calendar support both) and to each component's "When NOT to use" decision guidance.

Step 5: Plan what icons you need to use (REQUIRED)
Before using ANY icon, verify the name exists in the `IconName` set (19 names — see `overview-icons.md`). Do NOT invent icon names. Pass icons into component slots as elements (`<Icon name="…" />`), not as name strings.

Step 6: Use exported theme/token APIs instead of duplicating them (REQUIRED)
For theme state use `useTheme()` / `ThemeProvider`; for values use the exported token objects or `var(--ui-…)` custom properties. Do NOT track theme in your own state or hardcode token values.

DO NOT write code using a component until you have read its specific guidelines file.
