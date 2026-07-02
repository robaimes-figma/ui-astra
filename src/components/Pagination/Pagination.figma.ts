// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=997-7066
// source=src/components/Pagination/Pagination.tsx
// component=Pagination
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "lg" });
const variant = instance.getEnum("Style", { Flat: "flat", Gradient: "gradient" });

export default {
  example: figma.code`
    <Pagination count={10} page={1} size={${size}} variant={${variant}} onChange={() => {}} />
  `,
  imports: ['import { Pagination } from "@uiastra/react"'],
  id: "pagination",
};
