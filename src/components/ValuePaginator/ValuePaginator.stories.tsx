import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ValuePaginator } from "./ValuePaginator";

const meta: Meta<typeof ValuePaginator> = { title: "Components/ValuePaginator", component: ValuePaginator };
export default meta;

export const Default: StoryObj = {
  render: () => {
    const [v, setV] = useState(1);
    return <ValuePaginator value={v} min={1} max={10} onChange={setV} size="md" />;
  },
};
