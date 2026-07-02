import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import "./tabs.css";

export type TabsSize = "sm" | "md" | "lg";
/** Figma `Type` v1–v7 style variants. */
export type TabsVariant = "v1" | "v2" | "v3" | "v4" | "v5" | "v6" | "v7";

export interface TabProps extends Omit<HTMLAttributes<HTMLButtonElement>, "children"> {
  /** Tab label. */
  children?: ReactNode;
  /** Whether this tab is selected. */
  active?: boolean;
  /** Leading icon — Figma `Icon value`. */
  icon?: ReactNode;
  /** Trailing tag/badge — Figma `Tag`. */
  tag?: ReactNode;
  disabled?: boolean;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** A single tab — child of `<Tabs>`. */
export const Tab = forwardRef<HTMLButtonElement, TabProps>(function Tab(
  { children, active = false, icon, tag, disabled, className, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      aria-selected={active}
      disabled={disabled}
      className={cx("ui-tab", active && "ui-tab--active", className)}
      {...rest}
    >
      {icon != null && <span className="ui-tab__icon">{icon}</span>}
      {children != null && <span className="ui-tab__label">{children}</span>}
      {tag != null && <span className="ui-tab__tag">{tag}</span>}
    </button>
  );
});

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  /** Size — Figma `Size` (sm/md/lg). @default "lg" */
  size?: TabsSize;
  /** Style — Figma `Type`. @default "v1" */
  variant?: TabsVariant;
}

/** UI Astra Tabs ("Tabs"). Row of tabs with an active underline indicator. */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { children, size = "lg", variant = "v1", className, ...rest },
  ref,
) {
  return (
    <div ref={ref} role="tablist" className={cx("ui-tabs", `ui-tabs--${size}`, `ui-tabs--${variant}`, className)} {...rest}>
      {children}
    </div>
  );
});
