"use client";

import { useState } from "react";
import { Accordion } from "@/components/ui/accordion";
import { faqs } from "@/lib/data/misc";
import { cn } from "@/lib/utils";

const categories = ["Semua", "Umum", "Pendaftaran", "Asrama", "Biaya"] as const;

/** FAQ list filterable by category. */
export function FaqExplorer() {
  const [active, setActive] = useState<string>("Semua");
  const filtered =
    active === "Semua" ? faqs : faqs.filter((f) => f.category === active);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter kategori FAQ"
        className="flex flex-wrap justify-center gap-2"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={active === cat}
            onClick={() => setActive(cat)}
            className={cn(
              "cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300",
              active === cat
                ? "bg-primary-800 text-white shadow-card"
                : "border border-line bg-white text-slate-blue hover:border-primary-300 hover:text-primary-800"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-3xl">
        <Accordion
          key={active}
          items={filtered.map((f) => ({ title: f.question, content: f.answer }))}
        />
      </div>
    </div>
  );
}
