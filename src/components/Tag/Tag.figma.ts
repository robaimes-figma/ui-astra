// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1850-6578
// source=src/components/Tag/Tag.tsx
// component=Tag
import figma from "figma";

const instance = figma.selectedInstance;

const text = instance.getString("Text");
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const outline = instance.getBoolean("Outline");
const hasLeft = instance.getBoolean("Left icon");
const close = instance.getBoolean("Close");
const leftIcon = instance.findInstance("icon");

export default {
  example: figma.code`
    <Tag
      size={${size}}
      outline={${outline}}${hasLeft ? figma.code` leftIcon={${leftIcon.executeTemplate().example}}` : ""}${close ? figma.code` rightIcon={<Icon name="close" size={14} />}` : ""}
    >
      ${text}
    </Tag>
  `,
  imports: ['import { Tag, Icon } from "@uiastra/react"'],
  id: "tag",
  metadata: { nestable: true },
};
