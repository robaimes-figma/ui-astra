// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1867-62129
// source=src/components/Avatar/Avatar.tsx
// component=Avatar
import figma from "figma";

const instance = figma.selectedInstance;

const initials = instance.getString("Initials");
const type = instance.getEnum("Type", { Initials: "initials", image: "image" });
const size = instance.getEnum("Size", { xs: "xs", sm: "sm", md: "md", lg: "lg", xl: "xl", xxl: "xxl" });
const border = instance.getBoolean("Border");
const square = instance.getBoolean("Square");
const story = instance.getBoolean("Story");
const status = instance.getBoolean("Status");

export default {
  example: figma.code`
    <Avatar
      type={${type}}
      size={${size}}
      initials={${initials}}
      border={${border}}
      square={${square}}
      story={${story}}
      status={${status}}
    />
  `,
  imports: ['import { Avatar } from "@uiastra/react"'],
  id: "avatar",
  metadata: { nestable: true },
};
