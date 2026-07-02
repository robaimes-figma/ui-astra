// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2532-65394
// source=src/components/Tabs/Tabs.tsx
// component=Tabs
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { sm: "sm", md: "md", lg: "lg" });
const variant = instance.getEnum("Type", {
  v1: "v1", v2: "v2", v3: "v3", v4: "v4", v5: "v5", v6: "v6", v7: "v7",
});

export default {
  example: figma.code`
    <Tabs size={${size}} variant={${variant}}>
      <Tab active>Overview</Tab>
      <Tab>Analytics</Tab>
      <Tab>Reports</Tab>
    </Tabs>
  `,
  imports: ['import { Tabs, Tab } from "@uiastra/react"'],
  id: "tabs",
};
