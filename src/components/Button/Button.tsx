import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import "./button.css";

/** Figma "Type" variant axis. */
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "ghost"
  | "danger"
  | "link";

/** Figma "Size" variant axis. */
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";

/** Figma "Status" variant axis (normally driven by interaction). */
export type ButtonState = "default" | "hover" | "focused" | "disable";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  /** Visual style — Figma `Type`. @default "primary" */
  variant?: ButtonVariant;
  /** Size — Figma `Size`. @default "md" */
  size?: ButtonSize;
  /** Icon before the label — Figma `Icon Instance` (INSTANCE_SWAP). */
  leftIcon?: ReactNode;
  /** Icon after the label — Figma `Icon Instance` (INSTANCE_SWAP). */
  rightIcon?: ReactNode;
  /** Square (0 radius) corners — Figma `Sharp`. @default false */
  sharp?: boolean;
  /** Fully rounded corners — Figma `Pill`. @default false */
  pill?: boolean;
  /** Stretch to fill the container width. */
  fullWidth?: boolean;
  /**
   * Force a visual state — Figma `Status`. Leave unset for normal interactive
   * behavior; `"disable"` also sets the native `disabled` attribute.
   */
  state?: ButtonState;
  /** Native button behavior. @default "button" */
  htmlType?: "button" | "submit" | "reset";
  /** Label — Figma `text`. */
  children?: ReactNode;
}

const cx = (...parts: Array<string | false | undefined>) =>
  parts.filter(Boolean).join(" ");

/**
 * UI Astra Button ("button base"). Six visual types, five sizes, sharp/pill
 * corner modifiers, and left/right icon slots — matching the Figma component's
 * variant axes (Type / Size / Status / Sharp / Pill / Outline).
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    leftIcon,
    rightIcon,
    sharp = false,
    pill = false,
    fullWidth = false,
    state,
    htmlType = "button",
    className,
    children,
    disabled,
    ...rest
  },
  ref,
) {
  const isDisabled = disabled || state === "disable";
  return (
    <button
      ref={ref}
      type={htmlType}
      className={cx(
        "ui-btn",
        `ui-btn--${variant}`,
        `ui-btn--${size}`,
        sharp && "ui-btn--sharp",
        pill && "ui-btn--pill",
        fullWidth && "ui-btn--full",
        className,
      )}
      data-state={state}
      disabled={isDisabled}
      {...rest}
    >
      {leftIcon != null && <span className="ui-btn__icon">{leftIcon}</span>}
      {children != null && <span className="ui-btn__label">{children}</span>}
      {rightIcon != null && <span className="ui-btn__icon">{rightIcon}</span>}
    </button>
  );
});
