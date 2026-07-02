import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Table, TableHead, TableBody, TableRow, TableCell, ColumnTitle, type SortDirection } from "./Table";
import { Status } from "../Status";

const meta: Meta<typeof Table> = { title: "Components/Table", component: Table };
export default meta;

const rows = [
  { name: "Adam Cox", role: "Designer", state: "online" as const },
  { name: "Bea Diaz", role: "Engineer", state: "away" as const },
  { name: "Cy Evans", role: "PM", state: "offline" as const },
];

export const Default: StoryObj = {
  render: () => {
    const [sort, setSort] = useState<SortDirection>("asc");
    return (
      <Table size="md" style={{ minWidth: 420 }}>
        <TableHead>
          <TableRow>
            <ColumnTitle sort={sort} onSort={() => setSort((s) => (s === "asc" ? "desc" : "asc"))}>Name</ColumnTitle>
            <ColumnTitle>Role</ColumnTitle>
            <ColumnTitle>Status</ColumnTitle>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.name}>
              <TableCell>{r.name}</TableCell>
              <TableCell>{r.role}</TableCell>
              <TableCell><Status state={r.state} size="sm" label={r.state} /></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
};
