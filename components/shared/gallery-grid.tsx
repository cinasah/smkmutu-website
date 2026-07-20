"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { galleryCategories, galleryItems } from "@/lib/data/misc";
import { cn } from "@/lib/utils";

/** Filterable masonry-style gallery grid with animated transitions. */
export function GalleryGrid() {
  const [active, setActive] = useState<string>("Semua");
  const filtered =
    active === "Semua"
      ? galleryItems
      : galleryItems.filter((g) => g.category === active);

  return (
    <div>
      {/* Filter pills */}
      <div
        role="tablist"
        aria-label="Filter kategori galeri"
        className="flex flex-wrap justify-center gap-2"
      >
        {galleryCategories.map((cat) => (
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

      {/* Grid */}
      <motion.ul
        layout
        className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-4 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.li
              layout
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={cn(item.wide && "col-span-2")}
            >
              <figure className="group relative size-full overflow-hidden rounded-3xl shadow-soft">
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-108">
                  <PlaceholderImage spec={item.image} hideLabel />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-primary-950/85 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-sm font-bold text-white">{item.title}</p>
                  <p className="text-xs font-medium text-gold-300">
                    {item.category}
                  </p>
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
