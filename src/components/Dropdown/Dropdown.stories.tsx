import type { Meta, StoryObj } from "@storybook/react";
import { Dropdown } from "./Dropdown";

const options = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Cherry", value: "cherry" },
];

const meta: Meta<typeof Dropdown> = {
  title: "Components/Dropdown",
  component: Dropdown,
  args: { options, hint: "Hint goes here", size: "sm" },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "xl"] },
    shape: { control: "select", options: ["default", "underline", "square", "pill"] },
  },
};
export default meta;
type Story = StoryObj<typeof Dropdown>;

export const Playground: Story = {};
export const Variants: Story = {
  render: (a) => (
    <div style={{ display: "grid", gap: 16, maxWidth: 320 }}>
      <Dropdown {...a} />
      <Dropdown {...a} outline />
      <Dropdown {...a} shape="pill" />
      <Dropdown {...a} error />
    </div>
  ),
};
