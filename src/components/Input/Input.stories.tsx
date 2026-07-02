import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";
import { Icon } from "../../icons";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  args: { placeholder: "Placeholder", hint: "Hint goes here", size: "sm" },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    shape: { control: "select", options: ["default", "underline", "sharp", "pill"] },
  },
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Playground: Story = {};
export const Sizes: Story = {
  render: (a) => (
    <div style={{ display: "grid", gap: 16, maxWidth: 320 }}>
      <Input {...a} size="sm" placeholder="Small" />
      <Input {...a} size="md" placeholder="Medium" />
      <Input {...a} size="lg" placeholder="Large" />
    </div>
  ),
};
export const Shapes: Story = {
  render: (a) => (
    <div style={{ display: "grid", gap: 16, maxWidth: 320 }}>
      <Input {...a} shape="default" placeholder="Default" />
      <Input {...a} outline placeholder="Outline" />
      <Input {...a} shape="underline" placeholder="Underline" />
      <Input {...a} shape="pill" placeholder="Pill" />
    </div>
  ),
};
export const WithIconsAndError: Story = {
  render: (a) => (
    <div style={{ display: "grid", gap: 16, maxWidth: 320 }}>
      <Input {...a} leftIcon={<Icon name="search" size={20} />} placeholder="Search" />
      <Input {...a} error hint="Something went wrong" placeholder="Error" />
      <Input {...a} state="disable" placeholder="Disabled" />
    </div>
  ),
};
