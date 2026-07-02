import type { Meta, StoryObj } from "@storybook/react";
import { Accordion } from "./Accordion";

const meta: Meta<typeof Accordion> = {
  title: "Components/Accordion",
  component: Accordion,
  args: { title: "Accordion title", children: "This is where description goes, please replace this text with your own", defaultOpen: true },
};
export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {};
export const Outline: Story = { args: { outline: true } };
export const Group: Story = {
  render: (a) => (
    <div style={{ display: "grid", gap: 8, maxWidth: 320 }}>
      <Accordion {...a} title="First" defaultOpen />
      <Accordion {...a} title="Second" defaultOpen={false} />
      <Accordion {...a} title="Third" defaultOpen={false} />
    </div>
  ),
};
