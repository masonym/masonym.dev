"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";

// what people type instead of the full name
const ALIASES = {
  "Arch Mage (Fire, Poison)": "fp f/p fire poison",
  "Arch Mage (Ice, Lightning)": "il i/l ice lightning",
  "Angelic Buster": "ab",
  "Battle Mage": "bam bm",
  "Beast Tamer": "bt",
  "Blaze Wizard": "bw",
  "Bow Master": "bowmaster bm",
  Buccaneer: "bucc",
  "Cannon Master": "cannoneer cs",
  "Dark Knight": "dk",
  "Dawn Warrior": "dw",
  "Demon Avenger": "da",
  "Demon Slayer": "ds",
  "Dual Blade": "db",
  Kinesis: "kine",
  Luminous: "lumi",
  Marksman: "mm",
  Mercedes: "merc",
  "Night Lord": "nl",
  "Night Walker": "nw",
  Pathfinder: "pf",
  Shadower: "shad",
  "Thunder Breaker": "tb",
  "Wild Hunter": "wh",
  "Wind Archer": "wa",
};

/** A class search box: type to filter, arrows and Enter to pick, Escape to close. */
export default function ClassPicker({ classes, value, onChange }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return classes;
    const hay = (c) => `${c} ${ALIASES[c] ?? ""}`.toLowerCase();
    const hits = classes.filter((c) => hay(c).includes(q));
    // names starting with the query first, then aliases and the middle of names
    const rank = (c) => (c.toLowerCase().startsWith(q) ? 0 : hay(c).split(" ").some((w) => w.startsWith(q)) ? 1 : 2);
    return hits.sort((a, b) => rank(a) - rank(b));
  }, [classes, query]);

  // close when clicking anywhere else
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !rootRef.current?.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const choose = (c) => {
    onChange(c);
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return setOpen(true);
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((a) => (a + step + matches.length) % Math.max(matches.length, 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (open && matches[active]) choose(matches[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
      setQuery("");
    }
  };

  return (
    <div ref={rootRef} className="relative w-64 max-w-full">
      <div className="flex items-center gap-1.5 rounded-md border border-primary-dim/50 bg-background px-2 py-1 focus-within:border-secondary">
        <Search className="w-4 h-4 shrink-0 text-primary-dim" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls="class-picker-list"
          aria-label="Class"
          value={open ? query : value}
          placeholder={value || "Search classes…"}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="min-w-0 flex-1 bg-transparent text-primary placeholder:text-primary-dim outline-none"
        />
        {value && !open ? (
          <button type="button" aria-label="Clear class" onClick={() => onChange("")} className="text-primary-dim hover:text-primary-bright">
            <X className="w-4 h-4" />
          </button>
        ) : (
          <ChevronDown className="w-4 h-4 shrink-0 text-primary-dim" />
        )}
      </div>
      {open && (
        <ul
          id="class-picker-list"
          ref={listRef}
          role="listbox"
          className="absolute z-20 mt-1 max-h-72 w-full overflow-y-auto rounded-md border border-primary-dim/50 bg-background py-1 shadow-lg"
        >
          {matches.length === 0 && <li className="px-3 py-1.5 text-sm text-primary-dim">No class matches</li>}
          {matches.map((c, i) => (
            <li
              key={c}
              role="option"
              aria-selected={c === value}
              // pointerdown, not click, so the input doesn't lose focus and close the list first
              onPointerDown={(e) => {
                e.preventDefault();
                choose(c);
              }}
              onPointerEnter={() => setActive(i)}
              className={`cursor-pointer px-3 py-1.5 text-sm ${i === active ? "bg-background-bright text-primary-bright" : "text-primary"} ${
                c === value ? "font-bold" : ""
              }`}
            >
              {c}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
