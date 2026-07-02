import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import "./alert.css";
import { Icon, type IconName } from "../../icons";

export type AlertType = "default" | "success" | "error" | "warning";

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Semantic type — Figma `Type`. @default "default" */
  type?: AlertType;
  /** Heading — Figma `Title`. */
  title?: ReactNode;
  /** Body copy — Figma `Text Description`. */
  description?: ReactNode;
  /** Leading icon override — Figma `Main icon`. Defaults per type. */
  icon?: ReactNode;
  /** Show the dismiss control — Figma `Close icon`. */
  closable?: boolean;
  onClose?: () => void;
  /** Action buttons — Figma `Buttons`. */
  actions?: ReactNode;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");
const defaultIcon: Record<AlertType, IconName> = {
  default: "info", success: "check-circle", error: "close-circle" as IconName, warning: "info",
};

/** UI Astra Alert ("Info Alert"). Notification banner with icon, text, and optional actions. */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { type = "default", title, description, icon, closable = false, onClose, actions, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} role="alert" className={cx("ui-alert", `ui-alert--${type}`, className)} {...rest}>
      <span className="ui-alert__icon">
        {icon ?? <Icon name={defaultIcon[type] ?? "info"} size={20} />}
      </span>
      <div className="ui-alert__content">
        {title != null && <div className="ui-alert__title">{title}</div>}
        {description != null && <div className="ui-alert__desc">{description}</div>}
        {actions != null && <div className="ui-alert__actions">{actions}</div>}
      </div>
      {closable && (
        <button type="button" className="ui-alert__close" aria-label="Dismiss" onClick={onClose}>
          <Icon name="close" size={20} />
        </button>
      )}
    </div>
  );
});
