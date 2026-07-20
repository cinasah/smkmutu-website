import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PlaceholderImage } from "@/components/shared/placeholder-image";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { galleryItems } from "@/lib/data/misc";
import { cn } from "@/lib/utils";

export function GalleryPreviewSection() {
  const items = galleryItems.slice(0, 6);

  return (
    <section className="section-pad bg-mist">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Galeri"
            title="Potret Kehidupan SMK Mutu"
            description="Sekilas keseharian kampus kami — dari laboratorium hingga panggung budaya."
          />
          <Reveal delay={0.15}>
            <Button href="/gallery" variant="outline">
              Buka Galeri
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[220px] lg:grid-cols-4">
          {items.map((item) => (
            <StaggerItem
              key={item.title}
              className={cn(item.wide && "col-span-2")}
            >
              <Link
                href="/gallery"
                aria-label={`Buka galeri: ${item.title}`}
                className="group relative block size-full overflow-hidden rounded-3xl shadow-soft"
              >
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-108">
                  <PlaceholderImage spec={item.image} hideLabel />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-primary-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <p className="absolute inset-x-0 bottom-0 translate-y-3 p-5 text-sm font-bold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.title}
                </p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
