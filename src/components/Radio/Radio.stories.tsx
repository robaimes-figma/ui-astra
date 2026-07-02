import type { Meta, StoryObj } from "@storybook/react";
import { Radio, RadioItem } from "./Radio";

const meta: Meta<typeof Radio> = {
  title: "Components/Radio",
  component: Radio,
  argTypes: { size: { control: "select", options: ["sm", "md", "xl"] } },
};
export default meta;
type Story = StoryObj<typeof Radio>;

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Radio name="r" />
      <Radio name="r" defaultChecked />
      <Radio error />
      <Radio disabled />
    </div>
  ),
};
export const WithLabel: StoryObj<typeof RadioItem> = {
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <RadioItem name="g" label="Radio label" hint="Hint goes here" defaultChecked />
      <RadioItem name="g" label="Second option" />
    </div>
  ),
};
