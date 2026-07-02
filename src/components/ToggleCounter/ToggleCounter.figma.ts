// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1850-54
// source=src/components/ToggleCounter/ToggleCounter.tsx
// component=ToggleCounter
import figma from "figma";

const instance = figma.selectedInstance;

const counter = instance.getString("Counter");
const pressed = instance.getBoolean("Pressed");
const horizontal = instance.getBoolean("Horizontal");
const size = instance.getEnum("Size", { sm: "sm", md: "md", xl: "xl" });

export default {
  example: figma.code`
    <ToggleCounter
      counter={${counter}}
      pressed={${pressed}}
      horizontal={${horizontal}}
      size={${size}}
    />
  `,
  imports: ['import { ToggleCounter } from "@uiastra/react"'],
  id: "toggle-counter",
};
