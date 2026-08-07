"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Tab {
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  className?: string;
}

/** Accessible tabs with roving focus and arrow-key navigation. */
export function Tabs({ tabs, className }: TabsProps) {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const dir =
      e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label="Pilihan tab"
        onKeyDown={onKeyDown}
        className="inline-flex max-w-full flex-wrap gap-1.5 rounded-full bg-mist p-1.5"
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            id={`${baseId}-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`${baseId}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "cursor-pointer rounded-full px-5 py-2.5 text-sm font-bold transition-[background-color,color,box-shadow] duration-200",
              active === i
                ? "bg-primary-800 text-white"
                : "text-slate-blue hover:bg-white hover:text-primary-800 hover:shadow-[0_1px_2px_rgba(16,26,69,0.1)]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.label}
          id={`${baseId}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${i}`}
          hidden={active !== i}
          className="mt-8 focus:outline-none"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
