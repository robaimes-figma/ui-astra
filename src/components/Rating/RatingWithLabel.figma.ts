// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2528-23297
// source=src/components/Rating/Rating.tsx
// component=RatingWithLabel
import figma from "figma";

const instance = figma.selectedInstance;

// "Type" v1–v4 are presentation variants; render the labelled rating.
const type = instance.getEnum("Type", { v1: "xs", v2: "sm", v3: "md", v4: "lg" });

export default {
  example: figma.code`
    <RatingWithLabel value={4} size={${type}} readOnly />
  `,
  imports: ['import { RatingWithLabel } from "@uiastra/react"'],
  id: "rating-with-label",
};
