// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1852-8345
// source=src/components/Checkbox/Checkbox.tsx
// component=CheckboxItem
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Text");
const hint = instance.getString("Subtitle text");
const showHint = instance.getBoolean("Subtitle");
const checked = instance.getBoolean("Value");
const indeterminate = instance.getBoolean("Indeterminate");
const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "xl" });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focus: false });

export default {
  example: figma.code`
    <CheckboxItem
      label={${label}}
      checked={${checked}}
      indeterminate={${indeterminate}}
      size={${size}}
      disabled={${disabled}}${showHint ? figma.code` hint={${hint}}` : ""}
    />
  `,
  imports: ['import { CheckboxItem } from "@uiastra/react"'],
  id: "checkbox-item",
};
