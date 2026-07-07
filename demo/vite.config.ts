import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Demo app (serve mode). Consumes the design system through the
// `@uiastra/react` alias, pointed at the library SOURCE so edits to
// components hot-reload here instantly — dogfooding without a build step.
export default defineConfig({
  root: __dirname,
  plugins: [react()],
  resolve: {
    alias: {
      "@uiastra/react": resolve(__dirname, "../src/index.ts"),
    },
  },
  server: { port: 5173, open: true },
});
