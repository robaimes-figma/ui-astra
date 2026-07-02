import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import "./checkbox.css";
import { Icon } from "../../icons";

export type CheckboxSize = "sm" | "md" | "xl";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  /** Size — Figma `Size` (sm/md/xl). @default "sm" */
  size?: CheckboxSize;
  /** Indeterminate (minus) state — Figma `Indeterminate`. */
  indeterminate?: boolean;
  /** Error state — Figma `Error`. */
  error?: boolean;
  className?: string;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");
const tick: Record<CheckboxSize, number> = { sm: 14, md: 18, xl: 22 };

/** UI Astra Checkbox ("Checkbox"). Standalone check control. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { size = "sm", indeterminate = false, error = false, checked, className, disabled, ...rest },
  ref,
) {
  return (
    <span className={cx("ui-checkbox", `ui-checkbox--${size}`, error && "ui-checkbox--error", disabled && "ui-checkbox--disabled", className)}>
      <input
        ref={ref}
        type="checkbox"
        className="ui-checkbox__input"
        checked={checked}
        disabled={disabled}
        aria-checked={indeterminate ? "mixed" : checked}
        {...rest}
      />
      <span className="ui-checkbox__box" data-checked={!!checked} data-indeterminate={indeterminate}>
        {indeterminate ? (
          <Icon name="minus" size={tick[size]} />
        ) : checked ? (
          <Icon name="check" size={tick[size]} />
        ) : null}
      </span>
    </span>
  );
});

export interface CheckboxItemProps extends CheckboxProps {
  /** Label — Figma `Label`. */
  label?: ReactNode;
  /** Hint text below label — Figma `Hint`. */
  hint?: ReactNode;
  /** Place the control after the text — Figma `Right justiffy`. */
  reverse?: boolean;
}

/** UI Astra Checkbox Item ("Checkbox Item") — checkbox with label + hint. */
export const CheckboxItem = forwardRef<HTMLInputElement, CheckboxItemProps>(function CheckboxItem(
  { label, hint, reverse = false, error = false, className, id, ...rest },
  ref,
) {
  return (
    <label className={cx("ui-checkbox-item", reverse && "ui-checkbox-item--reverse", error && "ui-checkbox-item--error", className)}>
      <Checkbox ref={ref} error={error} id={id} {...rest} />
      {(label != null || hint != null) && (
        <span className="ui-checkbox-item__text">
          {label != null && <span className="ui-checkbox-item__label">{label}</span>}
          {hint != null && <span className="ui-checkbox-item__hint">{hint}</span>}
        </span>
      )}
    </label>
  );
});
