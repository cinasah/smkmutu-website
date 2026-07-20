"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Menu,
  Search,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Logo } from "@/components/layout/logo";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { useLockBody } from "@/hooks/use-lock-body";
import { useScrolled } from "@/hooks/use-scrolled";
import { getIcon } from "@/lib/icon-map";
import { navigation, searchIndex } from "@/lib/data/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const scrolled = useScrolled(24);
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useLockBody(mobileOpen);

  // Close overlays on route change
  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
    setLangOpen(false);
  }, [pathname]);

  // Close mega menu with Escape / outside click
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setLangOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onClick);
    };
  }, []);

  const solid = scrolled || openMenu !== null || mobileOpen;

  return (
    <header ref={navRef} className="fixed inset-x-0 top-0 z-50">
      <AnnouncementBar />

      <div
        className={cn(
          "transition-all duration-500",
          solid ? "glass shadow-soft" : "bg-transparent"
        )}
      >
        <nav
          aria-label="Navigasi utama"
          className="container-site flex h-19 items-center justify-between gap-4"
        >
          <Logo dark={!solid} />

          {/* Desktop menu */}
          <ul className="hidden items-center gap-1 xl:flex">
            {navigation.map((item, i) => {
              const isOpen = openMenu === i;
              const active =
                item.href === pathname ||
                item.columns?.some((c) =>
                  c.links.some((l) => l.href === pathname)
                );
              const itemClasses = cn(
                "flex cursor-pointer items-center gap-1 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-300",
                solid
                  ? "text-ink hover:bg-primary-50 hover:text-primary-900"
                  : "text-white/90 hover:bg-white/10 hover:text-white",
                active && (solid ? "text-primary-800" : "text-gold-300")
              );

              return (
                <li
                  key={item.label}
                  onMouseEnter={() => item.columns && setOpenMenu(i)}
                  onMouseLeave={() => item.columns && setOpenMenu(null)}
                >
                  {item.columns ? (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => setOpenMenu(isOpen ? null : i)}
                      className={itemClasses}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "size-3.5 transition-transform duration-300",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <Link href={item.href!} className={itemClasses}>
                      {item.label}
                    </Link>
                  )}

                  {/* Mega menu panel */}
                  {item.columns && (
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="absolute inset-x-0 top-full pt-2"
                        >
                          <div className="container-site">
                            <div className="glass overflow-hidden rounded-3xl shadow-lift">
                              <div className="grid gap-8 p-8 lg:grid-cols-[1fr_1fr_320px]">
                                {item.columns.map((col) => (
                                  <div key={col.title}>
                                    <p className="eyebrow mb-4 text-[11px] text-gold-600">
                                      {col.title}
                                    </p>
                                    <ul className="space-y-1">
                                      {col.links.map((link) => {
                                        const Icon = link.icon
                                          ? getIcon(link.icon)
                                          : null;
                                        return (
                                          <li key={link.href}>
                                            <Link
                                              href={link.href}
                                              className="group flex items-start gap-3 rounded-2xl p-3 transition-colors duration-200 hover:bg-primary-50"
                                            >
                                              {Icon && (
                                                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-primary-100 text-primary-800 transition-colors duration-200 group-hover:bg-primary-800 group-hover:text-white">
                                                  <Icon
                                                    className="size-4"
                                                    aria-hidden="true"
                                                  />
                                                </span>
                                              )}
                                              <span>
                                                <span className="block text-sm font-bold text-ink">
                                                  {link.label}
                                                </span>
                                                {link.description && (
                                                  <span className="mt-0.5 block text-xs leading-relaxed text-slate-blue">
                                                    {link.description}
                                                  </span>
                                                )}
                                              </span>
                                            </Link>
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  </div>
                                ))}

                                {item.featured && (
                                  <Link
                                    href={item.featured.href}
                                    className="group relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-primary-900 p-6 text-white transition-transform duration-300 hover:-translate-y-1"
                                  >
                                    <div
                                      aria-hidden="true"
                                      className="absolute inset-0 bg-linear-to-br from-primary-800 to-primary-950"
                                    />
                                    <div
                                      aria-hidden="true"
                                      className="absolute -top-10 -right-10 size-40 rounded-full bg-gold-400/20 blur-2xl"
                                    />
                                    <div className="relative">
                                      <p className="text-base font-bold">
                                        {item.featured.title}
                                      </p>
                                      <p className="mt-2 text-sm leading-relaxed text-primary-100/80">
                                        {item.featured.description}
                                      </p>
                                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-gold-400">
                                        {item.featured.cta}
                                        <ArrowRight
                                          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                                          aria-hidden="true"
                                        />
                                      </span>
                                    </div>
                                  </Link>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari halaman"
              className={cn(
                "grid size-10 cursor-pointer place-items-center rounded-full transition-colors duration-300",
                solid
                  ? "text-ink hover:bg-primary-50"
                  : "text-white hover:bg-white/10"
              )}
            >
              <Search className="size-4.5" aria-hidden="true" />
            </button>

            {/* Language switch */}
            <div className="relative hidden md:block">
              <button
                type="button"
                aria-expanded={langOpen}
                aria-haspopup="true"
                onClick={() => setLangOpen((v) => !v)}
                className={cn(
                  "flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors duration-300",
                  solid
                    ? "text-ink hover:bg-primary-50"
                    : "text-white hover:bg-white/10"
                )}
              >
                <Globe className="size-4" aria-hidden="true" />
                ID
                <ChevronDown
                  className={cn(
                    "size-3 transition-transform",
                    langOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="glass absolute right-0 top-full mt-2 w-52 rounded-2xl p-2 shadow-lift"
                  >
                    <p
                      className="flex w-full items-center justify-between rounded-xl bg-primary-50 px-3 py-2.5 text-sm font-bold text-primary-900"
                      aria-current="true"
                    >
                      Bahasa Indonesia
                      <span className="text-gold-600">✓</span>
                    </p>
                    <p className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-semibold text-slate-blue/70">
                      English
                      <span className="rounded-full bg-gold-100 px-2 py-0.5 text-[10px] font-bold text-gold-800">
                        SEGERA
                      </span>
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="hidden sm:block">
              <Button href="/admissions" variant="gold" size="sm">
                Pendaftaran
              </Button>
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              className={cn(
                "grid size-10 cursor-pointer place-items-center rounded-full transition-colors duration-300 xl:hidden",
                solid
                  ? "text-ink hover:bg-primary-50"
                  : "text-white hover:bg-white/10"
              )}
            >
              {mobileOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="glass overflow-hidden shadow-lift xl:hidden"
          >
            <nav
              aria-label="Navigasi seluler"
              className="container-site max-h-[calc(100dvh-8rem)] overflow-y-auto py-6"
            >
              <ul className="space-y-1">
                {navigation.map((item) => (
                  <MobileItem key={item.label} item={item} />
                ))}
              </ul>
              <div className="mt-6 border-t border-line pt-6">
                <Button href="/admissions" variant="gold" className="w-full">
                  Pendaftaran Siswa Baru
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search modal */}
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}

function MobileItem({
  item,
}: {
  item: (typeof navigation)[number];
}) {
  const [open, setOpen] = useState(false);

  if (!item.columns) {
    return (
      <li>
        <Link
          href={item.href!}
          className="block rounded-2xl px-4 py-3.5 text-[15px] font-bold text-ink transition-colors hover:bg-primary-50"
        >
          {item.label}
        </Link>
      </li>
    );
  }

  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full cursor-pointer items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-bold text-ink transition-colors hover:bg-primary-50"
      >
        {item.label}
        <ChevronDown
          className={cn("size-4 transition-transform duration-300", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden pl-4"
          >
            {item.columns.flatMap((col) => col.links).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-blue transition-colors hover:bg-primary-50 hover:text-primary-900"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const results = query.trim()
    ? searchIndex.filter((p) =>
        `${p.label} ${p.description ?? ""}`
          .toLowerCase()
          .includes(query.trim().toLowerCase())
      )
    : searchIndex.slice(0, 6);

  return (
    <Modal open={open} onClose={onClose} title="Cari di situs ini">
      <div className="relative">
        <Search
          className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-blue"
          aria-hidden="true"
        />
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ketik: ppdb, beasiswa, asrama…"
          aria-label="Kata kunci pencarian"
          className="w-full rounded-2xl border border-line bg-mist py-3.5 pr-4 pl-11 text-sm focus:border-primary-800 focus:outline-none focus:ring-4 focus:ring-primary-100"
        />
      </div>
      <ul className="mt-4 max-h-72 space-y-1 overflow-y-auto" aria-live="polite">
        {results.length === 0 && (
          <li className="px-4 py-6 text-center text-sm text-slate-blue">
            Tidak ada hasil untuk “{query}”.
          </li>
        )}
        {results.map((r) => (
          <li key={r.href}>
            <Link
              href={r.href}
              onClick={onClose}
              className="group flex items-center justify-between rounded-2xl px-4 py-3 transition-colors hover:bg-primary-50"
            >
              <span>
                <span className="block text-sm font-bold text-ink">{r.label}</span>
                {r.description && (
                  <span className="block text-xs text-slate-blue">
                    {r.description}
                  </span>
                )}
              </span>
              <ArrowRight
                className="size-4 text-primary-300 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary-800"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </Modal>
  );
}
