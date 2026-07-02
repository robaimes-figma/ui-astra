import { forwardRef, type HTMLAttributes } from "react";
import "./valuePaginator.css";
import { Icon } from "../../icons";

export type ValuePaginatorSize = "sm" | "md" | "lg";
export type ValuePaginatorStyle = "flat" | "gradient";

export interface ValuePaginatorProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Current value — Figma `number`. */
  value: number;
  /** Minimum value. @default 1 */
  min?: number;
  /** Maximum value. */
  max?: number;
  onChange?: (value: number) => void;
  /** Size — Figma `Size`. @default "sm" */
  size?: ValuePaginatorSize;
  /** Active fill style — Figma `Style`. @default "flat" */
  variant?: ValuePaginatorStyle;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");
const chev: Record<ValuePaginatorSize, number> = { sm: 16, md: 20, lg: 24 };

/** UI Astra Value paginator ("Value paginator"). Prev / value / next stepper. */
export const ValuePaginator = forwardRef<HTMLDivElement, ValuePaginatorProps>(function ValuePaginator(
  { value, min = 1, max, onChange, size = "sm", variant = "flat", className, ...rest },
  ref,
) {
  const dec = () => value > min && onChange?.(value - 1);
  const inc = () => (max == null || value < max) && onChange?.(value + 1);
  return (
    <div ref={ref} className={cx("ui-valuepag", `ui-valuepag--${size}`, `ui-valuepag--${variant}`, className)} {...rest}>
      <button type="button" className="ui-valuepag__nav" aria-label="Previous" disabled={value <= min} onClick={dec}>
        <Icon name="chevron-left" size={chev[size]} />
      </button>
      <span className="ui-valuepag__value">{value}</span>
      <button type="button" className="ui-valuepag__nav" aria-label="Next" disabled={max != null && value >= max} onClick={inc}>
        <Icon name="chevron-right" size={chev[size]} />
      </button>
    </div>
  );
});
