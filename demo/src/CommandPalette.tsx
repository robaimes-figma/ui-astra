import { useMemo, useState, type ReactNode } from "react";
import { Command, CommandItem, Icon, Input } from "@uiastra/react";

export interface PaletteAction {
  id: string;
  label: string;
  hint?: string;
  icon?: ReactNode;
  onSelect?: () => void;
}

export function CommandPalette({
  actions,
  onClose,
}: {
  actions: PaletteAction[];
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const results = useMemo(
    () =>
      actions.filter((a) =>
        (a.label + " " + (a.hint ?? "")).toLowerCase().includes(query.toLowerCase()),
      ),
    [actions, query],
  );

  return (
    <div className="palette__backdrop" onClick={onClose}>
      <div
        className="palette"
        role="dialog"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="palette__search">
          <Input
            autoFocus
            size="lg"
            placeholder="Type a command or search…"
            leftIcon={<Icon name="search" size={18} />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && onClose()}
          />
        </div>
        <Command className="palette__list">
          {results.length === 0 && (
            <div className="palette__empty">No results for “{query}”.</div>
          )}
          {results.map((a) => (
            <CommandItem
              key={a.id}
              icon={a.icon}
              shortcut={a.hint}
              onClick={() => {
                a.onSelect?.();
                onClose();
              }}
            >
              {a.label}
            </CommandItem>
          ))}
        </Command>
      </div>
    </div>
  );
}
