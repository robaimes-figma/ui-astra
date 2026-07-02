// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4136-69003
// source=src/components/IconButton/IconButton.tsx
// component=IconButton
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { Xs: "xs", Sm: "sm", Md: "md", Lg: "lg", Xl: "xl" });
const variant = instance.getEnum("Type", {
  Primary: "primary",
  Secondary: "secondary",
  Tertiary: "tertiary",
  Ghost: "ghost",
  Danger: "danger",
});
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focused: false });
const sharp = instance.getBoolean("Sharp");
const pill = instance.getBoolean("Pill");
const icon = instance.findInstance("Icon Instance");

export default {
  example: figma.code`
    <IconButton
      aria-label="Icon button"
      variant={${variant}}
      size={${size}}
      disabled={${disabled}}
      sharp={${sharp}}
      pill={${pill}}
      icon={${icon.executeTemplate().example}}
    />
  `,
  imports: ['import { IconButton } from "@uiastra/react"'],
  id: "icon-button",
  metadata: { nestable: true },
};
