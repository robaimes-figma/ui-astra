import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import "./command.css";

export interface CommandItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Item label. */
  children?: ReactNode;
  /** Leading icon. */
  icon?: ReactNode;
  /** Trailing shortcut/hint (e.g. "⌘K"). */
  shortcut?: ReactNode;
  /** Highlighted/hover state — Figma `State=Hover`. */
  active?: boolean;
  disabled?: boolean;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Command item ("Command Items"). A row in a command palette / menu. */
export const CommandItem = forwardRef<HTMLDivElement, CommandItemProps>(function CommandItem(
  { children, icon, shortcut, active = false, disabled = false, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role="option"
      aria-selected={active}
      aria-disabled={disabled}
      className={cx("ui-command-item", active && "ui-command-item--active", disabled && "ui-command-item--disabled", className)}
      {...rest}
    >
      {icon != null && <span className="ui-command-item__icon">{icon}</span>}
      <span className="ui-command-item__label">{children}</span>
      {shortcut != null && <span className="ui-command-item__shortcut">{shortcut}</span>}
    </div>
  );
});

export interface CommandProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

/** Container for a list of `<CommandItem>`s. */
export const Command = forwardRef<HTMLDivElement, CommandProps>(function Command(
  { children, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} role="listbox" className={cx("ui-command", className)} {...rest}>
      {children}
    </div>
  );
});
