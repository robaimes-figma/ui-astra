import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import "./radio.css";

export type RadioSize = "sm" | "md" | "xl";

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  /** Size — Figma `Size` (sm/md/xl). @default "sm" */
  size?: RadioSize;
  /** Error state — Figma `Error`. */
  error?: boolean;
  className?: string;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Radio ("Radio"). Standalone radio control. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { size = "sm", error = false, checked, className, disabled, ...rest },
  ref,
) {
  return (
    <span className={cx("ui-radio", `ui-radio--${size}`, error && "ui-radio--error", disabled && "ui-radio--disabled", className)}>
      <input ref={ref} type="radio" className="ui-radio__input" checked={checked} disabled={disabled} {...rest} />
      <span className="ui-radio__circle" data-checked={!!checked}>
        {checked ? <span className="ui-radio__dot" /> : null}
      </span>
    </span>
  );
});

export interface RadioItemProps extends RadioProps {
  label?: ReactNode;
  hint?: ReactNode;
  /** Place the control after the text — Figma `Right justiffy`. */
  reverse?: boolean;
}

/** UI Astra Radio Item ("Radio Item") — radio with label + hint. */
export const RadioItem = forwardRef<HTMLInputElement, RadioItemProps>(function RadioItem(
  { label, hint, reverse = false, error = false, className, ...rest },
  ref,
) {
  return (
    <label className={cx("ui-radio-item", reverse && "ui-radio-item--reverse", error && "ui-radio-item--error", className)}>
      <Radio ref={ref} error={error} {...rest} />
      {(label != null || hint != null) && (
        <span className="ui-radio-item__text">
          {label != null && <span className="ui-radio-item__label">{label}</span>}
          {hint != null && <span className="ui-radio-item__hint">{hint}</span>}
        </span>
      )}
    </label>
  );
});
