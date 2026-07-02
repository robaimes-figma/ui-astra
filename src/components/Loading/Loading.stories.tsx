import type { Meta, StoryObj } from "@storybook/react";
import { Loading } from "./Loading";

const meta: Meta<typeof Loading> = { title: "Components/Loading", component: Loading };
export default meta;

export const Variants: StoryObj = {
  render: () => (
    <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
      <Loading variant="v1" size="sm" />
      <Loading variant="v1" size="md" />
      <Loading variant="v1" size="lg" />
      <Loading variant="v2" size="md" />
    </div>
  ),
};
