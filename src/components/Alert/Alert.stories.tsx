import type { Meta, StoryObj } from "@storybook/react";
import { Alert, type AlertType } from "./Alert";
import { Button } from "../Button";

const types: AlertType[] = ["default", "success", "error", "warning"];

const meta: Meta<typeof Alert> = {
  title: "Components/Alert",
  component: Alert,
  args: { title: "Alert message goes here!", description: "This is where the alert description goes, please replace it with your own.", closable: true },
};
export default meta;
type Story = StoryObj<typeof Alert>;

export const Types: Story = {
  render: (a) => (
    <div style={{ display: "grid", gap: 16, maxWidth: 420 }}>
      {types.map((t) => (
        <Alert key={t} {...a} type={t} />
      ))}
    </div>
  ),
};
export const WithActions: Story = {
  args: {
    actions: (
      <>
        <Button size="sm" variant="primary">Confirm</Button>
        <Button size="sm" variant="tertiary">Dismiss</Button>
      </>
    ),
  },
};
