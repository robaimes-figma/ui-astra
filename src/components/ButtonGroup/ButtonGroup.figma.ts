// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4207-49314
// source=src/components/ButtonGroup/ButtonGroup.tsx
// component=ButtonGroup
import figma from "figma";

const instance = figma.selectedInstance;

const pill = instance.getBoolean("Pill");

export default {
  example: figma.code`
    <ButtonGroup pill={${pill}}>
      <Button variant="secondary">One</Button>
      <Button variant="secondary">Two</Button>
      <Button variant="secondary">Three</Button>
    </ButtonGroup>
  `,
  imports: ['import { ButtonGroup, Button } from "@uiastra/react"'],
  id: "button-group",
};
