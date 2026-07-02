# Setup

IMPORTANT: UI Astra (`@devmaprivate/ui-astra`) is a **self-contained** design system package — all components, tokens, icons, and the theme provider are exported from this one package's built output (`dist/index.js`). Import components directly from `@devmaprivate/ui-astra`. There is no separate components/icons/tokens package to install.

## Stylesheet import (REQUIRED)

IMPORTANT: UI Astra components are styled by an external stylesheet that MUST be imported once, globally, or every component renders unstyled. The project must include:

```ts
import "@devmaprivate/ui-astra/styles.css";
```

This bundle contains the design tokens (CSS custom properties) **and** all component CSS. Without it, colors, spacing, and layout will be missing. Import it once at the app root, not per-component.

(A tokens-only stylesheet is also available at `@devmaprivate/ui-astra/tokens.css` if you need just the variables, but `styles.css` is the normal choice.)

## Theming (optional provider)

Theming is driven by three attributes on the `<html>` element:

- `data-theme="light" | "dark"` — color mode. **Default `light`.**
- `data-accent="green" | "gray" | "blue"` — brand accent ramp. **Default `green`.**
- `data-radius="rounded" | "sharp" | "pill"` — global corner mode. **Default `rounded`.**

The defaults are baked into `:root` in the stylesheet, so **the app is correctly themed (light/green/rounded) with no provider**. You only need `ThemeProvider` to change or toggle these at runtime:

```tsx
import { ThemeProvider } from "@devmaprivate/ui-astra";

<ThemeProvider defaultTheme="dark" defaultAccent="blue" defaultRadius="rounded">
  {/* app */}
</ThemeProvider>
```

`ThemeProvider` writes `data-theme`/`data-accent`/`data-radius` onto `<html>` (or a `target` element) and exposes `useTheme()` (`{ theme, accent, radius, setTheme, setAccent, setRadius, toggleTheme }`) for building theme switchers. Note the prop names are `defaultTheme` / `defaultAccent` / `defaultRadius`.

IMPORTANT: To render dark mode, set `defaultTheme="dark"` (or `data-theme="dark"` on `<html>`). Do NOT hardcode dark colors — the semantic tokens flip automatically. See `design-tokens/colors.md`.

## Install / registry (informational)

The package is published to Figma's private npm registry under the `@devmaprivate` scope (configured via `.npmrc` → `registry.figma.com`, auth via `NPM_TOKEN`). Inside a Figma Make kit the package is already available — you do not run install commands. Peer dependencies: `react` and `react-dom` **>= 18** (the consuming project must provide React 18+).

There are no package-manager isolation traps here: the only peer dependency is React itself, and there is no shared-context library (no MUI/emotion), so npm/pnpm/yarn all work the same way.
