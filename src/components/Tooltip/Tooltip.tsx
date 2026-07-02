import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import "./tooltip.css";

export type TooltipPlacement = "up" | "down" | "left" | "right";

export interface TooltipProps extends Omit<HTMLAttributes<HTMLSpanElement>, "content"> {
  /** Tooltip text/content. */
  content: ReactNode;
  /** Arrow direction — Figma `Type` (Up/Down/Left/Right). @default "up" */
  placement?: TooltipPlacement;
  /** The trigger element the tooltip describes. */
  children: ReactNode;
  /** Render the bubble always visible (docs/testing). */
  open?: boolean;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/**
 * UI Astra Tooltip ("Tooltip"). Dark bubble (Title bg / Text-button fg, radius 16)
 * with a directional arrow, shown on hover/focus of the wrapped trigger.
 */
export const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>(function Tooltip(
  { content, placement = "up", children, open, className, ...rest },
  ref,
) {
  return (
    <span ref={ref} className={cx("ui-tooltip", `ui-tooltip--${placement}`, open && "ui-tooltip--open", className)} {...rest}>
      {children}
      <span className="ui-tooltip__bubble" role="tooltip">
        {content}
        <span className="ui-tooltip__arrow" aria-hidden />
      </span>
    </span>
  );
});
