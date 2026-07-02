import type { Meta, StoryObj } from "@storybook/react";
import { Button, type ButtonVariant, type ButtonSize } from "./Button";
import { Icon } from "../../icons";

const variants: ButtonVariant[] = [
  "primary",
  "secondary",
  "tertiary",
  "ghost",
  "danger",
  "link",
];
const sizes: ButtonSize[] = ["xs", "sm", "md", "lg", "xl"];

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  args: { children: "Button", variant: "primary", size: "md" },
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
type Story = StoryObj<typeof Button>;

export const Playground: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {variants.map((v) => (
        <Button key={v} {...args} variant={v}>
          {v}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      {sizes.map((s) => (
        <Button key={s} {...args} size={s}>
          {s.toUpperCase()}
        </Button>
      ))}
    </div>
  ),
};

export const States: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {(["default", "hover", "focused", "disable"] as const).map((st) => (
        <Button key={st} {...args} state={st}>
          {st}
        </Button>
      ))}
    </div>
  ),
};

export const Corners: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Button {...args}>Rounded</Button>
      <Button {...args} sharp>
        Sharp
      </Button>
      <Button {...args} pill>
        Pill
      </Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Button {...args} leftIcon={<Icon name="plus" />}>
        Add item
      </Button>
      <Button {...args} variant="secondary" rightIcon={<Icon name="chevron-down" />}>
        Menu
      </Button>
      <Button {...args} variant="danger" leftIcon={<Icon name="trash" />}>
        Delete
      </Button>
    </div>
  ),
};
