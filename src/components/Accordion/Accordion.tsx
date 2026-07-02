import { forwardRef, useEffect, useId, useState, type HTMLAttributes, type ReactNode } from "react";
import "./accordion.css";
import { Icon } from "../../icons";

export type AccordionSize = "sm" | "md" | "xl";

export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Header text — Figma `Title`. */
  title: ReactNode;
  /** Expanded content — Figma `Description`. */
  children?: ReactNode;
  /** Leading icon — Figma `Icon`. */
  icon?: ReactNode;
  /** Controlled open state — Figma `Active`. */
  open?: boolean;
  /** Uncontrolled initial open state. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Size — Figma `Size` (sm/md/xl). @default "sm" */
  size?: AccordionSize;
  /** Outline (border) instead of filled — Figma `Outline`. */
  outline?: boolean;
  disabled?: boolean;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Accordion ("Accordion"). Collapsible section. */
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(
  { title, children, icon, open, defaultOpen = false, onOpenChange, size = "sm", outline = false, disabled = false, className, ...rest },
  ref,
) {
  const [internal, setInternal] = useState(defaultOpen);
  const isOpen = open ?? internal;
  useEffect(() => { if (open !== undefined) setInternal(open); }, [open]);
  const bodyId = useId();
  const toggle = () => {
    if (disabled) return;
    const next = !isOpen;
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };
  return (
    <div ref={ref} className={cx("ui-accordion", `ui-accordion--${size}`, outline && "ui-accordion--outline", isOpen && "ui-accordion--open", disabled && "ui-accordion--disabled", className)} {...rest}>
      <button type="button" className="ui-accordion__header" aria-expanded={isOpen} aria-controls={bodyId} onClick={toggle} disabled={disabled}>
        {icon != null && <span className="ui-accordion__icon">{icon}</span>}
        <span className="ui-accordion__title">{title}</span>
        <span className={cx("ui-accordion__chevron", isOpen && "ui-accordion__chevron--open")}>
          <Icon name="chevron-down" size={20} />
        </span>
      </button>
      {isOpen && children != null && (
        <div id={bodyId} className="ui-accordion__body">{children}</div>
      )}
    </div>
  );
});
