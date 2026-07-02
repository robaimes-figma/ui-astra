// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4370-10641
// source=src/components/Table/Table.tsx
// component=TableRow
import figma from "figma";

const instance = figma.selectedInstance;

const hasCheckbox = instance.getBoolean("Checkbox");

export default {
  example: figma.code`
    <TableRow>${hasCheckbox ? figma.code`
      <TableCell><Checkbox /></TableCell>` : ""}
      <TableCell>Cell content</TableCell>
    </TableRow>
  `,
  imports: ['import { TableRow, TableCell, Checkbox } from "@uiastra/react"'],
  id: "table-items",
  metadata: { nestable: true },
};
