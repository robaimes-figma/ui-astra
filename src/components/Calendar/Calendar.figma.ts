// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4288-36776
// source=src/components/Calendar/Calendar.tsx
// component=Calendar
import figma from "figma";

const instance = figma.selectedInstance;

// "State" (Default / Month / Year) picker view — surfaced as metadata; the
// component renders the day grid.
const view = instance.getEnum("State", { Default: "day", Month: "month", Year: "year" });

export default {
  example: figma.code`
    <Calendar onChange={() => {}} />
  `,
  imports: ['import { Calendar } from "@uiastra/react"'],
  id: "calendar",
  metadata: { props: { view } },
};
