// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1850-6582
// source=src/components/Checkbox/Checkbox.tsx
// component=Checkbox
import figma from "figma";

const instance = figma.selectedInstance;

const checked = instance.getEnum("Value", { Uncheck: false, check: true });
const indeterminate = instance.getBoolean("Indeterminate");
const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "xl" });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focus: false });

export default {
  example: figma.code`
    <Checkbox
      checked={${checked}}
      indeterminate={${indeterminate}}
      size={${size}}
      disabled={${disabled}}
    />
  `,
  imports: ['import { Checkbox } from "@uiastra/react"'],
  id: "checkbox",
  metadata: { nestable: true },
};
