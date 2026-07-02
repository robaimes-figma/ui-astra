// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2529-23707
// source=src/components/AvatarGroup/AvatarGroup.tsx
// component=AvatarGroup
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Label");
const showLabel = instance.getBoolean("Label description");
const max = instance.getEnum("Items", { x2: 2, x3: 3, x4: 4, x5: 5, x6: 6 });
const size = instance.getEnum("Size", { xs: "xs", sm: "sm", md: "md", lg: "lg", xl: "xl", xxl: "xxl" });
const side = instance.getEnum("Side", { Left: "left", Right: "right" });

export default {
  example: figma.code`
    <AvatarGroup size={${size}} max={${max}} side={${side}}${showLabel ? figma.code` label={${label}}` : ""}>
      <Avatar size={${size}} initials="AC" />
      <Avatar size={${size}} initials="BD" />
      <Avatar size={${size}} initials="CE" />
    </AvatarGroup>
  `,
  imports: ['import { AvatarGroup, Avatar } from "@uiastra/react"'],
  id: "avatar-group",
};
