import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Tabs, Tab } from "./Tabs";
import { Icon } from "../../icons";
import { Tag } from "../Tag";

const meta: Meta<typeof Tabs> = { title: "Components/Tabs", component: Tabs };
export default meta;

export const Default: StoryObj = {
  render: () => {
    const [active, setActive] = useState(0);
    const items = ["Overview", "Analytics", "Reports"];
    return (
      <Tabs>
        {items.map((t, i) => (
          <Tab key={t} active={active === i} icon={<Icon name="search" size={20} />} onClick={() => setActive(i)}
            tag={i === 0 ? <Tag size="xs">44</Tag> : undefined}>
            {t}
          </Tab>
        ))}
      </Tabs>
    );
  },
};
