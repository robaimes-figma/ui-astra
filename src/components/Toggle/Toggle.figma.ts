// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1832-104552
// source=src/components/Toggle/Toggle.tsx
// component=Toggle
import figma from "figma";

const instance = figma.selectedInstance;

const checked = instance.getBoolean("On");
const size = instance.getEnum("Size", { sm: "sm", md: "md", xl: "xl" });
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
