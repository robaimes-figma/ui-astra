// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2532-65359
// source=src/components/NavBar/NavBar.tsx
// component=NavBar
import figma from "figma";

const instance = figma.selectedInstance;

const type = instance.getEnum("Type", { Square: "square", "Rounded border": "rounded" });
const device = instance.getEnum("Device", { Desktop: "desktop", Tablet: "tablet", Mobile: "mobile" });

export default {
  example: figma.code`
    <NavBar
      type={${type}}
      device={${device}}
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
