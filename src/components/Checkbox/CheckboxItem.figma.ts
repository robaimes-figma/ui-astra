// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1832-95295
// source=src/components/Checkbox/Checkbox.tsx
// component=CheckboxItem
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const hint = instance.getString("Hint text");
const showHint = instance.getBoolean("Hint");
const checked = instance.getBoolean("Selected");
const indeterminate = instance.getBoolean("Indeterminated");
const error = instance.getBoolean("Error");
const reverse = instance.getEnum("Right justiffy", { true: true, false: false });
const size = instance.getEnum("Size", { sm: "sm", md: "md", xl: "xl" });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focused: false });

export default {
  example: figma.code`
    <CheckboxItem
      label={${label}}
      checked={${checked}}
      indeterminate={${indeterminate}}
      error={${error}}
      reverse={${reverse}}
      size={${size}}
      disabled={${disabled}}${showHint ? figma.code` hint={${hint}}` : ""}
    />
  `,
  imports: ['import { CheckboxItem } from "@uiastra/react"'],
  id: "checkbox-item",
};
