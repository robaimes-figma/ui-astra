import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import "./navbar.css";

export type NavBarDevice = "desktop" | "tablet" | "mobile";
export type NavBarType = "square" | "rounded";

export interface NavBarProps extends HTMLAttributes<HTMLElement> {
  /** Brand / logo slot. */
  brand?: ReactNode;
  /** Center navigation items. */
  items?: ReactNode;
  /** Right-aligned actions. */
  actions?: ReactNode;
  /** Layout target — Figma `Device`. @default "desktop" */
  device?: NavBarDevice;
  /** Corner style — Figma `Type`. @default "square" */
  type?: NavBarType;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Nav-bar ("Nav-bar"). App navigation bar with brand / items / actions. */
export const NavBar = forwardRef<HTMLElement, NavBarProps>(function NavBar(
  { brand, items, actions, device = "desktop", type = "square", className, children, ...rest },
  ref,
) {
  return (
    <nav ref={ref} className={cx("ui-navbar", `ui-navbar--${device}`, `ui-navbar--${type}`, className)} {...rest}>
      {brand != null && <div className="ui-navbar__brand">{brand}</div>}
      {items != null && <div className="ui-navbar__items">{items}</div>}
      {(actions != null || children != null) && <div className="ui-navbar__actions">{actions ?? children}</div>}
    </nav>
  );
});
