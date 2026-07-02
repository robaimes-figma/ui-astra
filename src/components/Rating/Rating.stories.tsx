import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Rating, RatingWithLabel } from "./Rating";

const meta: Meta<typeof Rating> = { title: "Components/Rating", component: Rating };
export default meta;

export const Sizes: StoryObj = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      {(["xs", "sm", "md", "lg"] as const).map((s) => (
        <Rating key={s} value={3} size={s} readOnly />
      ))}
    </div>
  ),
};
export const Interactive: StoryObj = {
  render: () => {
    const [v, setV] = useState(3);
    return <Rating value={v} size="lg" onChange={setV} />;
  },
};
export const WithLabel: StoryObj = { render: () => <RatingWithLabel value={4} size="md" readOnly label="4.0" /> };
