import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/shared/json-ld";

export interface Crumb {
  label: string;
  href: string;
}

/** Accessible breadcrumb trail + BreadcrumbList structured data. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Beranda", href: "/" }, ...items];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(all.map((c) => ({ name: c.label, path: c.href })))}
      />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm">
          {all.map((crumb, i) => {
            const isLast = i === all.length - 1;
            return (
              <li key={crumb.href} className="flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight
                    className="size-3.5 text-white/40"
                    aria-hidden="true"
                  />
                )}
                {isLast ? (
                  <span aria-current="page" className="font-semibold text-gold-300">
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="inline-flex items-center gap-1 text-white/75 transition-colors hover:text-white"
                  >
                    {i === 0 && <Home className="size-3.5" aria-hidden="true" />}
                    {crumb.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
