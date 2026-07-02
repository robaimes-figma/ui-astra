// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2532-61353
// source=src/components/Tooltip/Tooltip.tsx
// component=Tooltip
import figma from "figma";

const instance = figma.selectedInstance;

const placement = instance.getEnum("Type", { Up: "up", Down: "down", Right: "right", Left: "left" });

export default {
  example: figma.code`
    <Tooltip placement={${placement}} content="This is a tooltip">
      <Button variant="secondary" size="sm">Hover me</Button>
    </Tooltip>
  `,
  imports: ['import { Tooltip, Button } from "@uiastra/react"'],
  id: "tooltip",
};
