// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1832-104701
// source=src/components/Toggle/Toggle.tsx
// component=ToggleItem
import figma from "figma";

const instance = figma.selectedInstance;

// Note: these Figma property names have trailing spaces.
const label = instance.getString("Label ");
const hint = instance.getString("Hint text ");
const showHint = instance.getBoolean("Hint");
const checked = instance.getBoolean("On");
const reverse = instance.getEnum("Right justiffy", { true: true, false: false });
const size = instance.getEnum("Size", { sm: "sm", md: "md", xl: "xl" });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focused: false });

export default {
  example: figma.code`
    <ToggleItem
      label={${label}}
      checked={${checked}}
      reverse={${reverse}}
      size={${size}}
      disabled={${disabled}}${showHint ? figma.code` hint={${hint}}` : ""}
    />
  `,
  imports: ['import { ToggleItem } from "@uiastra/react"'],
  id: "toggle-item",
};
