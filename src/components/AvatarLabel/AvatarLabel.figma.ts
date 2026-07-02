// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1868-68989
// source=src/components/AvatarLabel/AvatarLabel.tsx
// component=AvatarLabel
import figma from "figma";

const instance = figma.selectedInstance;

const name = instance.getString("Name");
const subtitle = instance.getString("Subtitle");
const showSubtitle = instance.getBoolean("Subtitle text");
const type = instance.getEnum("Type", { Initials: "initials", Image: "image" });
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg", xl: "xl" });
const square = instance.getEnum("Square", { Default: false, True: true });
const story = instance.getBoolean("Story");
const status = instance.getBoolean("Status");
const vertical = instance.getBoolean("Vertical");

export default {
  example: figma.code`
    <AvatarLabel
      name={${name}}
      type={${type}}
      size={${size}}
      square={${square}}
      story={${story}}
      status={${status}}
      vertical={${vertical}}${showSubtitle ? figma.code` subtitle={${subtitle}}` : ""}
    />
  `,
  imports: ['import { AvatarLabel } from "@uiastra/react"'],
  id: "avatar-label",
};
