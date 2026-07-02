// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1865-56197
// source=src/components/Status/Status.tsx
// component=Status
import figma from "figma";

const instance = figma.selectedInstance;

const label = instance.getString("Status Label");
const showLabel = instance.getBoolean("Label");
const state = instance.getEnum("State", {
  Online: "online",
  Offline: "offline",
  Away: "away",
  "Do not disturb": "dnd",
  Verified: "verified",
});
const size = instance.getEnum("Size", { xs: "xs", sm: "sm", md: "md", Xl: "xl" });
const border = instance.getBoolean("Border");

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
