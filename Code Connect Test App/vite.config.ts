import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Code Connect Test App (serve mode). Implements the "Overview — Astra Console"
// Figma frame (Astra Workflow File, node 4-2) using the code-connected
// `@uiastra/react` components. The alias points at the library SOURCE so the
// mapped components render exactly as their Code Connect snippets describe.
export default defineConfig({
  root: __dirname,
  plugins: [react()],
  resolve: {
    alias: {
      "@uiastra/react": resolve(__dirname, "../src/index.ts"),
    },
  },
  server: { port: 5174, open: true },
});
