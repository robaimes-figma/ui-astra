// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4173-14483
// source=src/components/ButtonGroup/ButtonGroup.tsx
// component=ButtonGroup
import figma from "figma";

const instance = figma.selectedInstance;

// Size/Type in Figma apply to the grouped buttons; surface them as the button size.
const size = instance.getEnum("Size", { Xs: "xs", Sm: "sm", Md: "md", Lg: "lg" });
const variant = instance.getEnum("Type", {
  Primary: "primary",
  Secondary: "secondary",
  Tertiary: "tertiary",
  Ghost: "ghost",
});

export default {
  example: figma.code`
    <ButtonGroup>
      <Button variant={${variant}} size={${size}}>One</Button>
      <Button variant={${variant}} size={${size}}>Two</Button>
      <Button variant={${variant}} size={${size}}>Three</Button>
    </ButtonGroup>
  `,
  imports: ['import { ButtonGroup, Button } from "@uiastra/react"'],
  id: "button-group",
};
