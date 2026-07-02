// url=https://www.figma.com/design/yZYz4peW85l19Cprb7K2CF?node-id=1870-88932
// source=src/components/Accordion/Accordion.tsx
// component=Accordion
import figma from "figma";

const instance = figma.selectedInstance;

const title = instance.getString("Title");
const description = instance.getString("Description");
const open = instance.getBoolean("Active");
const outline = instance.getBoolean("Outline");
const size = instance.getEnum("Size", { sm: "sm", md: "md", xl: "xl" });
const disabled = instance.getEnum("State", { Disable: true, Default: false, Hover: false, Focus: false });
const icon = instance.findInstance("Icon");

export default {
  example: figma.code`
    <Accordion
      title={${title}}
      open={${open}}
      outline={${outline}}
      size={${size}}
      disabled={${disabled}}
      icon={${icon.executeTemplate().example}}
    >
      ${description}
    </Accordion>
  `,
  imports: ['import { Accordion } from "@uiastra/react"'],
  id: "accordion",
};
