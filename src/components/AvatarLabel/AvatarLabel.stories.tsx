import type { Meta, StoryObj } from "@storybook/react";
import { AvatarLabel } from "./AvatarLabel";

const meta: Meta<typeof AvatarLabel> = {
  title: "Components/AvatarLabel",
  component: AvatarLabel,
  args: { name: "Adam Cox", subtitle: "Online", initials: "AC" },
};
export default meta;
type Story = StoryObj<typeof AvatarLabel>;

export const Horizontal: Story = { args: { status: true } };
export const Vertical: Story = { args: { vertical: true, status: true } };
