import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// No Code Connect Test App (serve mode). Implements the exact same
// "Overview — Astra Console" Figma frame as the Code Connect Test App —
// but WITHOUT the design system. The screen is hand-built from plain markup,
// hardcoded values, and inline SVGs, mirroring the raw output you get from
// Figma when a file has no Code Connect mappings. It imports nothing from
// `@uiastra/react`, so it stands entirely on its own.
export default defineConfig({
  root: __dirname,
  plugins: [react()],
  server: { port: 5175, open: true },
});
