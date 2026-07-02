// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2396-19618
// source=src/components/ValuePaginator/ValuePaginator.tsx
// component=ValuePaginator
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "lg" });
const value = instance.getEnum("Status", { Default: 1, Middle: 5, End: 10 });

export default {
  example: figma.code`
    <ValuePaginator value={${value}} min={1} max={10} size={${size}} onChange={() => {}} />
  `,
  imports: ['import { ValuePaginator } from "@uiastra/react"'],
  id: "value-paginator",
};
