// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1832-94857
// source=src/components/Checkbox/Checkbox.tsx
// component=Checkbox
import figma from "figma";

const instance = figma.selectedInstance;

const checked = instance.getBoolean("Selected");
const indeterminate = instance.getBoolean("Indeterminate");
const error = instance.getBoolean("Error");
const size = instance.getEnum("Size", { sm: "sm", md: "md", xl: "xl" });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focus: false });

export default {
  example: figma.code`
    <Checkbox
      checked={${checked}}
      indeterminate={${indeterminate}}
      error={${error}}
      size={${size}}
      disabled={${disabled}}
    />
  `,
  imports: ['import { Checkbox } from "@uiastra/react"'],
  id: "checkbox",
  metadata: { nestable: true },
};
