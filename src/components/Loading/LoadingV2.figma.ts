// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2218-78636
// source=src/components/Loading/Loading.tsx
// component=Loading
import figma from "figma";

figma.selectedInstance;

export default {
  example: figma.code`
    <Loading variant="v2" size="md" />
  `,
  imports: ['import { Loading } from "@uiastra/react"'],
  id: "loading-v2",
  metadata: { nestable: true },
};
