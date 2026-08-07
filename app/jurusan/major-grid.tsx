"use client";

import Link from "next/link";
import { useState } from "react";
import type { Major } from "@/types";
import { cn } from "@/lib/utils";

export interface MajorField {
  id: string;
  label: string;
  slugs: string[];
}

interface MajorGridProps {
  majors: Major[];
  fields: MajorField[];
}

/**
 * Filter bidang + grid kartu jurusan, persis alur `Program.dc.html`
 * (baris ~62-93): baris pil filter di kanan judul seksi, grid tiga kolom di
 * bawahnya, kartu putih ber-radius 18px yang terangkat 2px saat hover.
 *
 * `"use client"` dipakai karena filternya memang butuh state — ini
 * satu-satunya bagian interaktif halaman, dan datanya (14 kartu) sudah
 * dirender di HTML awal, jadi tidak ada permintaan jaringan tambahan.
 *
 * TANPA GAMBAR di kartu, berbeda dari desain yang memberi tiap kartu foto
 * 172px. Hanya dua dari empat belas bengkel yang benar-benar sudah
 * difoto (`lib/media.ts`: practiceTkr dan practiceTab) — dua belas kartu
 * berpanel "foto menyusul" bukan tata letak, itu daftar kekosongan. Kedua
 * foto asli tetap tampil, di strip dokumentasi tepat di bawah grid ini.
 *
 * Kartu desain juga memuat deskripsi, nama lab, dan prospek kerja per
 * jurusan. Ketiganya kosong di `lib/data/majors.ts` — setiap jurusan
 * ber-`detail.verification.status === "pending"` justru karena sekolah
 * belum mengonfirmasi tingkat detail itu.
 */
export function MajorGrid({ majors, fields }: MajorGridProps) {
  const [active, setActive] = useState("semua");

  const fieldOf = (slug: string) =>
    fields.find((f) => f.slugs.includes(slug))?.label;

  const shown =
    active === "semua"
      ? majors
      : majors.filter((m) =>
          fields.find((f) => f.id === active)?.slugs.includes(m.slug)
        );

  const filters = [
    { id: "semua", label: `Semua (${majors.length})` },
    ...fields.map((f) => ({ id: f.id, label: f.label })),
  ];

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const isActive = f.id === active;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(f.id)}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-2.5 text-[13.5px] font-bold transition-colors duration-150",
                isActive
                  ? "border-primary-800 bg-primary-800 text-white"
                  : "border-line bg-white text-slate-blue hover:border-primary-800 hover:text-primary-800"
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <ul
        aria-live="polite"
        className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {shown.map((m) => (
          <li key={m.slug}>
            <Link
              href={`/jurusan/${m.slug}`}
              className="group flex h-full flex-col rounded-[18px] border border-line bg-white p-5.5 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-14px_rgba(16,26,69,0.22)]"
            >
              <span className="flex flex-wrap items-center gap-2">
                <span className="eyebrow-hp text-[11px] text-gold-600">
                  {fieldOf(m.slug)}
                </span>
                <span className="rounded-full bg-mist px-2.5 py-1 text-[11px] font-extrabold text-primary-900">
                  {m.code}
                </span>
              </span>
              <span className="mt-2.5 text-[18.5px] leading-[1.3] font-extrabold text-primary-800">
                {m.name}
              </span>
              <span className="mt-auto pt-4 text-[14px] font-bold text-primary-800 transition-colors group-hover:text-gold-600">
                Lihat detail jurusan →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
