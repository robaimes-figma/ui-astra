import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import "./tag.css";

export type TagSize = "xs" | "sm" | "md" | "lg";
export type TagState = "default" | "hover" | "disable";

export interface TagProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Label — Figma `Label`. */
  children?: ReactNode;
  /** Size — Figma `Size` (xs/sm/md/lg). @default "xs" */
  size?: TagSize;
  /** Outline style (no fill) — Figma `Outline`. */
  outline?: boolean;
  /** Fully rounded — Figma `Pill`. */
  pill?: boolean;
  /** Force a visual state — Figma `State`. */
  state?: TagState;
  /** Leading icon — Figma `left icon`. */
  leftIcon?: ReactNode;
  /** Trailing icon — Figma `right icon`. */
  rightIcon?: ReactNode;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Tag ("Tag"). Compact chip/label with optional icons. */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { children, size = "xs", outline = false, pill = false, state, leftIcon, rightIcon, className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx("ui-tag", `ui-tag--${size}`, outline && "ui-tag--outline", pill && "ui-tag--pill", state === "disable" && "ui-tag--disabled", className)}
      data-state={state}
      {...rest}
    >
      {leftIcon != null && <span className="ui-tag__icon">{leftIcon}</span>}
      {children != null && <span className="ui-tag__label">{children}</span>}
      {rightIcon != null && <span className="ui-tag__icon">{rightIcon}</span>}
    </span>
  );
});
