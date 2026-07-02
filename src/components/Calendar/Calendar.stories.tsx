import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Calendar } from "./Calendar";

const meta: Meta<typeof Calendar> = { title: "Components/Calendar", component: Calendar };
export default meta;

export const Default: StoryObj = {
  render: () => {
    const [date, setDate] = useState<Date>();
    return <Calendar value={date} onChange={setDate} defaultMonth={new Date(2026, 6, 1)} />;
  },
};
