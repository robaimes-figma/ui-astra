// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1832-103035
// source=src/components/Radio/Radio.tsx
// component=Radio
import figma from "figma";

const instance = figma.selectedInstance;

const checked = instance.getBoolean("Selected");
const error = instance.getBoolean("Error");
const size = instance.getEnum("Size", { sm: "sm", md: "md", xl: "xl" });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focus: false });

export default {
  example: figma.code`
    <Radio
      checked={${checked}}
      error={${error}}
      size={${size}}
      disabled={${disabled}}
    />
  `,
  imports: ['import { Radio } from "@uiastra/react"'],
  id: "radio",
  metadata: { nestable: true },
};
