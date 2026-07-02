import type { Preview } from "@storybook/react";
import "../src/styles/tokens.css";

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    backgrounds: {
      default: "surface",
      values: [
        { name: "surface", value: "#f9fafb" },
        { name: "dark", value: "#191c20" },
      ],
    },
  },
  globalTypes: {
    accent: {
      description: "Accent theme",
      defaultValue: "green",
      toolbar: {
        title: "Accent",
        items: ["green", "gray", "blue"],
        dynamicTitle: true,
      },
    },
    radius: {
      description: "Corner radius mode",
      defaultValue: "rounded",
      toolbar: {
        title: "Radius",
        items: ["rounded", "sharp", "pill"],
        dynamicTitle: true,
      },
    },
    theme: {
      description: "Color mode",
      defaultValue: "light",
      toolbar: {
        title: "Theme",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const root = document.documentElement;
      root.setAttribute("data-accent", context.globals.accent);
      root.setAttribute("data-radius", context.globals.radius);
      root.setAttribute("data-theme", context.globals.theme);
      return Story();
    },
  ],
};

export default preview;
