// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1849-5760
// source=src/components/Radio/Radio.tsx
// component=Radio
import figma from "figma";

const instance = figma.selectedInstance;

const checked = instance.getEnum("Value", { uncheck: false, check: true });
const error = instance.getEnum("State", { Error: true, Default: false, Hover: false, Focus: false, Disable: false });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focus: false, Error: false });
const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "xl" });

export default {
  example: figma.code`
    <Radio
      checked={${checked}}
      error={${error}}
      disabled={${disabled}}
      size={${size}}
    />
  `,
  imports: ['import { Radio } from "@uiastra/react"'],
  id: "radio",
  metadata: { nestable: true },
};
