// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=3537-30400
// source=src/components/TextArea/TextArea.tsx
// component=TextArea
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "lg" });
const outline = instance.getEnum("Outline", { On: true, Off: false });
const underline = instance.getEnum("Underline", { On: true, Off: false });
const square = instance.getEnum("Square", { On: true, Off: false });
const shape = square ? "square" : underline ? "underline" : "default";
const error = instance.getEnum("State", { Error: true, Default: false, Hover: false, Disable: false });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Error: false });
const hint = instance.getString("Hint");
const showHint = instance.getBoolean("Show Hint");

export default {
  example: figma.code`
    <TextArea
      size={${size}}
      shape={${shape}}
      outline={${outline}}
      error={${error}}
      disabled={${disabled}}${showHint ? figma.code` hint={${hint}}` : ""}
    />
  `,
  imports: ['import { TextArea } from "@uiastra/react"'],
  id: "text-area",
};
