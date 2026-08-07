import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export function formatDateShort(iso: string): { day: string; month: string } {
  const d = new Date(iso);
  return {
    day: new Intl.DateTimeFormat("id-ID", { day: "2-digit" }).format(d),
    month: new Intl.DateTimeFormat("id-ID", { month: "short" }).format(d),
  };
}

/**
 * Sejumlah `year` bersumber punya kualifikasi menempel, mis. "2023
 * (dilaporkan)" (industry.ts) — jujur secara data, tapi kalau dirender apa
 * adanya di dalam badge tahun sempit, tekstualnya meluber ke kolom
 * sebelahnya. Pisahkan angka tahun (untuk badge kecil) dari embel-embelnya
 * (untuk baris keterangan yang punya ruang) tanpa mengubah string sumbernya.
 */
export function splitYear(year: string): { number: string; qualifier: string } {
  const match = year.match(/^(\d{4})\s*(.*)$/);
  return match
    ? { number: match[1], qualifier: match[2] }
    : { number: year, qualifier: "" };
}
