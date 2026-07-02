// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1845-4952
// source=src/components/Radio/Radio.tsx
// component=RadioItem
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Text");
const hint = instance.getString("Subtitle text");
const showHint = instance.getBoolean("Subtitle");
const checked = instance.getBoolean("Value");
const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "xl" });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focus: false });

export default {
  example: figma.code`
    <RadioItem
      label={${label}}
      checked={${checked}}
      size={${size}}
      disabled={${disabled}}${showHint ? figma.code` hint={${hint}}` : ""}
    />
  `,
  imports: ['import { RadioItem } from "@uiastra/react"'],
  id: "radio-item",
};
