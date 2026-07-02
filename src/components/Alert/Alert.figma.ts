// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=4284-5223
// source=src/components/Alert/Alert.tsx
// component=Alert
import figma from "figma";

const instance = figma.selectedInstance;

const type = instance.getEnum("Type", {
  Default: "default",
  Success: "success",
  Error: "error",
  Warning: "warning",
});
const title = instance.getString("Title");
const description = instance.getString("Text Description");
const showDescription = instance.getBoolean("Description");
const closable = instance.getBoolean("Close icon");

export default {
  example: figma.code`
    <Alert
      type={${type}}
      title={${title}}
      closable={${closable}}${showDescription ? figma.code` description={${description}}` : ""}
    />
  `,
  imports: ['import { Alert } from "@uiastra/react"'],
  id: "alert",
};
