// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1484-16439
// source=src/components/Table/Table.tsx
// component=TableRow
import figma from "figma";

const instance = figma.selectedInstance;

const item = instance.getEnum("Item", { checkbox: true });

export default {
  example: figma.code`
    <TableRow>${item ? figma.code`
      <TableCell><Checkbox /></TableCell>` : ""}
      <TableCell>Cell content</TableCell>
    </TableRow>
  `,
  imports: ['import { TableRow, TableCell, Checkbox } from "@uiastra/react"'],
  id: "table-items",
  metadata: { nestable: true },
};
