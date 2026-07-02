// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=3187-6
// source=src/components/Input/Input.tsx
// component=Input
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { Sm: "sm", Md: "md", XL: "lg" });
const outline = instance.getEnum("Outline", { On: true, Off: false });
const error = instance.getEnum("State", { Error: true, Default: false, Hover: false, Focus: false, Disable: false });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focus: false, Error: false });
const underline = instance.getEnum("Underline", { On: true, Off: false });
const square = instance.getEnum("Square", { On: true, Off: false });
const pill = instance.getEnum("Pill", { On: true, Off: false });
const shape = pill ? "pill" : square ? "sharp" : underline ? "underline" : "default";
const hint = instance.getString("Hint");
const showHint = instance.getBoolean("Show Hint");
const hasLeft = instance.getBoolean("Left icon");
const hasRight = instance.getBoolean("Right icon");
const leftIcon = instance.findInstance("Left icon value");
const rightIcon = instance.findInstance("Right icon value");

export default {
  example: figma.code`
    <Input
      size={${size}}
      shape={${shape}}
      outline={${outline}}
      error={${error}}
      disabled={${disabled}}${hasLeft ? figma.code` leftIcon={${leftIcon.executeTemplate().example}}` : ""}${hasRight ? figma.code` rightIcon={${rightIcon.executeTemplate().example}}` : ""}${showHint ? figma.code` hint={${hint}}` : ""}
    />
  `,
  imports: ['import { Input } from "@uiastra/react"'],
  id: "input",
};
