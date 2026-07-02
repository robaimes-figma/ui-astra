// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4376-12453
// source=src/components/Table/Table.tsx
// component=Table
import figma from "figma";

figma.selectedInstance;

export default {
  example: figma.code`
    <Table>
      <TableHead>
        <TableRow>
          <ColumnTitle sort="asc">Name</ColumnTitle>
          <ColumnTitle>Role</ColumnTitle>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>Adam Cox</TableCell>
          <TableCell>Designer</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  `,
  imports: [
    'import { Table, TableHead, TableBody, TableRow, TableCell, ColumnTitle } from "@uiastra/react"',
  ],
  id: "table-columns",
};
