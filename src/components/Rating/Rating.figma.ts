// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2525-2846
// source=src/components/Rating/Rating.tsx
// component=Rating
import figma from "figma";

const instance = figma.selectedInstance;

const value = instance.getEnum("Type", {
  "★★★★★ 5": 5,
  "★★★★☆ 4": 4,
  "★★★☆☆ 3": 3,
  "★★☆☆☆ 2": 2,
  "★☆☆☆☆ 1": 1,
  "☆☆☆☆☆ 0": 0,
});
const size = instance.getEnum("Size", { xs: "xs", sm: "sm", md: "md", lg: "lg" });

export default {
  example: figma.code`
    <Rating value={${value}} size={${size}} readOnly />
  `,
  imports: ['import { Rating } from "@uiastra/react"'],
  id: "rating",
  metadata: { nestable: true },
};
