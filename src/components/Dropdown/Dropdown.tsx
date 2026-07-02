import { forwardRef, type SelectHTMLAttributes, type ReactNode } from "react";
import "../field.css";
import { Icon } from "../../icons";

export type DropdownSize = "sm" | "md" | "xl";
/** Figma shape axes (Outline / Underline / Square / Pill booleans) collapsed to one prop. */
export type DropdownShape = "default" | "underline" | "square" | "pill";
export type DropdownState = "default" | "hover" | "error" | "disable";

export interface DropdownOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface DropdownProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  /** Size — Figma `Size` (Sm/Md/XL). @default "sm" */
  size?: DropdownSize;
  /** Shape — Figma `Underline`/`Square`/`Pill`. @default "default" */
  shape?: DropdownShape;
  /** Outline style — Figma `Outline`. */
  outline?: boolean;
  /** Error state — Figma `State=Error`. */
  error?: boolean;
  /** Options to render. Alternatively pass `<option>` children. */
  options?: DropdownOption[];
  /** Leading icon — Figma `Left icon value` (INSTANCE_SWAP). */
  leftIcon?: ReactNode;
  /** Helper text — Figma `Hint`. */
  hint?: ReactNode;
  /** Force a visual state. */
  state?: DropdownState;
  className?: string;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");
const shapeClass = (s: DropdownShape) => (s === "square" ? "ui-field--sharp" : `ui-field--${s}`);

/**
 * UI Astra Dropdown ("Dropdown"). Shares the Input shape system; wraps a native
 * `<select>` for accessible selection with a trailing chevron.
 */
export const Dropdown = forwardRef<HTMLSelectElement, DropdownProps>(function Dropdown(
  { size = "sm", shape = "default", outline = false, error = false, options, leftIcon, hint, state, className, disabled, children, ...rest },
  ref,
) {
  const isDisabled = disabled || state === "disable";
  return (
    <label
      className={cx("ui-field", `ui-field--${size}`, shapeClass(shape), outline && "ui-field--outline", error && "ui-field--error", isDisabled && "ui-field--disabled", className)}
      data-state={state}
    >
      <span className="ui-field__control">
        {leftIcon != null && <span className="ui-field__icon">{leftIcon}</span>}
        <span className="ui-field__main">
          <select
            ref={ref}
            className="ui-field__input"
            disabled={isDisabled}
            style={{ appearance: "none", cursor: "pointer", width: "100%" }}
            {...rest}
          >
            {options
              ? options.map((o) => (
                  <option key={o.value} value={o.value} disabled={o.disabled}>
                    {o.label}
                  </option>
                ))
              : children}
          </select>
        </span>
        <span className="ui-field__icon ui-field__chevron">
          <Icon name="chevron-down" size={20} />
        </span>
      </span>
      {hint != null && <span className="ui-field__hint">{hint}</span>}
    </label>
  );
});
