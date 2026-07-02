// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4212-96547
// source=src/components/Card/Card.tsx
// component=Card
import figma from "figma";

figma.selectedInstance;

export default {
  example: figma.code`
    <Card
      title="Card title"
      description="Perfect for those who want to showcase in a creative and futuristic manner."
      footer={<Button variant="primary" size="sm" fullWidth>Learn more</Button>}
    />
  `,
  imports: ['import { Card, Button } from "@uiastra/react"'],
  id: "card-v1",
};
