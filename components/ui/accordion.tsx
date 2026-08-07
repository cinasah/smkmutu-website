"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface AccordionEntry {
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionEntry[];
  className?: string;
  /** Index opened by default; -1 = all closed. */
  defaultOpen?: number;
}

export function Accordion({ items, className, defaultOpen = 0 }: AccordionProps) {
  const [open, setOpen] = useState<number>(defaultOpen);
  const baseId = useId();

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const headerId = `${baseId}-h-${i}`;
        const panelId = `${baseId}-p-${i}`;
        return (
          <div
            key={item.title}
            className={cn(
              "overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300",
              isOpen
                ? "border-primary-800/18 shadow-[0_18px_34px_-22px_rgba(16,26,69,0.35)]"
                : "border-line hover:border-primary-800/18"
            )}
          >
            <h3>
              <button
                id={headerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
              >
                <span className="text-[15px] font-bold text-primary-800 sm:text-base">
                  {item.title}
                </span>
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full bg-mist text-primary-900 transition-[transform,background-color,color] duration-300",
                    isOpen && "rotate-180 bg-primary-800 text-white"
                  )}
                >
                  <ChevronDown className="size-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              className={cn(
                "grid transition-all duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-[1.65] text-slate-blue sm:px-6 sm:text-[15px]">
                  {item.content}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
