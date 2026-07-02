import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import "./buttonGroup.css";

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Grouped buttons (usually `<Button>` / `<IconButton>`). */
  children?: ReactNode;
  /** Fully rounded outer corners — Figma `Pill`. */
  pill?: boolean;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/**
 * UI Astra Button Groups ("button Groups"). Joins adjacent buttons into a single
 * segmented control (collapses inner radii and shared borders).
 */
export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(function ButtonGroup(
  { children, pill = false, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} role="group" className={cx("ui-btn-group", pill && "ui-btn-group--pill", className)} {...rest}>
      {children}
    </div>
  );
});
