// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4195-19933
// source=src/components/Calendar/Calendar.tsx
// component=Calendar
import figma from "figma";

const instance = figma.selectedInstance;

// "Type" (Default / range / range-2) — surfaced as metadata; the component
// currently renders single-date selection.
const mode = instance.getEnum("Type", { Default: "single", range: "range", "range-2": "range" });

export default {
  example: figma.code`
    <Calendar onChange={() => {}} />
  `,
  imports: ['import { Calendar } from "@uiastra/react"'],
  id: "calendar",
  metadata: { props: { mode } },
};
