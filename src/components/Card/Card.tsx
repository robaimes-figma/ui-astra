import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import "./card.css";

export type CardSize = "sm" | "md";

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Media (image/illustration) rendered above the body — Figma media slot. */
  media?: ReactNode;
  /** Heading. */
  title?: ReactNode;
  /** Body copy — Figma `Description`. */
  description?: ReactNode;
  /** Footer content (actions, price, rating…). */
  footer?: ReactNode;
  /** Main content (overrides title/description composition when provided). */
  children?: ReactNode;
  /** Size — Figma `Size` (Card-v2 Sm/Md). @default "md" */
  size?: CardSize;
  /** Elevate with a shadow. @default true */
  elevated?: boolean;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra Card ("Card-v1" / "Card-v2"). Content container with optional media/footer. */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { media, title, description, footer, children, size = "md", elevated = true, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx("ui-card", `ui-card--${size}`, elevated && "ui-card--elevated", className)} {...rest}>
      {media != null && <div className="ui-card__media">{media}</div>}
      <div className="ui-card__body">
        {children ?? (
          <>
            {title != null && <div className="ui-card__title">{title}</div>}
            {description != null && <div className="ui-card__desc">{description}</div>}
          </>
        )}
      </div>
      {footer != null && <div className="ui-card__footer">{footer}</div>}
    </div>
  );
});
