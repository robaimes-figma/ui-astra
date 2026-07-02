// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4370-10505
// source=src/components/Table/Table.tsx
// component=ColumnTitle
import figma from "figma";

const instance = figma.selectedInstance;

const sort = instance.getEnum("Sort", { None: "none", Asc: "asc", Desc: "desc" });

export default {
  example: figma.code`
    <ColumnTitle sort={${sort}}>Column</ColumnTitle>
  `,
  imports: ['import { ColumnTitle } from "@uiastra/react"'],
  id: "column-title",
  metadata: { nestable: true },
};
