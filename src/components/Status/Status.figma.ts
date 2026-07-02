// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2520-22080
// source=src/components/Status/Status.tsx
// component=Status
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Text");
const showLabel = instance.getBoolean("Indicator");
const state = instance.getEnum("Color", {
  Green: "online",
  Gray: "offline",
  Yellow: "away",
  Red: "dnd",
  Blue: "verified",
});
const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "md", xl: "xl" });
const border = instance.getEnum("Type", { Outline: true, Default: false });

export default {
  example: figma.code`
    <Status
      state={${state}}
      size={${size}}
      border={${border}}${showLabel ? figma.code` label={${label}}` : ""}
    />
  `,
  imports: ['import { Status } from "@uiastra/react"'],
  id: "status",
  metadata: { nestable: true },
};
