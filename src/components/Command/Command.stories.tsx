import type { Meta, StoryObj } from "@storybook/react";
import { Command, CommandItem } from "./Command";
import { Icon } from "../../icons";

const meta: Meta<typeof Command> = { title: "Components/Command", component: Command };
export default meta;

export const Default: StoryObj = {
  render: () => (
    <div style={{ width: 280 }}>
      <Command>
        <CommandItem icon={<Icon name="search" size={18} />} shortcut="⌘K" active>Search</CommandItem>
        <CommandItem icon={<Icon name="edit" size={18} />}>Edit</CommandItem>
        <CommandItem icon={<Icon name="settings" size={18} />}>Settings</CommandItem>
        <CommandItem icon={<Icon name="trash" size={18} />} disabled>Delete</CommandItem>
      </Command>
    </div>
  ),
};
