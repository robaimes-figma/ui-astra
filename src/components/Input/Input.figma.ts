// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=6898-12804
// source=src/components/Input/Input.tsx
// component=Input
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "lg" });
const shape = instance.getEnum("Style", { Default: "default", Underline: "underline", Sharp: "sharp", Pill: "pill" });
const outline = instance.getEnum("Outline", { On: true, Off: false });
const error = instance.getEnum("State", { Error: true, Default: false, Hover: false, Disable: false, Selected: false });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Error: false, Selected: false });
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
