"use client";

import { ArrowRight, Megaphone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "smkmutu-announcement-dismissed-ppdb-2026";

/** Dismissible announcement bar above the navbar. */
export function AnnouncementBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem(STORAGE_KEY) !== "1");
  }, []);

  if (!visible) return null;

  return (
    <div className="relative z-60 bg-primary-950 text-white">
      <div className="container-site flex items-center justify-center gap-3 py-2.5 text-center text-[13px] font-medium">
        <Megaphone className="hidden size-4 shrink-0 text-gold-400 sm:block" aria-hidden="true" />
        <p className="truncate">
          <span className="mr-1.5 hidden rounded-full bg-gold-400 px-2 py-0.5 text-[11px] font-bold text-primary-950 sm:inline-block">
            BARU
          </span>
          PPDB Gelombang 2 Tahun Ajaran 2026/2027 telah dibuka — kuota terbatas.
        </p>
        <Link
          href="/admissions"
          className="inline-flex shrink-0 items-center gap-1 font-bold text-gold-400 underline-offset-4 hover:underline"
        >
          Daftar
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
        <button
          type="button"
          aria-label="Tutup pengumuman"
          onClick={() => {
            localStorage.setItem(STORAGE_KEY, "1");
            setVisible(false);
          }}
          className="absolute right-3 grid size-7 cursor-pointer place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
