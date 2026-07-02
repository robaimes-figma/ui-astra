import type { Meta, StoryObj } from "@storybook/react";
import { Avatar, type AvatarSize } from "./Avatar";

const sizes: AvatarSize[] = ["xs", "sm", "md", "lg", "xl", "xxl"];

const meta: Meta<typeof Avatar> = {
  title: "Components/Avatar",
  component: Avatar,
  args: { initials: "CX" },
  argTypes: { size: { control: "select", options: sizes } },
};
export default meta;
type Story = StoryObj<typeof Avatar>;

export const Sizes: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      {sizes.map((s) => (
        <Avatar key={s} {...a} size={s} />
      ))}
    </div>
  ),
};
export const Variants: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Avatar {...a} size="xl" />
      <Avatar {...a} size="xl" square />
      <Avatar {...a} size="xl" border />
      <Avatar {...a} size="xl" story />
      <Avatar {...a} size="xl" status statusState="online" />
      <Avatar {...a} size="xl" status statusState="dnd" />
    </div>
  ),
};
