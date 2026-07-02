// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1873-94205
// source=src/components/Breadcrumb/Breadcrumb.tsx
// component=Breadcrumb
import figma from "figma";

const instance = figma.selectedInstance;

// Number of crumbs — Figma "Number" (Default = 2).
const count = instance.getEnum("Number", { Default: 2, "2": 2, "3": 3, "4": 4 });

export default {
  example: figma.code`
    <Breadcrumb>
      <BreadcrumbItem href="#">Home</BreadcrumbItem>
      <BreadcrumbItem href="#">Library</BreadcrumbItem>
      <BreadcrumbItem link={false}>Current</BreadcrumbItem>
    </Breadcrumb>
  `,
  imports: ['import { Breadcrumb, BreadcrumbItem } from "@uiastra/react"'],
  id: "breadcrumb",
  metadata: { props: { count } },
};
