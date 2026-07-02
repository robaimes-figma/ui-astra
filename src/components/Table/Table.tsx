import { forwardRef, type HTMLAttributes, type TdHTMLAttributes, type ThHTMLAttributes, type ReactNode } from "react";
import "./table.css";
import { Icon } from "../../icons";

export type TableSize = "sm" | "md" | "lg";
export type SortDirection = "asc" | "desc" | "none";

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

export interface TableProps extends HTMLAttributes<HTMLTableElement> {
  /** Row density — Figma `Size` (sm/md/lg). @default "md" */
  size?: TableSize;
}
/** UI Astra Table ("Table columns" / "Table items"). Styled table primitive. */
export const Table = forwardRef<HTMLTableElement, TableProps>(function Table({ size = "md", className, children, ...rest }, ref) {
  return (
    <table ref={ref} className={cx("ui-table", `ui-table--${size}`, className)} {...rest}>
      {children}
    </table>
  );
});

export const TableHead = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(function TableHead({ className, ...rest }, ref) {
  return <thead ref={ref} className={cx("ui-table__head", className)} {...rest} />;
});
export const TableBody = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(function TableBody(props, ref) {
  return <tbody ref={ref} {...props} />;
});
export const TableRow = forwardRef<HTMLTableRowElement, HTMLAttributes<HTMLTableRowElement>>(function TableRow({ className, ...rest }, ref) {
  return <tr ref={ref} className={cx("ui-table__row", className)} {...rest} />;
});
export const TableCell = forwardRef<HTMLTableCellElement, TdHTMLAttributes<HTMLTableCellElement>>(function TableCell({ className, ...rest }, ref) {
  return <td ref={ref} className={cx("ui-table__cell", className)} {...rest} />;
});

export interface ColumnTitleProps extends Omit<ThHTMLAttributes<HTMLTableCellElement>, "onClick"> {
  children?: ReactNode;
  /** Sort indicator — Figma `Variations` (Sorting up/down/No sorting). */
  sort?: SortDirection;
  /** Called when the header is clicked (sortable). */
  onSort?: () => void;
}
/** UI Astra Column title ("Column title"). Sortable table header cell. */
export const ColumnTitle = forwardRef<HTMLTableCellElement, ColumnTitleProps>(function ColumnTitle(
  { children, sort, onSort, className, ...rest },
  ref,
) {
  return (
    <th ref={ref} className={cx("ui-table__col", onSort && "ui-table__col--sortable", className)} aria-sort={sort === "asc" ? "ascending" : sort === "desc" ? "descending" : undefined} {...rest}>
      <button type="button" className="ui-table__colbtn" onClick={onSort} disabled={!onSort}>
        <span>{children}</span>
        {sort && sort !== "none" && <Icon name={sort === "asc" ? "chevron-up" : "chevron-down"} size={16} />}
      </button>
    </th>
  );
});
