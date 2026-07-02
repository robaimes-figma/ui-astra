// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2528-22771
// source=src/components/Rating/Rating.tsx
// component=Rating
import figma from "figma";

const instance = figma.selectedInstance;

const value = instance.getEnum("Value", {
  "0": 0, "0.5": 0.5, "1": 1, "1.5": 1.5, "2": 2, "2.5": 2.5,
  "3": 3, "3.5": 3.5, "4": 4, "4.5": 4.5, "5": 5,
});
const size = instance.getEnum("Size", { Xs: "xs", Sm: "sm", Md: "md", Lg: "lg", Xl: "lg" });

export default {
  example: figma.code`
    <Rating value={${value}} size={${size}} readOnly />
  `,
  imports: ['import { Rating } from "@uiastra/react"'],
  id: "rating",
  metadata: { nestable: true },
};
