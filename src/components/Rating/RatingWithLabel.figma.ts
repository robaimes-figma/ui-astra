// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1885-129533
// source=src/components/Rating/Rating.tsx
// component=RatingWithLabel
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { xs: "xs", sm: "sm", Size2: "md", lg: "lg" });

export default {
  example: figma.code`
    <RatingWithLabel value={4} size={${size}} readOnly />
  `,
  imports: ['import { RatingWithLabel } from "@uiastra/react"'],
  id: "rating-with-label",
};
