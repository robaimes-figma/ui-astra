import type { Meta, StoryObj } from "@storybook/react";
import { Toggle, ToggleItem } from "./Toggle";

const meta: Meta<typeof Toggle> = {
  title: "Components/Toggle",
  component: Toggle,
  argTypes: { size: { control: "select", options: ["sm", "md", "xl"] } },
};
export default meta;
type Story = StoryObj<typeof Toggle>;

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Toggle />
      <Toggle defaultChecked />
      <Toggle disabled defaultChecked />
    </div>
  ),
};
export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Toggle size="sm" defaultChecked />
      <Toggle size="md" defaultChecked />
      <Toggle size="xl" defaultChecked />
    </div>
  ),
};
export const WithLabel: StoryObj<typeof ToggleItem> = {
  render: () => <ToggleItem label="Toggle label" hint="Hint goes here" defaultChecked />,
};
