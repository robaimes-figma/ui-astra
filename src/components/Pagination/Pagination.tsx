import { forwardRef, type HTMLAttributes } from "react";
import "./pagination.css";
import { Icon } from "../../icons";

export type PaginationSize = "sm" | "md" | "lg";
export type PaginationStyle = "flat" | "gradient";

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** Total number of pages. */
  count: number;
  /** Active page (1-based). */
  page: number;
  /** Called with the next page when a control is clicked. */
  onChange?: (page: number) => void;
  /** Size — Figma `Size` (Sm/Md/Lg). @default "sm" */
  size?: PaginationSize;
  /** Active-page fill style — Figma `Style`. @default "flat" */
  variant?: PaginationStyle;
  /** Max page buttons before truncating with an ellipsis. @default 7 */
  siblingCount?: number;
  /** Show the Previous/Next text labels. @default true */
  showLabels?: boolean;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");
const chevron: Record<PaginationSize, number> = { sm: 16, md: 20, lg: 24 };

function range(count: number, page: number, max: number): (number | "…")[] {
  if (count <= max) return Array.from({ length: count }, (_, i) => i + 1);
  const side = Math.max(1, Math.floor((max - 3) / 2));
  const left = Math.max(2, page - side);
  const right = Math.min(count - 1, page + side);
  const out: (number | "…")[] = [1];
  if (left > 2) out.push("…");
  for (let i = left; i <= right; i++) out.push(i);
  if (right < count - 1) out.push("…");
  out.push(count);
  return out;
}

/** UI Astra Pagination ("Pagination"). Prev/next + page numbers; active page uses the accent. */
export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  { count, page, onChange, size = "sm", variant = "flat", siblingCount = 7, showLabels = true, className, ...rest },
  ref,
) {
  const go = (p: number) => p >= 1 && p <= count && p !== page && onChange?.(p);
  const pages = range(count, page, siblingCount);
  return (
    <nav ref={ref} className={cx("ui-pagination", `ui-pagination--${size}`, `ui-pagination--${variant}`, className)} aria-label="Pagination" {...rest}>
      <button type="button" className="ui-pagination__nav" disabled={page <= 1} onClick={() => go(page - 1)}>
        <Icon name="chevron-left" size={chevron[size]} />
        {showLabels && <span>Previous</span>}
      </button>
      <span className="ui-pagination__pages">
        {pages.map((p, i) =>
          p === "…" ? (
            <span key={`e${i}`} className="ui-pagination__ellipsis">…</span>
          ) : (
            <button
              key={p}
              type="button"
              className={cx("ui-pagination__page", p === page && "ui-pagination__page--active")}
              aria-current={p === page ? "page" : undefined}
              onClick={() => go(p)}
            >
              {p}
            </button>
          ),
        )}
      </span>
      <button type="button" className="ui-pagination__nav" disabled={page >= count} onClick={() => go(page + 1)}>
        {showLabels && <span>Next</span>}
        <Icon name="chevron-right" size={chevron[size]} />
      </button>
    </nav>
  );
});
