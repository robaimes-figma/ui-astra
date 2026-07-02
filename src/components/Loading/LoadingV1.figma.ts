// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=2218-78783
// source=src/components/Loading/Loading.tsx
// component=Loading
import figma from "figma";

figma.selectedInstance;

export default {
  example: figma.code`
    <Loading variant="v1" size="md" />
  `,
  imports: ['import { Loading } from "@uiastra/react"'],
  id: "loading-v1",
  metadata: { nestable: true },
};
