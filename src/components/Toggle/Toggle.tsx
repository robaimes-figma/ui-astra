import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import "./toggle.css";

export type ToggleSize = "sm" | "md" | "xl";

export interface ToggleProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  /** Size — Figma `Size` (sm/md/xl). @default "sm" */
  size?: ToggleSize;
  className?: string;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Toggle ("Toggle"). Standalone switch. `checked` maps to Figma `On`. */
export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(function Toggle(
  { size = "sm", checked, className, disabled, ...rest },
  ref,
) {
  return (
    <span className={cx("ui-toggle", `ui-toggle--${size}`, disabled && "ui-toggle--disabled", className)}>
      <input ref={ref} type="checkbox" role="switch" className="ui-toggle__input" checked={checked} disabled={disabled} {...rest} />
      <span className="ui-toggle__track" data-on={!!checked}>
        <span className="ui-toggle__thumb" />
      </span>
    </span>
  );
});

export interface ToggleItemProps extends ToggleProps {
  label?: ReactNode;
  hint?: ReactNode;
  /** Place the control after the text — Figma `Right justiffy`. */
  reverse?: boolean;
}

/** UI Astra Toggle Item ("Toggle Item") — toggle with label + hint. */
export const ToggleItem = forwardRef<HTMLInputElement, ToggleItemProps>(function ToggleItem(
  { label, hint, reverse = false, className, ...rest },
  ref,
) {
  return (
    <label className={cx("ui-toggle-item", reverse && "ui-toggle-item--reverse", className)}>
      <Toggle ref={ref} {...rest} />
      {(label != null || hint != null) && (
        <span className="ui-toggle-item__text">
          {label != null && <span className="ui-toggle-item__label">{label}</span>}
          {hint != null && <span className="ui-toggle-item__hint">{hint}</span>}
        </span>
      )}
    </label>
  );
});
