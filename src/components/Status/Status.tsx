import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import "./status.css";

export type StatusState = "online" | "offline" | "away" | "dnd" | "verified";
export type StatusSize = "xs" | "sm" | "md" | "xl";

export interface StatusProps extends HTMLAttributes<HTMLSpanElement> {
  /** Status — Figma `State`. @default "online" */
  state?: StatusState;
  /** Size — Figma `Size` (xs/sm/md/Xl). @default "sm" */
  size?: StatusSize;
  /** White ring around the dot — Figma `Border`. */
  border?: boolean;
  /** Text label after the dot — Figma `Label` + `Status Label`. */
  label?: ReactNode;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Status ("Status"). Presence/verification indicator dot with optional label. */
export const Status = forwardRef<HTMLSpanElement, StatusProps>(function Status(
  { state = "online", size = "sm", border = false, label, className, ...rest },
  ref,
) {
  return (
    <span ref={ref} className={cx("ui-status", `ui-status--${size}`, className)} {...rest}>
      <span
        className={cx("ui-status__dot", `ui-status__dot--${state}`, border && "ui-status__dot--border")}
        role="img"
        aria-label={typeof label === "string" ? label : state}
      />
      {label != null && <span className="ui-status__label">{label}</span>}
    </span>
  );
});
