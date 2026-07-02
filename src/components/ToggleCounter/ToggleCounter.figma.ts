// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4320-9177
// source=src/components/ToggleCounter/ToggleCounter.tsx
// component=ToggleCounter
import figma from "figma";

const instance = figma.selectedInstance;

const counter = instance.getString("Text");
const pressed = instance.getEnum("Value", { on: true, off: false });
const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "xl" });

export default {
  example: figma.code`
    <ToggleCounter
      counter={${counter}}
      pressed={${pressed}}
      size={${size}}
    />
  `,
  imports: ['import { ToggleCounter } from "@uiastra/react"'],
  id: "toggle-counter",
};
