import { forwardRef, type HTMLAttributes } from "react";
import "./loading.css";

export type LoadingVariant = "v1" | "v2";
export type LoadingSize = "sm" | "md" | "lg";

export interface LoadingProps extends HTMLAttributes<HTMLSpanElement> {
  /** Spinner (v1) or bouncing dots (v2) — Figma `Loading - v1` / `Loading - v2`. @default "v1" */
  variant?: LoadingVariant;
  /** Size. @default "md" */
  size?: LoadingSize;
  /** Accessible label. @default "Loading" */
  label?: string;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Loading ("Loading v1/v2"). Spinner or bouncing-dots indicator. */
export const Loading = forwardRef<HTMLSpanElement, LoadingProps>(function Loading(
  { variant = "v1", size = "md", label = "Loading", className, ...rest },
  ref,
) {
  return (
    <span ref={ref} role="status" aria-label={label} className={cx("ui-loading", `ui-loading--${variant}`, `ui-loading--${size}`, className)} {...rest}>
      {variant === "v2" ? (
        <>
          <span className="ui-loading__dot" />
          <span className="ui-loading__dot" />
          <span className="ui-loading__dot" />
        </>
      ) : (
        <span className="ui-loading__spinner" />
      )}
    </span>
  );
});
