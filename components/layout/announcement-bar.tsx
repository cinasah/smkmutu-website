"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "smkmutu-announcement-dismissed-ppdb-2026";

function subscribe() {
  // localStorage has no native change event for same-tab writes; the
  // in-session `dismissed` state below handles the click-to-close case.
  return () => {};
}
function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) === "1";
}
function getServerSnapshot() {
  return false; // assume not dismissed during SSR; corrected on hydration
}

/**
 * Baris pengumuman di atas navbar.
 *
 * docs/ART_DIRECTION.md §4: badge "BARU" berisian emas, ikon megafon, dan
 * tautan tebal emas dibuang. Badge berisian adalah salah satu penanda
 * template paling kuat, dan ia muncul di SETIAP halaman — jadi biayanya
 * tinggi. Yang tersisa: satu baris mono tanpa isian warna, tanpa ikon.
 * Kalau pengumumannya memang penting, tipografi sudah cukup.
 *
 * Tombol tutup dipertahankan: pengguna harus bisa menyingkirkan konten yang
 * menempel di atas layar.
 *
 * Reads persisted dismissal via useSyncExternalStore instead of
 * useEffect+setState (avoids react-hooks/set-state-in-effect and the
 * previous version's flash-of-content on every fresh visit).
 */
export function AnnouncementBar() {
  const previouslyDismissed = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [dismissedThisSession, setDismissedThisSession] = useState(false);

  if (previouslyDismissed || dismissedThisSession) return null;

  return (
    <div className="relative z-60 bg-primary-950 text-white" data-surface="dark">
      {/* `pr-12` wajib: tombol tutup diposisikan absolute di kanan, dan tanpa
          padding ini teks/tautan berjalan ke bawahnya di layar sempit —
          tombol × menimpa "Selengkapnya" di lebar mobile. */}
      <div className="container-site flex items-center justify-center gap-4 py-2.5 pr-12 text-center">
        {/* Tidak menyebut gelombang atau tanggal: jadwal SPMB tahun ajaran
            berjalan belum diumumkan sekolah. Lihat lib/data/school-record.ts */}
        <p className="eyebrow truncate text-white/70">
          Informasi penerimaan peserta didik baru
        </p>
        <Link
          href="/admissions"
          className="eyebrow shrink-0 border-b border-gold-500 pb-0.5 text-white transition-colors hover:text-gold-300"
        >
          Selengkapnya
        </Link>
        <button
          type="button"
          aria-label="Tutup pengumuman"
          onClick={() => {
            localStorage.setItem(STORAGE_KEY, "1");
            setDismissedThisSession(true);
          }}
          className="absolute right-3 grid size-7 cursor-pointer place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
