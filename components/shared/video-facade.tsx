"use client";

import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/lib/media";

interface VideoFacadeProps {
  /** ID video YouTube dari kanal resmi sekolah (lib/media.ts `videos`). */
  id: string;
  title: string;
  /** Poster lokal. Sengaja BUKAN thumbnail YouTube — lihat catatan di bawah. */
  poster: Photo;
  /** Keterangan mono di bawah bingkai. */
  caption: string;
}

/**
 * Pemutar video "facade": poster statis dulu, iframe baru dimuat saat diklik.
 *
 * Alasannya performa, dan itu mengikat: performa 40% nilai lomba
 * (docs/PERFORMANCE_RULES.md). Satu iframe YouTube menarik ±1 MB skrip pihak
 * ketiga pada page load — untuk video yang mayoritas pengunjung tidak putar.
 * Facade menurunkannya jadi nol sampai ada niat menonton.
 *
 * Poster diambil dari foto sekolah sendiri, bukan `img.youtube.com`, supaya
 * halaman tidak bergantung pada CDN pihak ketiga sama sekali dan tidak perlu
 * `remotePatterns` di next.config.ts.
 *
 * TODO(aset N7): konfirmasi ke sekolah video profil mana yang berlaku beserta
 * durasinya, lalu ambil satu frame dari video itu sebagai poster yang benar.
 * Jangan menulis durasi sebelum dicek.
 */
export function VideoFacade({ id, title, poster, caption }: VideoFacadeProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure>
      <div className="relative aspect-16/9 w-full bg-primary-950">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 size-full cursor-pointer"
          >
            <Image
              src={poster.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            {/* Lapisan ini BUKAN scrim dekoratif: ia hanya muncul di bawah
                label pemutar dan wajib untuk kontras teks tombol. */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-primary-950/45 transition-colors duration-200 group-hover:bg-primary-950/30"
            />
            <span className="absolute inset-0 grid place-items-center">
              <span className="eyebrow border-b border-gold-400 pb-1 text-white">
                Putar — {title}
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="photo-caption mt-3">{caption}</figcaption>
    </figure>
  );
}
