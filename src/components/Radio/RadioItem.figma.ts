// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1832-101498
// source=src/components/Radio/Radio.tsx
// component=RadioItem
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const hint = instance.getString("Hint text");
const showHint = instance.getBoolean("Hint");
const checked = instance.getBoolean("Selected");
const error = instance.getBoolean("Error");
const reverse = instance.getEnum("Right justiffy", { true: true, false: false });
const size = instance.getEnum("Size", { sm: "sm", md: "md", xl: "xl" });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focused: false });

export default {
  example: figma.code`
    <RadioItem
      label={${label}}
      checked={${checked}}
      error={${error}}
      reverse={${reverse}}
      size={${size}}
      disabled={${disabled}}${showHint ? figma.code` hint={${hint}}` : ""}
    />
  `,
  imports: ['import { RadioItem } from "@uiastra/react"'],
  id: "radio-item",
};
