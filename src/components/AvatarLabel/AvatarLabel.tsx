import { forwardRef, type HTMLAttributes } from "react";
import "./avatarLabel.css";
import { Avatar, type AvatarSize, type AvatarType } from "../Avatar";
import type { StatusState } from "../Status";

export type AvatarLabelSize = "sm" | "md" | "lg" | "xl";

export interface AvatarLabelProps extends HTMLAttributes<HTMLDivElement> {
  /** Primary text — Figma `Name`. */
  name?: string;
  /** Secondary text — Figma `Subtitle`. Hidden unless provided. */
  subtitle?: string;
  /** Size — Figma `Size`. @default "sm" */
  size?: AvatarLabelSize;
  /** Avatar content type — Figma `Type`. */
  type?: AvatarType;
  initials?: string;
  src?: string;
  /** Stack avatar above the text — Figma `Vertical`. */
  vertical?: boolean;
  /** Rounded-square avatar — Figma `Square`. */
  square?: boolean;
  /** Story ring — Figma `Story`. */
  story?: boolean;
  /** Presence badge — Figma `Status`. */
  status?: boolean;
  statusState?: StatusState;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");
// Avatar & Label sizes map onto Avatar sizes
const avatarSize: Record<AvatarLabelSize, AvatarSize> = { sm: "md", md: "lg", lg: "xl", xl: "xxl" };

/** UI Astra Avatar & Label ("Avatar & Label"). Avatar with name + subtitle. */
export const AvatarLabel = forwardRef<HTMLDivElement, AvatarLabelProps>(function AvatarLabel(
  { name = "Adam Cox", subtitle, size = "sm", type = "initials", initials, src, vertical = false, square = false, story = false, status = false, statusState = "online", className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx("ui-avatar-label", vertical && "ui-avatar-label--vertical", className)} {...rest}>
      <Avatar size={avatarSize[size]} type={type} initials={initials} src={src} square={square} story={story} status={status} statusState={statusState} />
      <div className="ui-avatar-label__text">
        {name && <span className="ui-avatar-label__name">{name}</span>}
        {subtitle != null && <span className="ui-avatar-label__subtitle">{subtitle}</span>}
      </div>
    </div>
  );
});
