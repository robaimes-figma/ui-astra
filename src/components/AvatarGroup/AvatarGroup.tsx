import { forwardRef, Children, type HTMLAttributes, type ReactNode } from "react";
import "./avatarGroup.css";
import type { AvatarSize } from "../Avatar";

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Avatar elements to stack. */
  children?: ReactNode;
  /** Size applied to overlap spacing — Figma `Size`. @default "sm" */
  size?: AvatarSize;
  /** Cap the number shown; the rest collapse into a "+N" chip — Figma `Items`. */
  max?: number;
  /** Optional caption — Figma `Label` + `Label description`. */
  label?: ReactNode;
  /** Stack direction / caption side — Figma `Side`. @default "left" */
  side?: "left" | "right";
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Avatar group ("Avatar group"). Overlapping stack of avatars. */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  { children, size = "sm", max, label, side = "left", className, ...rest },
  ref,
) {
  const items = Children.toArray(children);
  const shown = max != null ? items.slice(0, max) : items;
  const overflow = max != null ? items.length - max : 0;
  return (
    <div ref={ref} className={cx("ui-avatar-group", `ui-avatar-group--${size}`, side === "right" && "ui-avatar-group--right", className)} {...rest}>
      <div className="ui-avatar-group__stack">
        {shown.map((child, i) => (
          <span className="ui-avatar-group__item" key={i}>
            {child}
          </span>
        ))}
        {overflow > 0 && <span className="ui-avatar-group__more">+{overflow}</span>}
      </div>
      {label != null && <span className="ui-avatar-group__label">{label}</span>}
    </div>
  );
});
