import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Pagination } from "./Pagination";

const meta: Meta<typeof Pagination> = { title: "Components/Pagination", component: Pagination };
export default meta;

export const Default: StoryObj = {
  render: () => {
    const [page, setPage] = useState(1);
    return <Pagination count={10} page={page} onChange={setPage} size="md" />;
  },
};
export const Gradient: StoryObj = {
  render: () => {
    const [page, setPage] = useState(3);
    return <Pagination count={8} page={page} onChange={setPage} variant="gradient" />;
  },
};
