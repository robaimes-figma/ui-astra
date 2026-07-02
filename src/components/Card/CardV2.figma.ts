// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4263-41152
// source=src/components/Card/Card.tsx
// component=Card
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { Md: "md", Sm: "sm" });
const description = instance.getString("Description");
const showDescription = instance.getBoolean("Text description");

export default {
  example: figma.code`
    <Card
      size={${size}}
      title="Product name"${showDescription ? figma.code` description={${description}}` : ""}
      footer={<Rating value={4} size="sm" readOnly />}
    />
  `,
  imports: ['import { Card, Rating } from "@uiastra/react"'],
  id: "card-v2",
};
