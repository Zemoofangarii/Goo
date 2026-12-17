"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";

export type Option = { value: string; label: string; search?: string };

/**
 * Styled, searchable dropdown (replaces the native <select>).
 * Fully keyboard accessible: ↑ ↓ Enter Esc, type to filter.
 */
export function CustomSelect({
  options, value, onChange, placeholder, searchPlaceholder, emptyText, required, id, disabled, allowCustom, customLabel,
}: {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  searchPlaceholder?: string;
  emptyText?: string;
  required?: boolean;
  id?: string;
  disabled?: boolean;
  /** let the user type a value that is not in the list */
  allowCustom?: boolean;
  customLabel?: (q: string) => string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    const list = s ? options.filter((o) => (o.search ?? o.label).toLowerCase().includes(s) || o.label.toLowerCase().includes(s)) : options;
    const typed = q.trim();
    const exact = options.some((o) => o.label.toLowerCase() === s || o.value.toLowerCase() === s);
    return allowCustom && typed && !exact
      ? [...list, { value: typed, label: customLabel ? customLabel(typed) : typed } as Option]
      : list;
  }, [options, q, allowCustom, customLabel]);

  const selected: Option | undefined = options.find((o) => o.value === value) ?? (value ? { value, label: value } : undefined);

  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [open]);

  useEffect(() => {
    listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function openMenu() {
    setQ("");
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  }
  function pick(o: Option) {
    onChange(o.value);
    setOpen(false);
  }
  function onKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(i + 1, filtered.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); if (filtered[active]) pick(filtered[active]); }
  }

  return (
    <div ref={root} className="relative" onKeyDown={onKey}>
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : openMenu())}
        className={`field flex items-center disabled:cursor-not-allowed disabled:opacity-50 justify-between gap-3 text-start ${open ? "!border-accent" : ""}`}
      >
        <span className={selected ? "" : "text-muted"}>{selected?.label ?? placeholder}</span>
        <ChevronDown className={`size-4 shrink-0 text-muted transition ${open ? "rotate-180" : ""}`} />
      </button>
      {/* native validation hook for `required` */}
      {required && <input tabIndex={-1} aria-hidden value={value} required onChange={() => {}} className="pointer-events-none absolute inset-x-0 bottom-0 h-0 opacity-0" />}

      {open && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-line bg-surface shadow-[var(--shadow)]">
          <div className="flex items-center gap-2 border-b border-line px-3">
            <Search className="size-4 text-muted" />
            <input
              autoFocus
              value={q}
              onChange={(e) => { setQ(e.target.value); setActive(0); }}
              placeholder={searchPlaceholder}
              className="h-11 w-full bg-transparent text-sm outline-none"
            />
          </div>
          <ul ref={listRef} role="listbox" className="max-h-64 overflow-y-auto p-1.5">
            {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">{emptyText}</li>}
            {filtered.map((o, i) => (
              <li
                key={o.value}
                role="option"
                aria-selected={o.value === value}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(o)}
                className={`flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm ${i === active ? "bg-surface-2" : ""} ${o.value === value ? "font-semibold text-accent" : ""}`}
              >
                {o.label}
                {o.value === value && <Check className="size-4" />}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
