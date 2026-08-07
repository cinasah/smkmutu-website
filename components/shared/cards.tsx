import { ArrowUpRight, Calendar, CheckCircle, MapPin, Quote } from "lucide-react";
import Link from "next/link";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { Badge } from "@/components/ui/badge";
import { getIcon } from "@/lib/icon-map";
import { cn, formatDate, formatDateShort } from "@/lib/utils";
import type {
  EventItem,
  Facility,
  NewsPost,
  Program,
  Teacher,
  Testimonial,
} from "@/types";

/**
 * Kartu-kartu bersama, dipindahkan ke sistem navy/gold.
 *
 * Resep kartu diambil dari `Program.dc.html` (baris ~77-91), yang dipakai
 * ulang hampir identik di Tentang/Layanan/SPMB: `background:#fff;
 * border:1px solid #E6E9F2; border-radius:18px; overflow:hidden`, dengan
 * hover `translateY(-2px)` + `box-shadow:0 18px 34px -14px rgba(16,26,69,.22)`.
 * Judul kartu 18,5px/800 navy, isi 14,5px/1.6 slate-blue.
 *
 * Yang berubah dari versi lama: `rounded-sm` → `rounded-2xl` (18px), token
 * `primary-*`/`gold-*` → `navy-*`/`gold-600`/`gold-300`.
 */
/* Angkatan hover dinaikkan dari -translate-y-0.5 (2px) ke -translate-y-1
   (4px) dan warna tepinya ikut menggelap. 2px terlalu halus untuk terbaca
   sebagai respons — kartu tampak bergeser tak sengaja, bukan menyambut
   kursor. `border-color` masuk ke daftar properti yang ditransisikan supaya
   tepi dan bayangan bergerak bersamaan, bukan tepinya melompat duluan. */
const CARD_SHELL =
  "rounded-2xl border border-line bg-white transition-[transform,box-shadow,border-color] duration-250 ease-out hover:-translate-y-1 hover:border-primary-800/15 hover:shadow-[0_22px_40px_-16px_rgba(16,26,69,0.26)]";

/* ------------------------------------------------------------------ */

export function NewsCard({ post, featured = false }: { post: NewsPost; featured?: boolean }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden",
        CARD_SHELL,
        featured && "lg:flex-row"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          featured ? "aspect-video lg:aspect-auto lg:w-1/2" : "aspect-video"
        )}
      >
        <PlaceholderImage spec={post.image} />
        <Badge variant="overlay" className="absolute top-4 left-4">
          {post.category}
        </Badge>
      </div>
      <div className={cn("flex grow flex-col p-6", featured && "lg:w-1/2 lg:p-10")}>
        <time dateTime={post.date} className="text-[13px] font-semibold text-slate-blue">
          {formatDate(post.date)}
        </time>
        <h3
          className={cn(
            "mt-2 leading-tight font-extrabold text-primary-800 transition-colors duration-150 group-hover:text-gold-600",
            featured ? "text-[22px] md:text-[26px]" : "text-[18.5px]"
          )}
        >
          <Link href={`/news/${post.slug}`} className="focus:outline-none">
            {/* Stretched link */}
            <span className="absolute inset-0" aria-hidden="true" />
            {post.title}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[14.5px] leading-[1.6] text-slate-blue">
          {post.excerpt}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-primary-800">
          Baca selengkapnya
          <ArrowUpRight
            className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */

export function EventCard({ event }: { event: EventItem }) {
  const { day, month } = formatDateShort(event.date);
  return (
    <article className={cn("group flex gap-5 p-5 sm:p-6", CARD_SHELL)}>
      <div className="flex h-fit shrink-0 flex-col items-center overflow-hidden rounded-xl border border-line">
        <span className="w-full bg-primary-800 px-4 py-1 text-center text-[11px] font-bold tracking-widest text-white uppercase">
          {month}
        </span>
        <span className="px-4 py-2 text-2xl font-extrabold text-primary-800">
          {day}
        </span>
      </div>
      <div className="min-w-0">
        <Badge size="sm" variant="gold">
          {event.category}
        </Badge>
        <h3 className="mt-2 text-[17px] leading-tight font-extrabold text-primary-800 transition-colors duration-150 group-hover:text-gold-600">
          {event.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[14.5px] leading-[1.6] text-slate-blue">
          {event.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-semibold text-slate-blue">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5 text-gold-600" aria-hidden="true" />
            {event.time}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-gold-600" aria-hidden="true" />
            {event.location}
          </span>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */

export function TeacherCard({ teacher }: { teacher: Teacher }) {
  return (
    <article className={cn("group h-full overflow-hidden", CARD_SHELL)}>
      <div className="relative aspect-3/4 overflow-hidden">
        <PlaceholderImage spec={teacher.image} hideLabel />
        {/* Quote shown by default, not hover-only — hover-revealed content is
            unreachable by keyboard and touch (docs/COMPONENT_SYSTEM.md §8). */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-primary-800/92 to-transparent"
        />
        <p className="absolute inset-x-0 bottom-0 p-5 text-sm leading-relaxed text-white italic">
          “{teacher.quote}”
        </p>
      </div>
      <div className="p-5">
        <h3 className="text-[16.5px] leading-tight font-extrabold text-primary-800">
          {teacher.name}
        </h3>
        <p className="eyebrow-hp mt-2 text-[11.5px] text-gold-600">{teacher.role}</p>
        <p className="mt-2 text-[13.5px] leading-[1.55] text-slate-blue">
          {teacher.credential}
        </p>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */

export function ProgramCard({ program }: { program: Program }) {
  const Icon = getIcon(program.icon);
  return (
    <article className={cn("group h-full overflow-hidden", CARD_SHELL)}>
      <div className="relative aspect-4/3 overflow-hidden">
        <PlaceholderImage spec={program.image} />
      </div>
      <div className="p-6">
        <div className="relative -mt-12 mb-4 grid size-14 place-items-center rounded-2xl bg-primary-800 text-white shadow-[0_14px_28px_-14px_rgba(16,26,69,0.55)] transition-transform duration-200 ease-out group-hover:-rotate-6">
          {/* eslint-disable-next-line react-hooks/static-components -- `Icon` is a
              static lookup from lib/icon-map.ts (iconMap[name]), not a component
              created per render; same pattern used throughout the codebase. */}
          <Icon className="size-6" aria-hidden="true" />
        </div>
        <h3 className="text-[18.5px] leading-tight font-extrabold text-primary-800">
          {program.title}
        </h3>
        <p className="mt-2.5 text-[14.5px] leading-[1.6] text-slate-blue">
          {program.description}
        </p>
        <ul className="mt-4 space-y-2">
          {program.points.map((p) => (
            <li key={p} className="flex gap-2.5 text-[14.5px] text-slate-blue">
              <CheckCircle
                className="mt-0.5 size-4 shrink-0 text-gold-600"
                aria-hidden="true"
              />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */

export function FacilityCard({ facility }: { facility: Facility }) {
  const Icon = getIcon(facility.icon);
  return (
    <article className="group relative h-full overflow-hidden rounded-2xl border border-line">
      <div className="relative aspect-4/3 overflow-hidden">
        <PlaceholderImage spec={facility.image} hideLabel />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-primary-800/92 via-primary-800/35 to-transparent"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <span className="mb-3 grid size-11 place-items-center rounded-xl bg-gold-300 text-primary-800">
          {/* eslint-disable-next-line react-hooks/static-components -- see ProgramCard above */}
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <h3 className="text-lg font-extrabold text-white">{facility.title}</h3>
        {/* Description always visible, same on mobile and desktop — it was
            previously hover-only on sm+, which hid it from keyboard/touch
            users and made mobile and desktop behave inconsistently. */}
        <p className="mt-1 line-clamp-2 text-[14.5px] leading-[1.55] text-white/78">
          {facility.description}
        </p>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className={cn("flex h-full flex-col p-7 sm:p-8", CARD_SHELL)}>
      <Quote className="size-8 text-gold-300" aria-hidden="true" />
      <blockquote className="mt-4 grow text-[15.5px] leading-[1.65] text-primary-800">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3.5 border-t border-line pt-5">
        <div className="size-12 shrink-0 overflow-hidden rounded-full">
          <PlaceholderImage spec={testimonial.image} hideLabel />
        </div>
        <div>
          <p className="text-sm font-extrabold text-primary-800">{testimonial.name}</p>
          <p className="text-[13px] font-semibold text-slate-blue">
            {testimonial.relation}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
