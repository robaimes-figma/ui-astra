import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import "./iconButton.css";

/** Figma "Type" variant axis (no Link, unlike Button). */
export type IconButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "ghost"
  | "danger";

export type IconButtonSize = "xs" | "sm" | "md" | "lg" | "xl";
export type IconButtonState = "default" | "hover" | "focused" | "disable";

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "children"> {
  /** The icon to render — Figma `Icon Instance` (INSTANCE_SWAP). Required. */
  icon: ReactNode;
  /** Accessible label (icon-only buttons need one). */
  "aria-label": string;
  /** Visual style — Figma `Type`. @default "primary" */
  variant?: IconButtonVariant;
  /** Size — Figma `Size`. @default "md" */
  size?: IconButtonSize;
  /** Square (0 radius) corners — Figma `Sharp`. */
  sharp?: boolean;
  /** Fully rounded corners — Figma `Pill`. */
  pill?: boolean;
  /** Force a visual state — Figma `Status`. */
  state?: IconButtonState;
  /** Native button behavior. @default "button" */
  htmlType?: "button" | "submit" | "reset";
}

const cx = (...parts: Array<string | false | undefined>) =>
  parts.filter(Boolean).join(" ");

/**
 * UI Astra IconButton ("Icon button"). Icon-only, square button sharing the
 * Button component's type/size/state/corner axes.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    {
      icon,
      variant = "primary",
      size = "md",
      sharp = false,
      pill = false,
      state,
      htmlType = "button",
      className,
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
          "ui-icon-btn",
          `ui-icon-btn--${variant}`,
          `ui-icon-btn--${size}`,
          sharp && "ui-icon-btn--sharp",
          pill && "ui-icon-btn--pill",
          className,
        )}
        data-state={state}
        disabled={isDisabled}
        {...rest}
      >
        <span className="ui-icon-btn__icon">{icon}</span>
      </button>
    );
  },
);
