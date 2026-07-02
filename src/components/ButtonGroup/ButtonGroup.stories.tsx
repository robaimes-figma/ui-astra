import type { Meta, StoryObj } from "@storybook/react";
import { ButtonGroup } from "./ButtonGroup";
import { Button } from "../Button";

const meta: Meta<typeof ButtonGroup> = { title: "Components/ButtonGroup", component: ButtonGroup };
export default meta;

export const Default: StoryObj = {
  render: () => (
    <ButtonGroup>
      <Button variant="secondary" size="md">Left</Button>
      <Button variant="secondary" size="md">Middle</Button>
      <Button variant="secondary" size="md">Right</Button>
    </ButtonGroup>
  ),
};
