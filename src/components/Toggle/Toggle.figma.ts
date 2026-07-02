// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2132-28090
// source=src/components/Toggle/Toggle.tsx
// component=Toggle
import figma from "figma";

const instance = figma.selectedInstance;

const checked = instance.getEnum("Value", { on: true, off: false });
const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "xl" });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focus: false });

export default {
  example: figma.code`
    <Toggle
      checked={${checked}}
      size={${size}}
      disabled={${disabled}}
    />
  `,
  imports: ['import { Toggle } from "@uiastra/react"'],
  id: "toggle",
  metadata: { nestable: true },
};
