import type { Meta, StoryObj } from "@storybook/react";
import { AvatarGroup } from "./AvatarGroup";
import { Avatar } from "../Avatar";

const meta: Meta<typeof AvatarGroup> = {
  title: "Components/AvatarGroup",
  component: AvatarGroup,
};
export default meta;
type Story = StoryObj<typeof AvatarGroup>;

const initials = ["AC", "BD", "CE", "DF", "EG", "FH"];

export const Default: Story = {
  render: () => (
    <AvatarGroup size="lg" max={4} label="6 members">
      {initials.map((i) => (
        <Avatar key={i} size="lg" initials={i} />
      ))}
    </AvatarGroup>
  ),
};
