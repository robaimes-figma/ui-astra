// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1850-6668
// source=src/components/Tag/Tag.tsx
// component=Tag
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const size = instance.getEnum("Size", { xs: "xs", sm: "sm", md: "md", lg: "lg" });
const outline = instance.getBoolean("Outline");
const pill = instance.getBoolean("Pill");
const hasLeft = instance.getBoolean("show left icon");
const hasRight = instance.getBoolean("show right icon");
const leftIcon = instance.findInstance("left icon");
const rightIcon = instance.findInstance("right icon");

export default {
  example: figma.code`
    <Tag
      size={${size}}
      outline={${outline}}
      pill={${pill}}${hasLeft ? figma.code` leftIcon={${leftIcon.executeTemplate().example}}` : ""}${hasRight ? figma.code` rightIcon={${rightIcon.executeTemplate().example}}` : ""}
    >
      ${label}
    </Tag>
  `,
  imports: ['import { Tag } from "@uiastra/react"'],
  id: "tag",
  metadata: { nestable: true },
};
