import type { Meta, StoryObj } from "@storybook/react";
import { IconButton, type IconButtonVariant, type IconButtonSize } from "./IconButton";
import { Icon } from "../../icons";

const variants: IconButtonVariant[] = [
  "primary",
  "secondary",
  "tertiary",
  "ghost",
  "danger",
];
const sizes: IconButtonSize[] = ["xs", "sm", "md", "lg", "xl"];

const meta: Meta<typeof IconButton> = {
  title: "Components/IconButton",
  component: IconButton,
  args: {
    icon: <Icon name="settings" />,
    "aria-label": "Settings",
    variant: "primary",
    size: "md",
  },
  argTypes: {
    variant: { control: "select", options: variants },
    size: { control: "select", options: sizes },
    state: {
      control: "select",
      options: [undefined, "default", "hover", "focused", "disable"],
    },
  },
};
export default meta;
type Story = StoryObj<typeof IconButton>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {variants.map((v) => (
        <IconButton key={v} {...args} variant={v} aria-label={v} />
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      {sizes.map((s) => (
        <IconButton key={s} {...args} size={s} aria-label={s} />
      ))}
    </div>
  ),
};

export const Corners: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <IconButton {...args} icon={<Icon name="heart" />} aria-label="Rounded" />
      <IconButton {...args} icon={<Icon name="heart" />} aria-label="Sharp" sharp />
      <IconButton {...args} icon={<Icon name="heart" />} aria-label="Pill" pill />
    </div>
  ),
};
