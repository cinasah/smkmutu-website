"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MediaFrame } from "@/components/shared/media-frame";
import type { Photo } from "@/lib/media";
import { cn } from "@/lib/utils";

interface JurusanCardProps {
  slug: string;
  name: string;
  code: string;
  fieldLabel: string;
  photo?: Photo;
  /** ID video YouTube kanal resmi (`lib/media.ts` `videos`) — hanya diisi
   *  untuk jurusan yang benar-benar punya rekaman sendiri. Jangan diisi
   *  dengan video generik/tidak terkait, itu klaim palsu. */
  videoId?: string;
}

/** Berapa lama kursor harus diam di atas kartu sebelum iframe YouTube
 *  dimuat. Bukan estetika — ini yang menjaga skor performa: kalau video
 *  dimuat langsung di `onMouseEnter`, kursor yang cuma lewat di atas grid
 *  enam kartu bisa memicu enam permintaan YouTube sekaligus. Jeda 350ms
 *  memastikan hanya niat sungguhan (berhenti, bukan lewat) yang memuat apa
 *  pun — pola yang sama dipakai `VideoFacade` (klik, bukan hover) untuk
 *  alasan yang sama, lihat catatan di berkas itu.
 */
const HOVER_INTENT_MS = 350;
const CLIP_SECONDS = 8;

export function JurusanCard({
  slug,
  name,
  code,
  fieldLabel,
  photo,
  videoId,
}: JurusanCardProps) {
  const [previewing, setPreviewing] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startPreview = () => {
    if (!videoId) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    clearTimer();
    timerRef.current = setTimeout(() => setPreviewing(true), HOVER_INTENT_MS);
  };

  const stopPreview = () => {
    clearTimer();
    setPreviewing(false);
  };

  useEffect(() => clearTimer, []);

  return (
    <Link
      href={`/jurusan/${slug}`}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onFocus={startPreview}
      onBlur={stopPreview}
      className={cn(
        "group relative block overflow-hidden rounded-2xl border border-line bg-white transition-[transform,box-shadow,border-color] duration-300 ease-out",
        "hover:z-10 hover:scale-[1.045] hover:border-primary-800/15 hover:shadow-[0_30px_54px_-20px_rgba(16,26,69,0.32)]",
        "focus-visible:z-10 focus-visible:scale-[1.045] focus-visible:shadow-[0_30px_54px_-20px_rgba(16,26,69,0.32)]"
      )}
    >
      {/* Wadah media SELALU dirender, foto ATAU video mana pun yang tersedia
          — dulu iframe video ditaruh di dalam cabang `photo ? ... : ...`,
          jadi untuk Keperawatan/Farmasi (punya video, TIDAK punya foto)
          videonya tidak pernah muncul sama sekali, jatuh ke cabang
          `MediaFrame` yang tidak menyertakan iframe apa pun. Sekarang
          lapisan dasar (foto ATAU placeholder) dan lapisan video ditata
          independen, supaya kombinasi videoId-tanpa-foto (Keperawatan,
          Farmasi) tetap memutar cuplikannya. */}
      <div className="relative aspect-3/2 w-full overflow-hidden bg-primary-800">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className={cn(
              "object-cover transition-[transform,opacity] duration-500 ease-out group-hover:scale-[1.08]",
              previewing && "opacity-0"
            )}
          />
        ) : (
          <MediaFrame
            ratio="editorial"
            tone="dark"
            caption={`Foto praktik ${name} menyusul`}
            className={cn(
              "h-full w-full rounded-none border-0 transition-opacity duration-300",
              previewing && "opacity-0"
            )}
          />
        )}
        {videoId && (
          <iframe
            // Klip beberapa detik, bisu, diam saat tak diminta — lihat
            // catatan HOVER_INTENT_MS di atas untuk alasan baru dimuat
            // setelah jeda, bukan langsung saat hover dimulai.
            src={
              previewing
                ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&start=0&end=${CLIP_SECONDS}&modestbranding=1&rel=0&iv_load_policy=3`
                : undefined
            }
            title={`Cuplikan ${name}`}
            aria-hidden="true"
            tabIndex={-1}
            allow="autoplay; encrypted-media"
            className={cn(
              "pointer-events-none absolute inset-0 size-full scale-125 border-0 transition-opacity duration-300",
              previewing ? "opacity-100" : "opacity-0"
            )}
          />
        )}
      </div>
      <div className="relative bg-white p-5.5">
        <div className="eyebrow-hp text-[11.5px] text-gold-600">{fieldLabel}</div>
        <div className="mt-2 text-[18px] leading-tight font-extrabold text-primary-800 transition-colors duration-200 group-hover:text-gold-600">
          {name}
        </div>
        <div className="mt-2 text-[13px] font-semibold tracking-wide text-slate-blue">
          Kode {code}
        </div>
      </div>
    </Link>
  );
}
