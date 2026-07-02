import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import "./avatar.css";
import { Status, type StatusState } from "../Status";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
export type AvatarType = "initials" | "image";

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Size — Figma `Size` (xs–xxl). @default "sm" */
  size?: AvatarSize;
  /** Content type — Figma `Type`. @default "initials" */
  type?: AvatarType;
  /** Initials shown when `type="initials"` — Figma `Initials`. */
  initials?: string;
  /** Image source when `type="image"`. */
  src?: string;
  /** Alt text for the image. */
  alt?: string;
  /** Custom icon content (overrides initials/image). */
  icon?: ReactNode;
  /** Outer ring — Figma `Border`. */
  border?: boolean;
  /** Rounded-square instead of circle — Figma `Square`. */
  square?: boolean;
  /** Story ring — Figma `Story`. */
  story?: boolean;
  /** Show a presence badge — Figma `Status`. */
  status?: boolean;
  /** Which status to show when `status` is set. @default "online" */
  statusState?: StatusState;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");
const badgeSize: Record<AvatarSize, "xs" | "sm" | "md" | "xl"> = {
  xs: "xs", sm: "xs", md: "sm", lg: "sm", xl: "md", xxl: "md",
};

/** UI Astra Avatar ("Avatar"). Initials or image, with border/square/story/status. */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { size = "sm", type = "initials", initials = "CX", src, alt = "", icon, border = false, square = false, story = false, status = false, statusState = "online", className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx("ui-avatar", `ui-avatar--${size}`, square && "ui-avatar--square", border && "ui-avatar--border", story && "ui-avatar--story", className)}
      {...rest}
    >
      <span className="ui-avatar__inner">
        {icon != null ? (
          <span className="ui-avatar__icon">{icon}</span>
        ) : type === "image" && src ? (
          <img className="ui-avatar__img" src={src} alt={alt} />
        ) : (
          <span className="ui-avatar__initials">{initials}</span>
        )}
      </span>
      {status && (
        <span className="ui-avatar__status">
          <Status size={badgeSize[size]} state={statusState} border />
        </span>
      )}
    </span>
  );
});
