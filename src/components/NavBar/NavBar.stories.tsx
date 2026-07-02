import type { Meta, StoryObj } from "@storybook/react";
import { NavBar } from "./NavBar";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { Avatar } from "../Avatar";
import { Tab, Tabs } from "../Tabs";
import { Icon } from "../../icons";

const meta: Meta<typeof NavBar> = { title: "Components/NavBar", component: NavBar };
export default meta;

export const Default: StoryObj = {
  render: () => (
    <NavBar
      brand={<>✦ UI Astra</>}
      items={
        <Tabs>
          <Tab active>Home</Tab>
          <Tab>Projects</Tab>
          <Tab>Team</Tab>
        </Tabs>
      }
      actions={
        <>
          <IconButton variant="ghost" size="sm" icon={<Icon name="search" size={20} />} aria-label="Search" />
          <Button variant="primary" size="sm">New</Button>
          <Avatar initials="AC" size="md" />
        </>
      }
    />
  ),
};
