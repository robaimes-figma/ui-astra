import { forwardRef, useState, type HTMLAttributes } from "react";
import "./calendar.css";
import { Icon } from "../../icons";

export type DayStatus = "default" | "hover" | "selected" | "focused" | "disabled";

export interface DayProps extends Omit<HTMLAttributes<HTMLButtonElement>, "children"> {
  /** Day number — Figma `Day`. */
  day: number | string;
  /** Visual state — Figma `Status`. */
  status?: DayStatus;
  outside?: boolean;
}

const cx = (...p: Array<string | false | undefined>) => p.filter(Boolean).join(" ");

/** UI Astra calendar day cell ("Days"). */
export const Day = forwardRef<HTMLButtonElement, DayProps>(function Day(
  { day, status = "default", outside = false, className, ...rest },
  ref,
) {
  return (
    <button
      type="button"
      ref={ref}
      className={cx("ui-day", `ui-day--${status}`, outside && "ui-day--outside", className)}
      disabled={status === "disabled"}
      aria-pressed={status === "selected"}
      {...rest}
    >
      {day}
    </button>
  );
});

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export interface CalendarProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Selected date. */
  value?: Date;
  /** Uncontrolled initial selected date. */
  defaultValue?: Date;
  onChange?: (date: Date) => void;
  /** Month to display initially (defaults to today or the selected value). */
  defaultMonth?: Date;
}

/** UI Astra Calendar ("Calendar"). Month grid with selectable days. */
export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(function Calendar(
  { value, defaultValue, onChange, defaultMonth, className, ...rest },
  ref,
) {
  const [selected, setSelected] = useState<Date | undefined>(defaultValue);
  const active = value ?? selected;
  const [view, setView] = useState<Date>(() => {
    const base = defaultMonth ?? value ?? defaultValue ?? new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Monday-first
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const pick = (d: number) => {
    const date = new Date(year, month, d);
    if (value === undefined) setSelected(date);
    onChange?.(date);
  };
  const isSameDay = (a: Date | undefined, d: number) =>
    a && a.getFullYear() === year && a.getMonth() === month && a.getDate() === d;

  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div ref={ref} className={cx("ui-calendar", className)} {...rest}>
      <div className="ui-calendar__header">
        <button type="button" className="ui-calendar__nav" aria-label="Previous month" onClick={() => setView(new Date(year, month - 1, 1))}>
          <Icon name="chevron-left" size={20} />
        </button>
        <span className="ui-calendar__title">{MONTHS[month]} {year}</span>
        <button type="button" className="ui-calendar__nav" aria-label="Next month" onClick={() => setView(new Date(year, month + 1, 1))}>
          <Icon name="chevron-right" size={20} />
        </button>
      </div>
      <div className="ui-calendar__weekdays">
        {WEEKDAYS.map((d) => <span key={d} className="ui-calendar__weekday">{d}</span>)}
      </div>
      <div className="ui-calendar__grid">
        {cells.map((d, i) =>
          d == null ? (
            <span key={`e${i}`} />
          ) : (
            <Day
              key={d}
              day={d}
              status={isSameDay(active, d) ? "selected" : (isSameDay(today, d) ? "focused" : "default")}
              onClick={() => pick(d)}
            />
          ),
        )}
      </div>
    </div>
  );
});
