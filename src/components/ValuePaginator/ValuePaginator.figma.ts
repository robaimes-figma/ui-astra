// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=7042-9914
// source=src/components/ValuePaginator/ValuePaginator.tsx
// component=ValuePaginator
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "lg" });
const variant = instance.getEnum("Style", { Flat: "flat", Gradient: "gradient" });

export default {
  example: figma.code`
    <ValuePaginator value={1} min={1} max={10} size={${size}} variant={${variant}} onChange={() => {}} />
  `,
  imports: ['import { ValuePaginator } from "@uiastra/react"'],
  id: "value-paginator",
};
