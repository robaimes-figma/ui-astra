import { forwardRef, Children, Fragment, type HTMLAttributes, type ReactNode } from "react";
import "./breadcrumb.css";
import { Icon } from "../../icons";

export type BreadcrumbItemState = "default" | "hover" | "disable";
export type BreadcrumbIconPlacement = "none" | "left" | "right" | "both" | "icon-only";

export interface BreadcrumbItemProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Item text — Figma `Breadcrumb label`. */
  children?: ReactNode;
  /** Clickable link vs. current page — Figma `Link` (False = current page). */
  link?: boolean;
  /** Icon layout — Figma `Icon placement`. */
  iconPlacement?: BreadcrumbIconPlacement;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  /** Force a visual state — Figma `State`. */
  state?: BreadcrumbItemState;
  href?: string;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Breadcrumb Item ("Breadcrumb item"). */
export const BreadcrumbItem = forwardRef<HTMLAnchorElement, BreadcrumbItemProps>(function BreadcrumbItem(
  { children, link = true, iconPlacement = "none", leftIcon, rightIcon, state, href, className, ...rest },
  ref,
) {
  const showLeft = leftIcon && (iconPlacement === "left" || iconPlacement === "both" || iconPlacement === "icon-only");
  const showRight = rightIcon && (iconPlacement === "right" || iconPlacement === "both");
  const iconOnly = iconPlacement === "icon-only";
  const cls = cx("ui-crumb", !link && "ui-crumb--current", state === "disable" && "ui-crumb--disabled", className);
  const content = (
    <>
      {showLeft && <span className="ui-crumb__icon">{leftIcon}</span>}
      {!iconOnly && children != null && <span className="ui-crumb__label">{children}</span>}
      {showRight && <span className="ui-crumb__icon">{rightIcon}</span>}
    </>
  );
  return link ? (
    <a ref={ref} href={href} className={cls} data-state={state} {...rest}>
      {content}
    </a>
  ) : (
    <span className={cls} aria-current="page" {...rest}>
      {content}
    </span>
  );
});

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** Breadcrumb items (usually `<BreadcrumbItem>`). */
  children?: ReactNode;
  /** Separator between items. @default a chevron-right icon */
  separator?: ReactNode;
}

/** UI Astra Breadcrumb ("Breadcrumb"). Inserts separators between items. */
export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(function Breadcrumb(
  { children, separator, className, ...rest },
  ref,
) {
  const items = Children.toArray(children);
  const sep = separator ?? <Icon name="chevron-right" size={16} />;
  return (
    <nav ref={ref} className={cx("ui-breadcrumb", className)} aria-label="Breadcrumb" {...rest}>
      {items.map((item, i) => (
        <Fragment key={i}>
          {item}
          {i < items.length - 1 && <span className="ui-breadcrumb__sep" aria-hidden>{sep}</span>}
        </Fragment>
      ))}
    </nav>
  );
});
