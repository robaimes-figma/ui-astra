import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from "./Tooltip";
import { Button } from "../Button";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
  args: { content: "This is a tooltip", placement: "up" },
};
export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Placements: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 48, padding: 60 }}>
      {(["up", "down", "left", "right"] as const).map((p) => (
        <Tooltip key={p} {...a} placement={p} open>
          <Button variant="secondary" size="sm">{p}</Button>
        </Tooltip>
      ))}
    </div>
  ),
};
