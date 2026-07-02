// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2132-28088
// source=src/components/Toggle/Toggle.tsx
// component=ToggleItem
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Text");
const hint = instance.getString("Subtitle text");
const showHint = instance.getBoolean("Subtitle");
const checked = instance.getEnum("Value", { on: true, off: false });
const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "xl" });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focus: false });

export default {
  example: figma.code`
    <ToggleItem
      label={${label}}
      checked={${checked}}
      size={${size}}
      disabled={${disabled}}${showHint ? figma.code` hint={${hint}}` : ""}
    />
  `,
  imports: ['import { ToggleItem } from "@uiastra/react"'],
  id: "toggle-item",
};
