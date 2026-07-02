import type { Meta, StoryObj } from "@storybook/react";
import { Status, type StatusState } from "./Status";

const states: StatusState[] = ["online", "offline", "away", "dnd", "verified"];

const meta: Meta<typeof Status> = {
  title: "Components/Status",
  component: Status,
  argTypes: { size: { control: "select", options: ["xs", "sm", "md", "xl"] } },
};
export default meta;
type Story = StoryObj<typeof Status>;

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
      {states.map((s) => (
        <Status key={s} state={s} size="md" label={s} />
      ))}
    </div>
  ),
};
export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      {(["xs", "sm", "md", "xl"] as const).map((s) => (
        <Status key={s} size={s} state="online" />
      ))}
    </div>
  ),
};
