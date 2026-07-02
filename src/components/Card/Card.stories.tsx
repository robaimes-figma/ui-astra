import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Button } from "../Button";
import { Rating } from "../Rating";

const meta: Meta<typeof Card> = { title: "Components/Card", component: Card };
export default meta;

export const Default: StoryObj = {
  render: () => (
    <Card
      style={{ width: 280 }}
      title="Card title"
      description="Perfect for those who want to showcase in a creative and futuristic manner."
      footer={<Button size="sm" variant="primary" fullWidth>Learn more</Button>}
    />
  ),
};

export const WithRating: StoryObj = {
  render: () => (
    <Card style={{ width: 280 }} title="Product name" description="$49.00" footer={<Rating value={4} size="sm" readOnly />} />
  ),
};
