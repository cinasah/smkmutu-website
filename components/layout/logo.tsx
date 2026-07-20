import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/** School wordmark: official logo + name. */
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — beranda`}
      className="flex items-center gap-3"
    >
      <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white p-1 shadow-card ring-1 ring-black/5">
        <Image
          src="/logo.png"
          alt={`Logo ${site.name}`}
          width={48}
          height={48}
          priority
          unoptimized
          className="size-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "text-[16px] font-extrabold tracking-tight",
            dark ? "text-white" : "text-primary-900"
          )}
        >
          SMK Muhammadiyah 7
        </span>
        <span
          className={cn(
            "text-[10.5px] font-semibold tracking-[0.16em] uppercase",
            dark ? "text-gold-400" : "text-gold-600"
          )}
        >
          Gondanglegi · SMK Mutu
        </span>
      </span>
    </Link>
  );
}
