// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1871-93489
// source=src/components/Breadcrumb/Breadcrumb.tsx
// component=BreadcrumbItem
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Breadcrumb label");
const link = instance.getBoolean("Link");
const placement = instance.getEnum("Icon placement", {
  none: "none",
  Left: "left",
  Right: "right",
  Both: "both",
  "Icon only": "icon-only",
});
const state = instance.getEnum("State", { Default: "default", Hover: "hover", Disable: "disable" });
const leftIcon = instance.findInstance("Left icon");
const rightIcon = instance.findInstance("Right icon");
const showLeft = placement === "left" || placement === "both" || placement === "icon-only";
const showRight = placement === "right" || placement === "both";

export default {
  example: figma.code`
    <BreadcrumbItem
      link={${link}}
      iconPlacement={${placement}}
      state={${state}}${showLeft ? figma.code` leftIcon={${leftIcon.executeTemplate().example}}` : ""}${showRight ? figma.code` rightIcon={${rightIcon.executeTemplate().example}}` : ""}
    >
      ${label}
    </BreadcrumbItem>
  `,
  imports: ['import { BreadcrumbItem } from "@uiastra/react"'],
  id: "breadcrumb-item",
  metadata: { nestable: true },
};
