// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=3779-7500
// source=src/components/Button/Button.tsx
// component=Button
import figma from "figma";

const instance = figma.selectedInstance;

const text = instance.getString("Text");
const size = instance.getEnum("Size", { Xs: "xs", Sm: "sm", Md: "md", Lg: "lg", Xl: "xl" });
const variant = instance.getEnum("Type", {
  Primary: "primary",
  Secondary: "secondary",
  Tertiary: "tertiary",
  Ghost: "ghost",
  Danger: "danger",
  Link: "link",
});
const disabled = instance.getEnum("Status", { Default: false, Disable: true, Hover: false, Focused: false });
const sharp = instance.getBoolean("Sharp");
const pill = instance.getBoolean("Pill");
const hasLeft = instance.getBoolean("Left icon");
const hasRight = instance.getBoolean("right icon");
const leftIcon = instance.findInstance("Left icon Instance");
const rightIcon = instance.findInstance("Right icon Instance");

export default {
  example: figma.code`
    <Button
      variant={${variant}}
      size={${size}}
      disabled={${disabled}}
      sharp={${sharp}}
      pill={${pill}}${hasLeft ? figma.code` leftIcon={${leftIcon.executeTemplate().example}}` : ""}${hasRight ? figma.code` rightIcon={${rightIcon.executeTemplate().example}}` : ""}
    >
      ${text}
    </Button>
  `,
  imports: ['import { Button } from "@uiastra/react"'],
  id: "button",
  metadata: { nestable: true },
};
