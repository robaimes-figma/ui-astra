// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2120-25785
// source=src/components/Tabs/Tabs.tsx
// component=Tabs
import figma from "figma";

const instance = figma.selectedInstance;

const size = instance.getEnum("Size", { Sm: "sm", Md: "md", Lg: "lg" });
const variant = instance.getEnum("Type", { Default: "v1", Solid: "v2", Underline: "v1" });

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
