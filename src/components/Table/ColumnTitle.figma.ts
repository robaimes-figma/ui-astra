// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1480-7120
// source=src/components/Table/Table.tsx
// component=ColumnTitle
import figma from "figma";

const instance = figma.selectedInstance;

const sort = instance.getEnum("Variations", {
  "Sorting up": "asc",
  "Sorting down": "desc",
  "No sorting": "none",
});

export default {
  example: figma.code`
    <ColumnTitle sort={${sort}}>Column</ColumnTitle>
  `,
  imports: ['import { ColumnTitle } from "@uiastra/react"'],
  id: "column-title",
  metadata: { nestable: true },
};
