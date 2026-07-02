import { forwardRef, type TextareaHTMLAttributes, type ReactNode } from "react";
import "../field.css";

export type TextAreaSize = "sm" | "md" | "lg";
export type TextAreaShape = "default" | "underline" | "square" | "pill";
export type TextAreaState = "default" | "hover" | "error" | "disable";

export interface TextAreaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  /** Size — Figma `Size` (Sm/Md/Lg). @default "sm" */
  size?: TextAreaSize;
  /** Shape — Figma `Underline`/`Square`/`Pill`. @default "default" */
  shape?: TextAreaShape;
  /** Outline style — Figma `Outline`. */
  outline?: boolean;
  /** Error state — Figma `State=Error`. */
  error?: boolean;
  /** Helper text — Figma `Hint`. */
  hint?: ReactNode;
  /** Force a visual state. */
  state?: TextAreaState;
  className?: string;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");
const shapeClass = (s: TextAreaShape) => (s === "square" ? "ui-field--sharp" : `ui-field--${s}`);

/** UI Astra Text area ("Text area"). Multiline variant of the field system. */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { size = "sm", shape = "default", outline = false, error = false, hint, state, className, disabled, rows = 3, ...rest },
  ref,
) {
  const isDisabled = disabled || state === "disable";
  return (
    <label
      className={cx("ui-field", "ui-field--textarea", `ui-field--${size}`, shapeClass(shape), outline && "ui-field--outline", error && "ui-field--error", isDisabled && "ui-field--disabled", className)}
      data-state={state}
    >
      <span className="ui-field__control">
        <textarea ref={ref} className="ui-field__input" rows={rows} disabled={isDisabled} {...rest} />
      </span>
      {hint != null && <span className="ui-field__hint">{hint}</span>}
    </label>
  );
});
