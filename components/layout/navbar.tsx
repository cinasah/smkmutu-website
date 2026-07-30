"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/layout/logo";
import { Modal } from "@/components/ui/modal";
import { useLockBody } from "@/hooks/use-lock-body";
import { useScrolled } from "@/hooks/use-scrolled";
import { getIcon } from "@/lib/icon-map";
import { navigation, searchIndex } from "@/lib/data/navigation";
import { cn } from "@/lib/utils";

/**
 * Redesign beranda (30 Jul 2026) — rebuilt against
 * `_design_import/Home Masthead.dc.html`, dengan `Home.dc.html` sebagai
 * pemenang setiap konflik (lihat catatan per keputusan di bawah).
 *
 * Perubahan dari versi sebelumnya:
 *
 * - **Header konsisten navy**, bukan solid-putih. Ini "Empat Perubahan"
 *   klien #1 ("header konsolidasi jadi satu baris") ditambah efek transparan
 *   di atas hero beranda yang sekarang gelap lagi. Komentar lama di sini
 *   ("Navbar kini SELALU solid... teks putih di atas putih") persis
 *   menjelaskan KENAPA transparansi dibuang dulu: hero beranda sempat jadi
 *   kanvas putih. Sekarang hero beranda kembali jadi foto+gradien navy
 *   (lihat sections/home/hero.tsx), jadi header navy tembus pandang di atas
 *   hero, lalu memadat saat scroll, kembali aman secara kontras — dan
 *   berlaku di SEMUA halaman (bukan cuma beranda) supaya satu komponen
 *   header tidak berkelakuan dua macam tergantung rute.
 * - **AnnouncementBar dilepas** dari susunan header (bukan dihapus
 *   berkasnya) — itu tepat "satu baris" yang diminta klien. Baris
 *   pengumuman lama membuat header dua tingkat.
 * - **Ukuran nav dinaikkan** & label balik ke sentence-case ("Tentang",
 *   bukan "TENTANG" mono-tracked) — Home.dc.html menang atas
 *   Home Masthead.dc.html yang masih pakai gaya uppercase 11.5px lama.
 * - **Tombol "Daftar SPMB" jadi pil emas pucat berisian**, menggantikan
 *   tautan bergaris bawah "Pendaftaran" — Home.dc.html eksplisit memakai
 *   tombol berisian di header (departure disengaja dari design.md lama,
 *   lihat catatan di kepala design.md).
 * - **Hover mega menu**: box transparan-putih + shadow, item yang menu-nya
 *   sedang terbuka tetap menyala (bg putih/15 + teks champagne) — sama
 *   persis untuk keempat item (Tentang/Program/Layanan/Prestasi), sesuai
 *   instruksi "konsisten dengan Program". Home.dc.html sendiri hanya
 *   memberi "Program" dropdown; tiga lainnya cuma link biasa. Situs ini
 *   butuh keempatnya jadi dropdown (Tentang/Layanan tidak punya satu
 *   halaman tunggal untuk dituju — arsitektur informasinya lebih granular
 *   dari draft desain), jadi treatment hover Home Masthead.dc.html yang
 *   dipakai untuk STRUKTURnya, sementara gaya visualnya ikut Home.dc.html.
 * - **Search dipertahankan** (ikon + modal) meski tidak ada di kedua
 *   berkas desain — fitur ini sudah fungsional dan berguna; menghapusnya
 *   demi kecocokan piksel adalah kemunduran UX yang tidak diminta.
 * - **Language toggle TIDAK ditambahkan** — Home Masthead.dc.html
 *   punya tombol ID/EN, tapi situs ini tidak punya konten Inggris sama
 *   sekali (kontrol yang tidak bisa apa-apa). Konsisten dengan keputusan
 *   yang sudah didokumentasikan di versi sebelumnya berkas ini.
 */
export function Navbar() {
  const scrolled = useScrolled(24);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const menuBaseId = useId();

  useLockBody(mobileOpen);

  // Close overlays on route change — adjusted during render (React's
  // documented pattern for resetting state when a prop changes) instead of
  // an effect. See https://react.dev/learn/you-might-not-need-an-effect
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }

  // Close mega menu with Escape, outside click, or focus leaving the header
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onFocusOut = (e: FocusEvent) => {
      if (navRef.current && !navRef.current.contains(e.relatedTarget as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", onClick);
    navRef.current?.addEventListener("focusout", onFocusOut);
    const nav = navRef.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", onClick);
      nav?.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  const elevated = scrolled || openMenu !== null || mobileOpen || searchOpen;
  // Beranda: transparan di puncak (di atas foto hero), navy pekat begitu
  // scroll/menu terbuka. Halaman lain: navy pekat sepanjang waktu — tidak
  // ada hero gelap untuk ditembus, jadi transparansi tidak berguna di sana.
  const showSolidBg = !isHome || elevated;

  return (
    <header ref={navRef} className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-[background-color,box-shadow] duration-300",
          showSolidBg
            ? "border-b border-white/10 bg-navy-900/97 shadow-[0_18px_40px_-28px_rgba(16,26,69,0.9)]"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <nav
          aria-label="Navigasi utama"
          className="container-hp flex h-20 items-center gap-4 md:h-21"
        >
          <Logo dark />

          {/* Desktop menu */}
          <ul className="hidden items-center gap-1.5 xl:flex">
            {navigation.map((item, i) => {
              const isOpen = openMenu === i;
              const panelId = `${menuBaseId}-panel-${i}`;
              const active =
                item.href === pathname ||
                item.columns?.some((c) =>
                  c.links.some((l) => l.href === pathname)
                );
              const itemClasses = cn(
                "flex cursor-pointer items-center gap-1 rounded-xl px-4 py-2.5 text-[15.5px] font-semibold text-white transition-[background-color,color,box-shadow] duration-200",
                "hover:bg-white/13 hover:text-champagne hover:shadow-[0_14px_26px_-18px_rgba(0,0,0,0.85)]",
                (isOpen || active) && "bg-white/15 text-champagne"
              );

              return (
                <li key={item.label}>
                  {item.columns ? (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      aria-controls={panelId}
                      onClick={() => setOpenMenu(isOpen ? null : i)}
                      onMouseEnter={() => setOpenMenu(i)}
                      className={itemClasses}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "size-3.5 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href!}
                      onMouseEnter={() => setOpenMenu(null)}
                      className={itemClasses}
                    >
                      {item.label}
                    </Link>
                  )}

                  {/* Mega menu panel — selalu di atas kanvas putih, terlepas
                      dari warna header, supaya daftar tautan tetap kontras
                      tinggi dan konsisten di semua rute. */}
                  {item.columns && (
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="absolute inset-x-0 top-full pt-2"
                        >
                          <div className="container-hp">
                            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_34px_60px_-34px_rgba(16,26,69,0.4)]">
                              <div className="grid gap-8 p-8 lg:grid-cols-[1fr_1fr_300px]">
                                {item.columns.map((col) => (
                                  <div key={col.title}>
                                    <p className="eyebrow-hp mb-4 text-[11px] text-bronze">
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
                                              className="group flex items-start gap-3 rounded-xl p-3 transition-colors duration-200 hover:bg-mist"
                                            >
                                              {Icon && (
                                                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-navy-900/8 text-navy-900 transition-colors duration-200 group-hover:bg-navy-900 group-hover:text-white">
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
                                    className="group relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-navy-900 p-6 text-white transition-transform duration-300 hover:-translate-y-1"
                                  >
                                    <div className="relative">
                                      <p className="eyebrow-hp text-[11px] text-champagne">
                                        {item.featured.title}
                                      </p>
                                      <p className="mt-2 text-sm leading-relaxed text-white/80">
                                        {item.featured.description}
                                      </p>
                                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-champagne">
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
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari halaman"
              className="hidden size-10 cursor-pointer place-items-center rounded-full text-white transition-colors duration-200 hover:bg-white/10 sm:grid"
            >
              <Search className="size-4.5" aria-hidden="true" />
            </button>

            <Link
              href="/admissions"
              className="hidden shrink-0 rounded-full bg-champagne px-5 py-2.5 text-sm font-extrabold text-navy-900 transition-colors duration-150 hover:bg-white sm:inline-block"
            >
              Daftar SPMB
            </Link>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              className="grid size-10 cursor-pointer place-items-center rounded-full text-white transition-colors duration-200 hover:bg-white/10 xl:hidden"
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
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-b border-line bg-white shadow-lift xl:hidden"
          >
            <nav
              aria-label="Navigasi seluler"
              className="container-hp max-h-[calc(100dvh-8rem)] overflow-y-auto py-6"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
                className="mb-2 flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 text-[15px] font-bold text-ink transition-colors hover:bg-mist sm:hidden"
              >
                <Search className="size-4.5 text-slate-blue" aria-hidden="true" />
                Cari halaman
              </button>
              <ul className="space-y-1">
                {navigation.map((item) => (
                  <MobileItem key={item.label} item={item} />
                ))}
              </ul>
              <div className="mt-6 border-t border-line pt-6">
                <Link
                  href="/admissions"
                  className="inline-block rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-800"
                >
                  Daftar SPMB
                </Link>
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
          className="block rounded-xl px-4 py-3.5 text-[15px] font-bold text-ink transition-colors hover:bg-mist"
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
        className="flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-bold text-ink transition-colors hover:bg-mist"
      >
        {item.label}
        <ChevronDown
          className={cn("size-4 transition-transform duration-200", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>
      {/* Column titles + link descriptions preserved — previously flattened
          via columns.flatMap(), losing this same information on mobile. */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden pl-4"
          >
            {item.columns.map((col) => (
              <div key={col.title} className="pt-2 pb-3">
                <p className="eyebrow-hp px-4 pb-1.5 text-[10px] text-bronze">
                  {col.title}
                </p>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block px-4 py-2.5 text-sm font-semibold text-slate-blue transition-colors hover:bg-mist hover:text-navy-900"
                      >
                        {link.label}
                        {link.description && (
                          <span className="mt-0.5 block text-xs font-medium text-slate-blue/70">
                            {link.description}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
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
          className="w-full rounded-sm border border-primary-200 bg-mist py-3.5 pr-4 pl-11 text-sm focus:border-primary-800 focus:outline-none focus:ring-4 focus:ring-primary-100"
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
              className="group flex items-center justify-between rounded-sm px-4 py-3 transition-colors hover:bg-primary-50"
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
