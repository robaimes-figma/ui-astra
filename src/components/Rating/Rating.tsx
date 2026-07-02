import { forwardRef, type HTMLAttributes } from "react";
import "./rating.css";

export type RatingSize = "xs" | "sm" | "md" | "lg";
const starPx: Record<RatingSize, number> = { xs: 12, sm: 16, md: 20, lg: 24 };

const STAR = "M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.3l-5.8 3.05 1.1-6.46-4.69-4.58 6.49-.94z";

function Star({ filled, size }: { filled: boolean; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="ui-rating__star">
      <path d={STAR} fill={filled ? "var(--ui-warning-surface-default)" : "none"} stroke={filled ? "none" : "var(--ui-text-disable)"} strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  );
}

export interface RatingProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Current rating (0–max) — Figma `Type`. */
  value?: number;
  /** Max number of stars. @default 5 */
  max?: number;
  /** Size — Figma `Size` (xs/sm/md/lg). @default "xs" */
  size?: RatingSize;
  /** Disable interaction. */
  readOnly?: boolean;
  onChange?: (value: number) => void;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Rating ("Rating"). Star rating; filled = Warning gold, empty = outline. */
export const Rating = forwardRef<HTMLDivElement, RatingProps>(function Rating(
  { value = 0, max = 5, size = "xs", readOnly = false, onChange, className, ...rest },
  ref,
) {
  const px = starPx[size];
  return (
    <div ref={ref} className={cx("ui-rating", className)} role="img" aria-label={`${value} of ${max}`} {...rest}>
      {Array.from({ length: max }, (_, i) => {
        const filled = i < Math.round(value);
        return readOnly ? (
          <Star key={i} filled={filled} size={px} />
        ) : (
          <button key={i} type="button" className="ui-rating__btn" aria-label={`${i + 1} stars`} onClick={() => onChange?.(i + 1)}>
            <Star filled={filled} size={px} />
          </button>
        );
      })}
    </div>
  );
});

export interface RatingWithLabelProps extends RatingProps {
  /** Numeric/text label shown after the stars. */
  label?: React.ReactNode;
}

/** UI Astra Rating with label ("Rating with label"). */
export const RatingWithLabel = forwardRef<HTMLDivElement, RatingWithLabelProps>(function RatingWithLabel(
  { label, value = 0, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx("ui-rating-label", className)}>
      <Rating value={value} {...rest} />
      <span className="ui-rating-label__text">{label ?? value.toFixed(1)}</span>
    </div>
  );
});
