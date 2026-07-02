import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox, CheckboxItem } from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  argTypes: { size: { control: "select", options: ["sm", "md", "xl"] } },
};
export default meta;
type Story = StoryObj<typeof Checkbox>;

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Checkbox defaultChecked={false} />
      <Checkbox defaultChecked />
      <Checkbox indeterminate checked />
      <Checkbox error />
      <Checkbox disabled />
    </div>
  ),
};
export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Checkbox size="sm" defaultChecked />
      <Checkbox size="md" defaultChecked />
      <Checkbox size="xl" defaultChecked />
    </div>
  ),
};
export const WithLabel: StoryObj<typeof CheckboxItem> = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <CheckboxItem label="Checkbox label" hint="Hint goes here" defaultChecked />
      <CheckboxItem label="Reversed" reverse />
    </div>
  ),
};
