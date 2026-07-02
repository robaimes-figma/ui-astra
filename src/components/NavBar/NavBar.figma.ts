// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4290-8422
// source=src/components/NavBar/NavBar.tsx
// component=NavBar
import figma from "figma";

const instance = figma.selectedInstance;

const type = instance.getEnum("Type", { "1": "square", "2": "rounded" });

export default {
  example: figma.code`
    <NavBar
      type={${type}}
      brand={<>UI Astra</>}
      items={
        <Tabs>
          <Tab active>Home</Tab>
          <Tab>Projects</Tab>
        </Tabs>
      }
      actions={<Button variant="primary" size="sm">New</Button>}
    />
  `,
  imports: ['import { NavBar, Tabs, Tab, Button } from "@uiastra/react"'],
  id: "nav-bar",
};
