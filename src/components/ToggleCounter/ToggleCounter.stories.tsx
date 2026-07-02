import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ToggleCounter } from "./ToggleCounter";
import { Icon } from "../../icons";

const meta: Meta<typeof ToggleCounter> = { title: "Components/ToggleCounter", component: ToggleCounter };
export default meta;

export const Default: StoryObj = {
  render: () => {
    const [on, setOn] = useState(false);
    return (
      <ToggleCounter
        pressed={on}
        counter={on ? "3,260" : "3,259"}
        icon={<Icon name="heart" size={20} />}
        activeIcon={<Icon name="heart" size={20} />}
        onClick={() => setOn((v) => !v)}
      />
    );
  },
};
