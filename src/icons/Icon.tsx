import { forwardRef, type SVGProps } from "react";
import { iconPaths, type IconName } from "./icons.gen";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  /** Icon name from the UI Astra linear set. */
  name: IconName;
  /** Square size in px (or any CSS length). @default 24 */
  size?: number | string;
  /** Accessible label. When omitted the icon is `aria-hidden`. */
  title?: string;
}

/**
 * Renders a UI Astra linear icon. Icons inherit `color` via `currentColor`,
 * so set the surrounding text color to recolor them. Stroke width is baked at
 * 1.5 (the library's linear style) inside the path data.
 */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = 24, title, ...rest },
  ref,
) {
  const markup = iconPaths[name];
  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      {...rest}
      dangerouslySetInnerHTML={{
        __html: (title ? `<title>${title}</title>` : "") + markup,
      }}
    />
  );
});
