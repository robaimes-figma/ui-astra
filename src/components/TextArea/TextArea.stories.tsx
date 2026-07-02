import type { Meta, StoryObj } from "@storybook/react";
import { TextArea } from "./TextArea";

const meta: Meta<typeof TextArea> = {
  title: "Components/TextArea",
  component: TextArea,
  args: { placeholder: "Type here…", hint: "Hint goes here", rows: 3 },
  argTypes: { size: { control: "select", options: ["sm", "md", "lg"] } },
};
export default meta;
type Story = StoryObj<typeof TextArea>;

export const Playground: Story = {};
export const Variants: Story = {
  render: (a) => (
    <div style={{ display: "grid", gap: 16, maxWidth: 360 }}>
      <TextArea {...a} />
      <TextArea {...a} outline placeholder="Outline" />
      <TextArea {...a} error hint="Required" placeholder="Error" />
    </div>
  ),
};
