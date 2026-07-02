import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import "../field.css";

export type InputSize = "sm" | "md" | "lg";
/** Figma "Style" axis. */
export type InputShape = "default" | "underline" | "sharp" | "pill";
/** Figma "State" axis (interactive states are also handled via CSS). */
export type InputState = "default" | "hover" | "error" | "disable" | "selected";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Size — Figma `Size` (Sm/Md/Lg). @default "sm" */
  size?: InputSize;
  /** Shape — Figma `Style`. @default "default" */
  shape?: InputShape;
  /** Outline style: transparent fill + border — Figma `Outline`. */
  outline?: boolean;
  /** Error state — Figma `State=Error`. */
  error?: boolean;
  /** Icon before the value — Figma `Left icon value` (INSTANCE_SWAP). */
  leftIcon?: ReactNode;
  /** Icon after the value — Figma `Right icon value` (INSTANCE_SWAP). */
  rightIcon?: ReactNode;
  /** Helper text under the field — Figma `Hint`. */
  hint?: ReactNode;
  /** Force a visual state (mainly for docs). */
  state?: InputState;
  /** Class applied to the outer wrapper. */
  className?: string;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/**
 * UI Astra Input ("Input"). Text field with Sm/Md/Lg sizes, default/underline/
 * sharp/pill shapes, optional outline, left/right icon slots, and hint text.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = "sm", shape = "default", outline = false, error = false, leftIcon, rightIcon, hint, state, className, disabled, ...rest },
  ref,
) {
  const isDisabled = disabled || state === "disable";
  return (
    <label
      className={cx(
        "ui-field",
        `ui-field--${size}`,
        `ui-field--${shape}`,
        outline && "ui-field--outline",
        error && "ui-field--error",
        isDisabled && "ui-field--disabled",
        className,
      )}
      data-state={state}
    >
      <span className="ui-field__control">
        {leftIcon != null && <span className="ui-field__icon">{leftIcon}</span>}
        <span className="ui-field__main">
          <input ref={ref} className="ui-field__input" disabled={isDisabled} {...rest} />
        </span>
        {rightIcon != null && <span className="ui-field__icon">{rightIcon}</span>}
      </span>
      {hint != null && <span className="ui-field__hint">{hint}</span>}
    </label>
  );
});
