import type { Meta, StoryObj } from "@storybook/react";
import { Breadcrumb, BreadcrumbItem } from "./Breadcrumb";
import { Icon } from "../../icons";

const meta: Meta<typeof Breadcrumb> = { title: "Components/Breadcrumb", component: Breadcrumb };
export default meta;

export const Default: StoryObj = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbItem href="#" iconPlacement="left" leftIcon={<Icon name="profile-circle" size={20} />}>Home</BreadcrumbItem>
      <BreadcrumbItem href="#">Library</BreadcrumbItem>
      <BreadcrumbItem link={false}>Current</BreadcrumbItem>
    </Breadcrumb>
  ),
};
