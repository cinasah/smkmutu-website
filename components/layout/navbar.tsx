"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/layout/logo";
import { useLockBody } from "@/hooks/use-lock-body";
import { useScrolled } from "@/hooks/use-scrolled";
import { navigation, searchIndex } from "@/lib/data/navigation";
import type { NavLink } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Perbaikan header (30 Jul 2026) — pass sebelumnya salah mencampur dua
 * berkas desain yang saling bersaing: `Home.dc.html` (label sentence-case,
 * tanpa ikon search, tanpa toggle bahasa, hanya "Program" bermega-menu) dan
 * `Home Masthead.dc.html` (label UPPERCASE tracked, panel search penuh,
 * toggle bahasa ID/EN, KEEMPAT item bermega-menu). Pass sebelumnya memakai
 * sentence-case dari Home.dc.html, membuang toggle bahasa, DAN salah
 * mengklaim "tidak ada berkas desain yang punya search" — padahal
 * Home Masthead.dc.html menspesifikasikan panel search secara rinci
 * (baris ~62-92 berkas itu). Klien sudah mengonfirmasi eksplisit:
 * `Home Masthead.dc.html` adalah acuan TUNGGAL untuk header. Berkas ini
 * ditulis ulang mengikuti spek itu persis:
 *
 * - Logo 40px + "SMK MUTU" 21px + subjudul 8.5px (`Logo size="compact"`).
 * - Label nav UPPERCASE 11.5px/700/tracking .1em, padding 9px/13px, radius
 *   11px. Tiga status warna berbeda dari skrip Masthead: hover
 *   `rgba(255,255,255,.13)`, klik/`:active` `rgba(255,255,255,.2)`, dan
 *   menu-sedang-terbuka `rgba(255,255,255,.15)` — tiga angka berbeda,
 *   bukan satu, persis seperti fungsi `bg()`/`style-hover`/`style-active`
 *   di skrip Masthead.
 * - KEEMPAT item (Tentang/Program/Layanan/Prestasi) dapat mega-menu.
 *   Kolom & kartu promo datanya tetap dari `lib/data/navigation.ts`
 *   (rute asli situs ini, lebih granular dari draf desain) — hanya
 *   gaya visualnya yang disamakan ke spek Masthead (judul kolom 11px
 *   uppercase gold-600, label tautan 14.5px semibold, kartu promo 300px
 *   navy dengan foto asli di atas + kicker/judul di bawah).
 * - Search DIPERTAHANKAN (fitur nyata, bukan dihapus seperti klaim keliru
 *   pass sebelumnya) tapi bentuknya diganti dari `Modal` generik menjadi
 *   panel dropdown persis spek Masthead: tombol bundar, panel
 *   `top:calc(100% + 12px)` melayang di tengah, input autofocus + hint
 *   "esc", hasil ter-ranking saat mengetik, chip contoh pencarian saat
 *   kosong. Sumber datanya `searchIndex` (sama, tidak diganti).
 * - Toggle bahasa ID/EN ditambahkan — TAPI ini murni presentasional,
 *   bukan i18n fungsional (lihat komentar `lang` di bawah): situs ini
 *   tidak punya rute/konten Inggris sama sekali, dan skrip Masthead
 *   sendiri juga cuma membalik label state lokal
 *   (`setState(st => ({lang: st.lang === "ID" ? "EN" : "ID"}))`), bukan
 *   menerjemahkan apa pun. Paritas visual dengan desain, bukan klaim fitur.
 * - Tinggi header 78px, latar transparan-di-atas-hero memadat navy saat
 *   scroll/menu/search terbuka — bagian ini sudah benar di pass
 *   sebelumnya dan dipertahankan apa adanya, berlaku di semua halaman
 *   (bukan cuma beranda, karena halaman lain tidak punya hero gelap untuk
 *   ditembus transparansinya).
 *
 * Perbaikan klik (31 Jul 2026): keempat item bermega-menu dulu dirender
 * sebagai `<button>` murni — men-toggle panel tapi tidak pernah menaut ke
 * halaman apa pun, jadi klik pada labelnya sendiri tidak melakukan apa-apa.
 * `lib/data/navigation.ts` sekarang menyertakan `href` untuk keempatnya
 * (halaman ringkasan masing-masing kategori), dan elemen di sini jadi
 * `<Link>` sungguhan yang tetap membuka panel lewat hover/fokus.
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

  // Close mega menu / search with Escape, outside click, or focus leaving
  // the header (menu only — matches Masthead's own `closeMenu`, which
  // mouseleave/focus triggers never touch `searchOpen`).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setSearchOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setSearchOpen(false);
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
  // scroll/menu/search terbuka. Halaman lain: navy pekat sepanjang waktu —
  // tidak ada hero gelap untuk ditembus, jadi transparansi tidak berguna.
  const showSolidBg = !isHome || elevated;

  return (
    <header
      ref={navRef}
      onMouseLeave={() => setOpenMenu(null)}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          "transition-[background-color,box-shadow] duration-300",
          showSolidBg
            ? "border-b border-white/10 bg-primary-800/97 shadow-[0_18px_40px_-28px_rgba(16,26,69,0.9)]"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <nav
          aria-label="Navigasi utama"
          className="container-hp flex h-[78px] items-center gap-[22px]"
        >
          <Logo dark size="compact" />

          {/* Desktop menu */}
          <ul className="hidden items-center gap-[5px] xl:flex">
            {navigation.map((item, i) => {
              const isOpen = openMenu === i;
              const panelId = `${menuBaseId}-panel-${i}`;
              const active =
                item.href === pathname ||
                item.columns?.some((c) =>
                  c.links.some((l) => l.href === pathname)
                );
              const itemClasses = cn(
                "flex cursor-pointer items-center rounded-[11px] px-[13px] py-[9px] text-[11.5px] font-bold text-white uppercase tracking-[0.1em] transition-[background-color,color,box-shadow] duration-200",
                "hover:bg-white/13 hover:text-gold-300 hover:shadow-[0_12px_24px_-16px_rgba(0,0,0,0.8)]",
                "active:translate-y-px active:bg-white/20",
                (isOpen || active) && "bg-white/15 text-gold-300"
              );

              return (
                <li key={item.label}>
                  {item.columns ? (
                    // Item ini punya HALAMAN SENDIRI (item.href) sekaligus
                    // mega-menu — dulu ini cuma <button> yang men-toggle
                    // panel dan tidak pernah menaut ke mana pun, jadi klik
                    // pada label "Tentang"/"Program"/"Layanan"/"Prestasi"
                    // tidak melakukan apa-apa (keluhan klien 31 Jul 2026:
                    // "menu navigasi harusnya bisa diklik"). Sekarang <Link>
                    // sungguhan: klik menavigasi ke halaman ringkasannya,
                    // hover/fokus tetap membuka panel kolomnya seperti
                    // sebelumnya (onFocus ditambah supaya pengguna keyboard
                    // yang men-Tab, bukan hanya yang mengarahkan mouse,
                    // juga bisa membuka panel sebelum menekan Enter).
                    <Link
                      href={item.href!}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      aria-controls={panelId}
                      onMouseEnter={() => {
                        setOpenMenu(i);
                        setSearchOpen(false);
                      }}
                      onFocus={() => {
                        setOpenMenu(i);
                        setSearchOpen(false);
                      }}
                      className={itemClasses}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <Link
                      href={item.href!}
                      onMouseEnter={() => setOpenMenu(null)}
                      className={itemClasses}
                    >
                      {item.label}
                    </Link>
                  )}

                  {/* Mega menu panel — full-bleed flush di bawah header,
                      persis spek Masthead (border-top, tanpa jarak/rounded
                      seperti kartu melayang versi sebelumnya). */}
                  {item.columns && (
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.22, ease: [0.2, 0.7, 0.3, 1] }}
                          className="absolute inset-x-0 top-full border-t border-line bg-white shadow-[0_34px_60px_-34px_rgba(16,26,69,0.4)]"
                        >
                          <div className="container-hp flex items-stretch gap-12 pt-[38px] pb-[42px]">
                            {item.columns.map((col) => (
                              <div key={col.title} className="min-w-0 max-w-[300px] flex-1">
                                <p className="eyebrow-hp text-[11px] text-gold-600">
                                  {col.title}
                                </p>
                                <ul className="mt-3 grid gap-0.5">
                                  {col.links.map((link) => (
                                    <li key={link.href}>
                                      {/* Hover = KOTAK berlatar, bukan teks emas
                                          (permintaan klien 30 Jul 2026: submenu
                                          harus sekeluarga dengan nav utama, yang
                                          juga memakai kotak ber-radius). Warna
                                          teks tetap ink saat hover — emas hanya
                                          dipakai untuk judul kolom. */}
                                      <Link
                                        href={link.href}
                                        className="-mx-3 block rounded-[11px] px-3 py-2.5 text-[14.5px] leading-[1.35] font-semibold text-ink transition-[background-color,box-shadow] duration-150 hover:bg-[#F4F6FB] hover:shadow-[0_14px_24px_-20px_rgba(16,26,69,0.8)] active:bg-[#EAEEF7]"
                                      >
                                        {link.label}
                                        {/* Deskripsi tidak dirender secara visual
                                            (spek Masthead cuma satu baris per
                                            tautan) — tetap disertakan untuk
                                            pembaca layar. */}
                                        {link.description && (
                                          <span className="sr-only">
                                            , {link.description}
                                          </span>
                                        )}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}

                            {item.featured && (
                              <Link
                                href={item.featured.href}
                                className="flex w-[300px] shrink-0 flex-col overflow-hidden rounded-2xl bg-primary-800 transition-colors duration-200 hover:bg-primary-700"
                              >
                                {item.featured.image && (
                                  <div className="relative h-[132px] w-full shrink-0">
                                    <Image
                                      src={item.featured.image.src}
                                      alt={item.featured.image.alt}
                                      fill
                                      sizes="300px"
                                      className="object-cover"
                                    />
                                  </div>
                                )}
                                <span className="flex flex-1 flex-col px-5 pt-[18px] pb-5">
                                  <span className="eyebrow-hp text-[11px] text-gold-300">
                                    {item.featured.kicker}
                                  </span>
                                  <span className="mt-[7px] text-[16.5px] leading-[1.35] font-bold text-white">
                                    {item.featured.title}
                                  </span>
                                  <span className="sr-only">
                                    {item.featured.description}
                                  </span>
                                </span>
                              </Link>
                            )}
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
          <div className="ml-auto flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v);
                setOpenMenu(null);
              }}
              aria-label="Cari halaman"
              aria-expanded={searchOpen}
              className={cn(
                "hidden size-[34px] cursor-pointer place-items-center rounded-full transition-colors duration-150 sm:grid",
                searchOpen
                  ? "bg-white/16 text-gold-300"
                  : "text-white/78 hover:bg-white/14 hover:text-gold-300 active:bg-white/22"
              )}
            >
              <Search className="size-4" aria-hidden="true" />
            </button>

            <LanguageToggle />

            <Link
              href="/admissions"
              className="hidden shrink-0 rounded-full bg-gold-300 px-5 py-2.5 text-sm font-extrabold text-primary-800 transition-colors duration-150 hover:bg-white sm:inline-block"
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

      {/* Search panel — dropdown di bawah header, bukan modal layar-penuh,
          persis spek Masthead (`top:calc(100% + 12px)`, melayang di
          tengah). Sumber data: `searchIndex` (lib/data/navigation.ts). */}
      <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} />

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
                  className="inline-block rounded-full bg-primary-800 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-900"
                >
                  Daftar SPMB
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/**
 * Toggle ID/EN — PARITAS VISUAL dengan Home Masthead.dc.html, BUKAN i18n
 * fungsional. Situs ini tidak punya satu pun rute atau konten berbahasa
 * Inggris (lihat AGENTS.md, docs/CONTENT_STRATEGY.md — semua konten
 * bersumber dan diverifikasi dalam Bahasa Indonesia). Skrip Masthead
 * sendiri juga tidak menerjemahkan apa pun: `toggleLang` di sana persis
 * `setState(st => ({lang: st.lang === "ID" ? "EN" : "ID"}))` — cuma
 * membalik label tombol. Tombol ini meniru itu apa adanya: state lokal
 * yang mengganti label terlihat, tidak menyambung ke rute atau string
 * apa pun. Jangan dikira i18n yang "rusak" — memang tidak pernah
 * fungsional, di desain aslinya maupun di sini.
 */
function LanguageToggle() {
  const [lang, setLang] = useState<"ID" | "EN">("ID");
  const label =
    lang === "ID" ? "Switch to English" : "Ganti ke Bahasa Indonesia";

  return (
    <button
      type="button"
      onClick={() => setLang((v) => (v === "ID" ? "EN" : "ID"))}
      title={label}
      aria-label={label}
      className="hidden size-[34px] shrink-0 cursor-pointer place-items-center rounded-full transition-colors duration-150 hover:bg-white/12 active:bg-white/20 sm:grid"
    >
      <FlagIcon lang={lang} />
    </button>
  );
}

/**
 * Bendera bulat 20px — permintaan klien: simbol bendera saja, tanpa label
 * teks "ID"/"EN". Digambar sebagai SVG inline, bukan emoji: emoji bendera
 * (🇮🇩/🇬🇧) tidak dirender sama sekali di Windows — Segoe UI Emoji tidak
 * memuat glyph regional-indicator, jadi yang muncul cuma dua huruf kotak.
 * SVG juga membuat kedua bendera punya ukuran optis identik.
 */
function FlagIcon({ lang }: { lang: "ID" | "EN" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className="size-5 shrink-0 rounded-full"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`flag-clip-${lang}`}>
          <circle cx="10" cy="10" r="10" />
        </clipPath>
      </defs>
      <g clipPath={`url(#flag-clip-${lang})`}>
        {lang === "ID" ? (
          <>
            {/* Merah putih — dua bidang horizontal sama tinggi. */}
            <rect width="20" height="10" fill="#CE1126" />
            <rect y="10" width="20" height="10" fill="#FFFFFF" />
          </>
        ) : (
          <>
            {/* Union Jack disederhanakan: palang diagonal putih + merah,
                lalu salib tegak putih + merah di atasnya. */}
            <rect width="20" height="20" fill="#012169" />
            <path
              d="M0 0 L20 20 M20 0 L0 20"
              stroke="#FFFFFF"
              strokeWidth="4"
            />
            <path
              d="M0 0 L20 20 M20 0 L0 20"
              stroke="#C8102E"
              strokeWidth="2"
            />
            <path d="M10 0 V20 M0 10 H20" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M10 0 V20 M0 10 H20" stroke="#C8102E" strokeWidth="3.5" />
          </>
        )}
      </g>
    </svg>
  );
}

function MobileItem({
  item,
}: {
  item: (typeof navigation)[number];
}) {
  const [open, setOpen] = useState(false);
  const labelClasses =
    "text-[13px] font-extrabold text-ink uppercase tracking-[0.08em]";

  if (!item.columns) {
    return (
      <li>
        <Link
          href={item.href!}
          className={cn(
            "block rounded-xl px-4 py-3.5 transition-colors hover:bg-mist",
            labelClasses
          )}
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
        className={cn(
          "flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3.5 transition-colors hover:bg-mist",
          labelClasses
        )}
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
                <p className="eyebrow-hp px-4 pb-1.5 text-[10px] text-gold-600">
                  {col.title}
                </p>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block px-4 py-2.5 text-sm font-semibold text-slate-blue transition-colors hover:bg-mist hover:text-primary-800"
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

/** Prefix match > word-boundary match > substring match > excluded — mirrors
 *  Masthead's own `rank()` exactly. */
function rankResult(label: string, q: string): number {
  const l = label.toLowerCase();
  if (l.startsWith(q)) return 0;
  if (l.split(/[\s&,-]+/).some((w) => w.startsWith(q))) return 1;
  return l.includes(q) ? 2 : 9;
}

/** Curated example chips shown when the search box is empty — looked up
 *  from `searchIndex` itself (not hardcoded hrefs) so a chip can never
 *  point at a route that doesn't exist or has been renamed. */
const HINT_LABELS = ["SPMB", "Jurusan", "Kelas Industri", "Beasiswa", "Prestasi"];
const searchHints: NavLink[] = HINT_LABELS.map((label) =>
  searchIndex.find((r) => r.label === label)
).filter((r): r is NavLink => Boolean(r));

/**
 * Outer shell stays mounted permanently (parent just flips `open`); the
 * actual panel + its `query` state live in `SearchPanelContent`, which
 * AnimatePresence mounts/unmounts on each toggle. That mount/unmount cycle
 * is what resets `query` to "" and focuses the input on every open — no
 * `useEffect` + `setState` combo needed (and the plain `autoFocus`
 * attribute already does the right thing on a genuinely fresh mount).
 */
function SearchPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && <SearchPanelContent onClose={onClose} />}
    </AnimatePresence>
  );
}

function SearchPanelContent({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const results = q
    ? searchIndex
        .map((r) => ({ r, rank: rankResult(r.label, q) }))
        .filter((x) => x.rank < 9)
        .sort((a, b) => a.rank - b.rank || a.r.label.length - b.r.label.length)
        .slice(0, 7)
        .map((x) => x.r)
    : [];

  return (
    <motion.div
      role="search"
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.98 }}
      transition={{ duration: 0.24, ease: [0.2, 0.8, 0.25, 1] }}
      className="absolute inset-x-0 top-[calc(100%+12px)] z-10 mx-auto w-[min(660px,calc(100%-56px))] overflow-hidden rounded-[22px] bg-white shadow-[0_40px_80px_-40px_rgba(16,26,69,0.55),0_2px_8px_rgba(16,26,69,0.08)]"
    >
      <div className="flex items-center gap-3.5 px-6 py-5">
        <Search className="size-[19px] shrink-0 text-gold-600" aria-hidden="true" />
        <input
          type="text"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari jurusan, layanan, prestasi…"
          aria-label="Kata kunci pencarian"
          /* Ring emas global dimatikan HANYA untuk input ini: input
             di-autofocus begitu panel dibuka, jadi ring 3px mengelilingi
             kotak selebar panel muncul otomatis tanpa pernah ada aksi
             keyboard — berisik, dan tidak menambah informasi (kursor teks
             berkedip sudah jadi penanda fokus bawaan input). Ring fokus tetap
             aktif penuh untuk tautan hasil dan chip di bawahnya, yang justru
             dijangkau lewat Tab.
             `!` (important) wajib: aturan `:focus-visible` di globals.css
             ditulis TANPA @layer, dan CSS tak-berlapis selalu menang atas
             utility Tailwind v4 yang hidup di `@layer utilities` — beda
             specificity tidak menolong di sini. */
          className="min-w-0 flex-1 border-none bg-transparent text-[19px] font-medium tracking-[-0.01em] text-primary-800 outline-none! placeholder:text-slate-blue/50"
        />
        <span className="shrink-0 text-[10px] font-bold tracking-[0.14em] text-slate-blue/50 uppercase">
          esc
        </span>
      </div>

      {/* Baris hasil sengaja dua baris (judul + keterangan penuh) dan bukan
          satu baris dengan keterangan terpotong di kanan seperti versi
          sebelumnya: keterangan terpotong tidak terbaca DAN mempersempit
          area klik. Sekarang tiap baris jadi target klik ±60px tinggi
          penuh-lebar, dengan panah yang bergeser saat hover sebagai
          penanda bahwa baris itu bisa diklik. */}
      {q ? (
        <div className="border-t border-mist p-2" aria-live="polite">
          {results.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              onClick={onClose}
              className="group flex items-center gap-4 rounded-[14px] px-4 py-3 transition-colors duration-150 hover:bg-mist"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] leading-snug font-semibold text-ink">
                  {r.label}
                </span>
                {r.description && (
                  <span className="mt-0.5 block truncate text-[13px] leading-snug text-slate-blue">
                    {r.description}
                  </span>
                )}
              </span>
              <ArrowRight
                className="size-4 shrink-0 text-slate-blue/40 transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:text-gold-600"
                aria-hidden="true"
              />
            </Link>
          ))}
          {results.length === 0 && (
            <p className="px-4 py-5 text-center text-[14.5px] leading-relaxed text-slate-blue">
              Tidak ada hasil untuk &ldquo;{query}&rdquo;.
              <br />
              Coba kata lain seperti &ldquo;jurusan&rdquo; atau
              &ldquo;beasiswa&rdquo;.
            </p>
          )}
        </div>
      ) : (
        <div className="border-t border-mist px-5 pt-4 pb-5">
          <p className="eyebrow-hp text-[10px] text-slate-blue/70">
            Pencarian populer
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {searchHints.map((h) => (
              <Link
                key={h.href}
                href={h.href}
                onClick={onClose}
                className="rounded-full bg-mist px-4 py-2.5 text-[13.5px] font-semibold text-slate-blue transition-colors duration-150 hover:bg-primary-800 hover:text-white"
              >
                {h.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
