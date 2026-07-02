import type { Meta, StoryObj } from "@storybook/react";
import { Tag } from "./Tag";
import { Icon } from "../../icons";

const meta: Meta<typeof Tag> = {
  title: "Components/Tag",
  component: Tag,
  args: { children: "Label" },
  argTypes: { size: { control: "select", options: ["xs", "sm", "md", "lg"] } },
};
export default meta;
type Story = StoryObj<typeof Tag>;

export const Sizes: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      {(["xs", "sm", "md", "lg"] as const).map((s) => (
        <Tag key={s} {...a} size={s}>
          {s}
        </Tag>
      ))}
    </div>
  ),
};
export const Variants: Story = {
  render: (a) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <Tag {...a}>Default</Tag>
      <Tag {...a} outline>Outline</Tag>
      <Tag {...a} pill>Pill</Tag>
      <Tag {...a} leftIcon={<Icon name="check" size={14} />} rightIcon={<Icon name="close" size={14} />}>
        Icons
      </Tag>
    </div>
  ),
};
