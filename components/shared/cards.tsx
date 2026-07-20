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

/* ------------------------------------------------------------------ */

export function NewsCard({ post, featured = false }: { post: NewsPost; featured?: boolean }) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:shadow-lift",
        featured && "lg:flex-row"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          featured ? "aspect-video lg:aspect-auto lg:w-1/2" : "aspect-video"
        )}
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
          <PlaceholderImage spec={post.image} />
        </div>
        <Badge variant="glass" className="absolute top-4 left-4">
          {post.category}
        </Badge>
      </div>
      <div className={cn("flex grow flex-col p-6", featured && "lg:w-1/2 lg:p-10")}>
        <time dateTime={post.date} className="caption text-slate-blue">
          {formatDate(post.date)}
        </time>
        <h3
          className={cn(
            "mt-2 font-bold text-ink transition-colors duration-300 group-hover:text-primary-800",
            featured ? "heading-3" : "text-lg leading-snug"
          )}
        >
          <Link href={`/news/${post.slug}`} className="focus:outline-none">
            {/* Stretched link */}
            <span className="absolute inset-0" aria-hidden="true" />
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-blue">
          {post.excerpt}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-primary-800">
          Baca selengkapnya
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
    <article className="group flex gap-5 rounded-3xl border border-line bg-white p-5 shadow-soft transition-all duration-400 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lift sm:p-6">
      <div className="flex h-fit shrink-0 flex-col items-center overflow-hidden rounded-2xl border border-primary-100">
        <span className="w-full bg-primary-800 px-4 py-1 text-center text-[11px] font-bold tracking-widest text-white uppercase">
          {month}
        </span>
        <span className="px-4 py-2 text-2xl font-extrabold text-primary-900">
          {day}
        </span>
      </div>
      <div className="min-w-0">
        <Badge size="sm" variant="gold">
          {event.category}
        </Badge>
        <h3 className="mt-2 font-bold text-ink transition-colors duration-300 group-hover:text-primary-800">
          {event.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-blue">
          {event.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-slate-blue">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5 text-primary-800" aria-hidden="true" />
            {event.time}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-primary-800" aria-hidden="true" />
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
    <article className="group h-full overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative aspect-3/4 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
          <PlaceholderImage spec={teacher.image} hideLabel />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-primary-950/85 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <p className="absolute inset-x-0 bottom-0 translate-y-3 p-5 text-sm leading-relaxed text-white italic opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          “{teacher.quote}”
        </p>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-ink">{teacher.name}</h3>
        <p className="mt-0.5 text-sm font-semibold text-primary-700">{teacher.role}</p>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-blue">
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
    <article className="group h-full overflow-hidden rounded-3xl border border-line bg-white shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative aspect-4/3 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
          <PlaceholderImage spec={program.image} />
        </div>
      </div>
      <div className="p-6">
        <div className="-mt-12 relative mb-4 grid size-14 place-items-center rounded-2xl bg-primary-800 text-white shadow-card transition-transform duration-300 group-hover:-rotate-6">
          <Icon className="size-6" aria-hidden="true" />
        </div>
        <h3 className="heading-4 text-ink">{program.title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-blue">
          {program.description}
        </p>
        <ul className="mt-4 space-y-2">
          {program.points.map((p) => (
            <li key={p} className="flex gap-2.5 text-sm text-slate-blue">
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
    <article className="group relative h-full overflow-hidden rounded-3xl shadow-soft transition-all duration-400 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative aspect-4/3 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-108">
          <PlaceholderImage spec={facility.image} hideLabel />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-primary-950/90 via-primary-950/30 to-transparent"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <span className="mb-3 grid size-11 place-items-center rounded-xl bg-gold-400 text-primary-950 shadow-gold">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <h3 className="text-lg font-bold text-white">{facility.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-white/75 transition-all duration-500 sm:line-clamp-none sm:max-h-0 sm:opacity-0 sm:group-hover:max-h-24 sm:group-hover:opacity-100">
          {facility.description}
        </p>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-soft transition-all duration-400 hover:-translate-y-1 hover:shadow-lift sm:p-8">
      <Quote className="size-8 text-gold-400" aria-hidden="true" />
      <blockquote className="mt-4 grow text-[15px] leading-relaxed text-ink">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3.5 border-t border-line pt-5">
        <div className="size-12 shrink-0 overflow-hidden rounded-full">
          <PlaceholderImage spec={testimonial.image} hideLabel />
        </div>
        <div>
          <p className="text-sm font-bold text-ink">{testimonial.name}</p>
          <p className="text-xs font-medium text-slate-blue">
            {testimonial.relation}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}
