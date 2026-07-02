import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import "./toggleCounter.css";

export type ToggleCounterSize = "sm" | "md" | "xl";

export interface ToggleCounterProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  /** Count text — Figma `Counter`. */
  counter?: ReactNode;
  /** Icon shown when not pressed — Figma `Default icon`. */
  icon?: ReactNode;
  /** Icon shown when pressed — Figma `Active icon`. Falls back to `icon`. */
  activeIcon?: ReactNode;
  /** Pressed/active state — Figma `Pressed`. */
  pressed?: boolean;
  /** Lay icon + counter horizontally — Figma `Horizontal`. @default true */
  horizontal?: boolean;
  /** Size — Figma `Size` (sm/md/xl). @default "sm" */
  size?: ToggleCounterSize;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Toggle counter ("Toggle counter"). Icon + count toggle (e.g. like/upvote). */
export const ToggleCounter = forwardRef<HTMLButtonElement, ToggleCounterProps>(function ToggleCounter(
  { counter, icon, activeIcon, pressed = false, horizontal = true, size = "sm", className, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={pressed}
      className={cx("ui-togglecounter", `ui-togglecounter--${size}`, horizontal ? "ui-togglecounter--h" : "ui-togglecounter--v", pressed && "ui-togglecounter--pressed", className)}
      {...rest}
    >
      <span className="ui-togglecounter__icon">{pressed ? (activeIcon ?? icon) : icon}</span>
      {counter != null && <span className="ui-togglecounter__count">{counter}</span>}
    </button>
  );
});
