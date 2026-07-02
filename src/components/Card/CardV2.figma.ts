// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4212-98029
// source=src/components/Card/Card.tsx
// component=Card
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Type", { "1": "md", "2": "sm" });

export default {
  example: figma.code`
    <Card
      size={${size}}
      title="Product name"
      description="$49.00"
      footer={<Rating value={4} size="sm" readOnly />}
    />
  `,
  imports: ['import { Card, Rating } from "@uiastra/react"'],
  id: "card-v2",
};
