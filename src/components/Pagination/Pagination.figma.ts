// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2393-19032
// source=src/components/Pagination/Pagination.tsx
// component=Pagination
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { Sm: "sm", Md: "md" });
// Status describes the active page position (start / middle / end).
const page = instance.getEnum("Status", { Default: 1, Middle: 5, End: 10 });

export default {
  example: figma.code`
    <Pagination count={10} page={${page}} size={${size}} onChange={() => {}} />
  `,
  imports: ['import { Pagination } from "@uiastra/react"'],
  id: "pagination",
};
